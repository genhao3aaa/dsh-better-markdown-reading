/** The enhanced Markdown document reader: typography, outline, annotations and Ask Agent. */
import React, { memo, useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { MarkdownText } from '@deepseek-ai/dsh-client-ui-primitives/client'
import {
  FONT_SIZE, HIGHLIGHT_COLORS, HIGHLIGHT_FILLS, MAX_ANNOTATIONS, MAX_QUOTE_LENGTH, MAX_SEARCH_MATCHES,
  SEARCH_FILLS,
} from './constants.js'
import {
  annotationsToMarkdown, buildCssVars, createAnnotationId, defaultSettings, fileNameOf, getDocKey,
  loadAnnotations, loadSettings, normalizeSettings, paletteFor, resolveAnnotationMigration, saveAnnotations,
  saveSettings,
} from './storage.js'
import {
  buildTextIndex, clearDocumentSelection, countReadingStats, createRangeForOffsets,
  findTextMatches, markdownImageUrl, mergeClientRects, parseFrontmatterRows, prefersReducedMotion,
  resolveAnnotation, selectionToAnchor, splitFrontmatter,
} from './markdown-dom.js'
import { collectHeadingModels, findHeadingPlainTextForRange } from './heading-model.js'
import { HeadingContent } from './heading-view.jsx'
import { findActiveHeading, offsetsFromRects, progressPercent, scrollProgress } from './scroll-metrics.js'
import {
  AnnotationCard, AskPanel, FloatingPanel, NotesPanel, OutlinePanel, SearchPanel, SelectionToolbar,
  SettingsPanel, Toast,
} from './ui.jsx'
import { IconChevronDown, IconHighlighter, IconList, IconMinus, IconNote, IconPlus, IconSearch } from './icons.jsx'

const cx = (...parts) => parts.filter(Boolean).join(' ')

/** CSS Custom Highlight API (Chromium 105+) paints crisp, caret-safe text marks. */
const cssHighlightsSupported = typeof CSS !== 'undefined' && Boolean(CSS.highlights)
  && typeof Highlight === 'function'

/** Coalescing intervals for work that is invisible in the middle of a stream or scroll burst. */
const STREAMING_REFRESH_MS = 200
const DOM_SETTLE_MS = 120
const STATS_STREAMING_DELAY_MS = 320
const CONTENT_BURST_WINDOW_MS = 500
const SCROLL_IDLE_COMMIT_MS = 140
const EXCLUDED_MUTATION_SELECTOR = '.katex-mathml, [data-text-interaction-exclude], button, svg, script, style, noscript, template, [hidden]'
const EMPTY_STATS = Object.freeze({ units: 0, minutes: 0, cjk: 0, words: 0 })

function makeHighlight(ranges, priority) {
  const highlight = new Highlight(...ranges)
  try { highlight.priority = priority } catch { /* Priority is an optional refinement. */ }
  return highlight
}

function rectSnapshot(rect) {
  return { left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom, width: rect.width, height: rect.height }
}

function sameGeometry(previous, next) {
  const previousKeys = Object.keys(previous)
  const nextKeys = Object.keys(next)
  if (previousKeys.length !== nextKeys.length) return false
  for (const key of nextKeys) {
    const a = previous[key]
    const b = next[key]
    if (!a || !b || a.start !== b.start || a.end !== b.end || a.rects.length !== b.rects.length) return false
    for (let index = 0; index < a.rects.length; index += 1) {
      const ra = a.rects[index]
      const rb = b.rects[index]
      if (Math.abs(ra.x - rb.x) > 0.6 || Math.abs(ra.y - rb.y) > 0.6
        || Math.abs(ra.w - rb.w) > 0.6 || Math.abs(ra.h - rb.h) > 0.6) return false
    }
  }
  return true
}

/**
 * Subscribe to the composer's draft/attachments only while the Ask panel is
 * mounted. Typing in the chat composer must not re-render a long reading pane.
 */
function AskPanelWithInput({ useInput, ...props }) {
  const draft = useInput(state => state.draft)
  const attachmentCount = useInput(state => state.attachmentIds?.length ?? 0)
  return <AskPanel {...props} draft={draft} hasAttachments={attachmentCount > 0} />
}
function AskPanelLive(props) {
  if (typeof props.useInput === 'function') return <AskPanelWithInput {...props} />
  return <AskPanel {...props} draft="" hasAttachments={false} />
}

const READER_PROP_KEYS = ['content', 'resourceAddress', 't', 'useResource', 'useInput', 'inputActions', 'useSession']
// The preview host saves scrollTop into its store on every scroll event, which
// re-renders the slot subtree ~60-90 times/s. Compare only the inputs the reader
// actually consumes so those unrelated parent renders skip the whole reader
// tree; the plugin's own passive scroll path still updates the HUD by refs.
function readerPropsEqual(previous, next) {
  for (const key of READER_PROP_KEYS) {
    if (!Object.is(previous[key], next[key])) return false
  }
  return true
}

/**
 * Markdown document body registered into `sidebar.right.tab.document`.
 * Uses the host's GFM + TeX renderer and layers reader controls around it.
 */
function BetterMarkdownReaderView(props) {
  const { content, resourceAddress, t, useResource, useInput, inputActions, useSession } = props
  const resource = typeof useResource === 'function' ? useResource(resourceAddress) : undefined
  const absolutePath = resource?.value?.absolutePath
  const docKey = getDocKey(absolutePath, resourceAddress)
  const fileName = fileNameOf(absolutePath ?? resourceAddress ?? '') || t('doc.untitled')

  const [settings, setSettings] = useState(loadSettings)
  const settingsRef = useRef(settings)
  settingsRef.current = settings
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(0)
  const toastSeq = useRef(0)
  const overlaySeq = useRef(0)
  const jumpTimer = useRef(0)
  const instanceId = useId()
  const highlightPrefix = useMemo(() => `bmr-hl-${instanceId.replace(/[^a-zA-Z0-9_-]/g, '')}`, [instanceId])

  const showToast = useCallback((text, action) => {
    window.clearTimeout(toastTimer.current)
    const id = ++toastSeq.current
    setToast({ id, text, action })
    toastTimer.current = window.setTimeout(() => {
      setToast(current => (current && current.id === id ? null : current))
    }, action ? 6000 : 3200)
  }, [])

  useEffect(() => () => {
    window.clearTimeout(toastTimer.current)
    window.clearTimeout(jumpTimer.current)
    window.clearTimeout(headingTimerRef.current)
    window.clearTimeout(derivedTimerRef.current)
    window.clearTimeout(burstSettleTimerRef.current)
    if (derivedRafRef.current) window.cancelAnimationFrame(derivedRafRef.current)
  }, [])

  const updateSettings = useCallback(patch => {
    const next = normalizeSettings({ ...settingsRef.current, ...patch })
    settingsRef.current = next
    setSettings(next)
    if (!saveSettings(next)) showToast(t('settings.saveFailed'))
  }, [showToast, t])

  const resetSettings = useCallback(() => {
    const next = defaultSettings()
    settingsRef.current = next
    setSettings(next)
    showToast(saveSettings(next) ? t('settings.resetDone') : t('settings.saveFailed'))
  }, [showToast, t])

  const palette = useMemo(() => paletteFor(settings), [settings.theme, settings.customBg])
  const cssVars = useMemo(() => buildCssVars(palette, settings), [palette, settings])

  const inputPlain = typeof useInput === 'function'
    ? useInput(state => state.phase === undefined || state.phase === 'plain')
    : true
  const sessionWritable = typeof useSession === 'function'
    ? useSession(state => !state.removed && (state.subagent === null || state.subagent.address?.mode === 'continuable'))
    : false
  const inputActionsReady = inputActions !== undefined && inputActions !== null
    && typeof inputActions.insertText === 'function'
    && typeof inputActions.captureInsertion === 'function'
    && typeof inputActions.submit === 'function'
  const canAsk = sessionWritable && inputActionsReady && inputPlain
  const inputActionsRef = useRef(inputActions)
  inputActionsRef.current = inputActions

  const rootRef = useRef(null)
  const articleRef = useRef(null)
  const markdownRef = useRef(null)
  const scrollerRef = useRef(null)
  const searchButtonRef = useRef(null)
  const readerActiveRef = useRef(false)
  const previousDocRef = useRef({ key: docKey, address: resourceAddress })
  const progressRef = useRef(null)
  const progressFillRef = useRef(null)
  const progressRatioRef = useRef(0)
  const progressPercentRef = useRef(0)
  const textIndexRef = useRef(null)
  const bodyTextRef = useRef('')
  const streamingRef = useRef(false)
  const renderedTextRef = useRef('')
  const searchOpenRef = useRef(false)
  const headingOffsetsRef = useRef(null)
  const headingOffsetElementsRef = useRef(null)
  const headingScrollerRef = useRef(null)
  const headingLayoutDirtyRef = useRef(true)
  const headingTimerRef = useRef(0)
  const headingLastRunRef = useRef(0)
  const derivedRafRef = useRef(0)
  const derivedTimerRef = useRef(0)
  const derivedLastRunRef = useRef(0)
  const observedWidthsRef = useRef({})
  const currentHeadingIdRef = useRef(null)
  const pendingHeadingIdRef = useRef(undefined)
  const scrollActiveRef = useRef(false)
  const scrollLastAtRef = useRef(0)
  const scrollIdleTimerRef = useRef(0)
  const layoutRefreshRef = useRef(null)
  const burstSettleTimerRef = useRef(0)
  const contentRapidRef = useRef(false)
  const layoutReadyRef = useRef(false)
  const statsLayoutReadyRef = useRef(false)
  const lastBodyTextRef = useRef('')
  const lastBodyDocRef = useRef('')
  const lastBodyChangeAtRef = useRef(0)

  const [annotationState, setAnnotationState] = useState(() => ({ key: docKey, list: loadAnnotations(docKey) }))
  const annotations = annotationState.key === docKey ? annotationState.list : []
  const annotationsRef = useRef(annotations)
  annotationsRef.current = annotations
  const annotationsDirtyRef = useRef(false)

  const [geometry, setGeometry] = useState({})
  const geometryRef = useRef({})
  const [selection, setSelection] = useState(null)
  const selectionRef = useRef(selection)
  selectionRef.current = selection
  const [overlay, setOverlay] = useState(null)
  const searchOpen = overlay?.type === 'search'
  const [headings, setHeadings] = useState([])
  const headingsRef = useRef([])
  headingsRef.current = headings
  const [currentHeadingId, setCurrentHeadingId] = useState(null)
  const [annotationSaveState, setAnnotationSaveState] = useState('saved')
  const [renderedText, setRenderedText] = useState('')
  const [textEpoch, setTextEpoch] = useState(0)
  const [statsState, setStatsState] = useState({ source: '', value: EMPTY_STATS })
  const [searchQuery, setSearchQuery] = useState('')
  const [searchIndex, setSearchIndex] = useState(0)

  // A resource-address fallback bucket may move to the absolute Host path once that resolves,
  // but switching documents always loads the incoming document's own annotations.
  useEffect(() => {
    const previous = previousDocRef.current
    previousDocRef.current = { key: docKey, address: resourceAddress }
    if (previous.key === docKey) return
    const loaded = loadAnnotations(docKey)
    const resolved = resolveAnnotationMigration({
      previousKey: previous.key, previousResourceAddress: previous.address,
      nextKey: docKey, nextResourceAddress: resourceAddress,
      currentList: annotationsRef.current, loadedList: loaded,
    })
    annotationsDirtyRef.current = resolved.migrated
    setAnnotationSaveState('saved')
    setAnnotationState(current => (current.key === docKey ? current : { key: docKey, list: resolved.list }))
  }, [docKey, resourceAddress])

  useEffect(() => {
    if (annotationState.key !== docKey || !annotationsDirtyRef.current) return
    const saved = saveAnnotations(docKey, annotationState.list)
    annotationsDirtyRef.current = false
    setAnnotationSaveState(saved ? 'saved' : 'failed')
  }, [annotationState, docKey])

  // Reset per-document state before the heading/derived layout effects of the
  // new document run, so a document switch never paints stale headings, offsets
  // or highlights, and a synchronous first heading pass isn't wiped afterwards.
  useLayoutEffect(() => {
    setOverlay(null)
    setSelection(null)
    setCurrentHeadingId(null)
    currentHeadingIdRef.current = null
    setSearchQuery('')
    setSearchIndex(0)
    setRenderedText('')
    renderedTextRef.current = ''
    searchOpenRef.current = false
    textIndexRef.current = null
    geometryRef.current = {}
    setGeometry(previous => (Object.keys(previous).length === 0 ? previous : {}))
    headingsRef.current = []
    setHeadings(previous => (previous.length === 0 ? previous : []))
    headingOffsetsRef.current = null
    headingOffsetElementsRef.current = null
    headingScrollerRef.current = null
    headingLayoutDirtyRef.current = true
    observedWidthsRef.current = {}
    window.clearTimeout(headingTimerRef.current)
    headingTimerRef.current = 0
    window.clearTimeout(derivedTimerRef.current)
    derivedTimerRef.current = 0
    window.clearTimeout(burstSettleTimerRef.current)
    burstSettleTimerRef.current = 0
    window.clearTimeout(scrollIdleTimerRef.current)
    scrollIdleTimerRef.current = 0
    scrollActiveRef.current = false
    scrollLastAtRef.current = 0
    pendingHeadingIdRef.current = undefined
    if (derivedRafRef.current) window.cancelAnimationFrame(derivedRafRef.current)
    derivedRafRef.current = 0
    progressRatioRef.current = 0
    progressPercentRef.current = 0
    layoutReadyRef.current = false
    statsLayoutReadyRef.current = false
    if (progressFillRef.current) progressFillRef.current.style.transform = 'scaleX(0)'
    progressRef.current?.setAttribute('aria-valuenow', '0')
    window.clearTimeout(jumpTimer.current)
  }, [resourceAddress])

  const commitAnnotations = useCallback(updater => {
    annotationsDirtyRef.current = true
    setAnnotationState(previous => {
      if (previous.key !== docKey) return previous
      const list = typeof updater === 'function' ? updater(previous.list) : updater
      return { key: previous.key, list }
    })
  }, [docKey])

  const updateAnnotation = useCallback((id, patch) => {
    commitAnnotations(list => list.map(annotation => (
      annotation.id === id ? { ...annotation, ...patch, updatedAt: Date.now() } : annotation
    )))
  }, [commitAnnotations])

  const deleteAnnotation = useCallback(id => {
    const current = annotationsRef.current
    const index = current.findIndex(annotation => annotation.id === id)
    if (index < 0) return
    const removed = current[index]
    const next = [...current.slice(0, index), ...current.slice(index + 1)]
    commitAnnotations(next)
    setOverlay(previous => (previous?.type === 'annotation' && previous.annotationId === id ? null : previous))
    showToast(t('notes.deleted'), {
      label: t('undo'),
      onClick: () => {
        const latest = annotationsRef.current
        if (latest.some(annotation => annotation.id === removed.id)) return
        const restored = [...latest]
        restored.splice(Math.min(index, restored.length), 0, removed)
        commitAnnotations(restored)
        showToast(t('notes.restored'))
      },
    })
  }, [commitAnnotations, showToast, t])

  const text = content?.kind === 'text' ? content.text : ''
  const streaming = content?.kind === 'text' ? !content.eof : false
  const split = useMemo(() => splitFrontmatter(text), [text])
  const frontmatterRows = useMemo(() => (split ? parseFrontmatterRows(split.source) : []), [split])
  const bodyText = split ? split.body : text
  const settledBodyText = streaming ? null : bodyText
  bodyTextRef.current = bodyText
  streamingRef.current = streaming
  const stats = statsState.source === bodyText ? statsState.value : EMPTY_STATS
  const statsPending = statsState.source !== bodyText && bodyText.trim() !== ''
  const showDocMeta = stats.units > 0 || annotations.length > 0 || statsPending
  const pathImages = useMemo(() => ({
    resolve: value => markdownImageUrl(document.baseURI, absolutePath, value),
  }), [absolutePath])
  const labels = useMemo(() => ({
    code: {
      copyLabel: t('md.copy'), copiedLabel: t('md.copied'),
      toolbarLabels: { codeLabel: t('md.codeTitle'), wrapLabel: t('md.wrap'), unwrapLabel: t('md.unwrap') },
    },
    footnotes: t('md.footnotes'),
  }), [t])

  // A settled revision computes stats in the layout pass below (with the
  // heading collection), so the docmeta row is filled before first paint. Rapid
  // content bursts rescan only after they pause, so chunks do not multiply
  // full-document work.
  useEffect(() => {
    if (!contentRapidRef.current || bodyText.trim() === '') return undefined
    const timer = window.setTimeout(() => {
      const value = countReadingStats(bodyText)
      setStatsState(previous => (
        previous.source === bodyText && previous.value.units === value.units
          && previous.value.minutes === value.minutes && previous.value.cjk === value.cjk
          && previous.value.words === value.words
          ? previous
          : { source: bodyText, value }
      ))
    }, STATS_STREAMING_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [bodyText, streaming])

  // One canonical text index per content revision. Selection, find, highlight
  // and annotation geometry all share it until a relevant DOM mutation clears
  // the cache; the old pipeline re-walked the full article for each caller.
  const getTextIndex = useCallback(() => {
    const root = markdownRef.current
    if (!root) return null
    const cached = textIndexRef.current
    const text = bodyTextRef.current
    if (cached && cached.root === root && cached.text === text) return cached.index
    const index = buildTextIndex(root)
    textIndexRef.current = { root, text, index }
    return index
  }, [])

  const commitHeading = useCallback(next => {
    window.clearTimeout(scrollIdleTimerRef.current)
    scrollIdleTimerRef.current = 0
    pendingHeadingIdRef.current = undefined
    if (currentHeadingIdRef.current === next) return
    currentHeadingIdRef.current = next
    setCurrentHeadingId(next)
  }, [])

  const applyActiveHeading = useCallback(next => {
    // A changed toolbar title is cheap DOM text, but while the sticky toolbar
    // is inside the scrolling preview, Chromium lays out the whole reader for
    // each visible label change (21 heading changes → 21 full layouts during a
    // fast scroll). Keep the heading ref pending while scrolling and commit it
    // once the scroll settles; title/aria/outline update with the same commit.
    if (scrollActiveRef.current) {
      const now = typeof performance !== 'undefined' ? performance.now() : Date.now()
      // The boolean can outlive its timer when another action (outline jump)
      // clears the timer without clearing the flag. Time is the source of truth:
      // after the idle window a pending change may always commit.
      if (now - scrollLastAtRef.current < SCROLL_IDLE_COMMIT_MS) {
        pendingHeadingIdRef.current = next === currentHeadingIdRef.current ? undefined : next
        return
      }
    }
    commitHeading(next)
  }, [commitHeading])

  const recomputeScrollState = useCallback(() => {
    const scroller = scrollerRef.current
    if (!scroller) return
    const ratio = scrollProgress(scroller.scrollTop, scroller.scrollHeight, scroller.clientHeight)
    if (progressFillRef.current && progressRatioRef.current !== ratio) {
      progressRatioRef.current = ratio
      progressFillRef.current.style.transform = `scaleX(${ratio})`
    }
    const percent = progressPercent(ratio)
    if (progressRef.current && progressPercentRef.current !== percent) {
      progressPercentRef.current = percent
      progressRef.current.setAttribute('aria-valuenow', String(percent))
    }
    const list = headingsRef.current
    if (list.length === 0) { applyActiveHeading(null); return }
    let offsets = headingOffsetsRef.current
    let elements = headingOffsetElementsRef.current
    let needsMeasure = true
    if (offsets && elements && !headingLayoutDirtyRef.current && headingScrollerRef.current === scroller) {
      const prefix = Math.min(elements.length, list.length)
      let samePrefix = true
      for (let index = 0; index < prefix; index += 1) {
        if (elements[index] !== list[index].el) { samePrefix = false; break }
      }
      if (samePrefix && elements.length === list.length) {
        needsMeasure = false
      } else if (samePrefix && elements.length < list.length) {
        // Streaming appends headings after frozen content: only the new
        // headings need a layout read; earlier offsets stay valid.
        const measured = elements.length
        const nextOffsets = offsets.slice()
        const nextElements = elements.slice()
        const scrollerRect = scroller.getBoundingClientRect()
        for (let index = measured; index < list.length; index += 1) {
          const headingRect = list[index].el.getBoundingClientRect()
          nextOffsets.push(headingRect.top - scrollerRect.top + scroller.scrollTop)
          nextElements.push(list[index].el)
        }
        offsets = nextOffsets
        elements = nextElements
        headingOffsetsRef.current = offsets
        headingOffsetElementsRef.current = elements
        headingScrollerRef.current = scroller
        headingLayoutDirtyRef.current = false
        needsMeasure = false
      }
    }
    if (needsMeasure) {
      const scrollerRect = scroller.getBoundingClientRect()
      const headingElements = list.map(heading => heading.el)
      const headingRects = headingElements.map(element => element.getBoundingClientRect())
      offsets = offsetsFromRects(headingRects, scrollerRect.top, scroller.scrollTop)
      headingOffsetsRef.current = offsets
      headingOffsetElementsRef.current = headingElements
      headingScrollerRef.current = scroller
      headingLayoutDirtyRef.current = false
    }
    const found = findActiveHeading(offsets, scroller.scrollTop, 74)
    applyActiveHeading(found < 0 ? list[0].id : list[found].id)
  }, [applyActiveHeading])

  // Collecting headings walks the rendered DOM and clones KaTeX markup for the
  // outline. Do it after paint and at most once per stream window; unchanged
  // headings reuse both their extracted segments and their previous models.
  const flushHeadings = useCallback(() => {
    window.clearTimeout(headingTimerRef.current)
    headingTimerRef.current = 0
    headingLastRunRef.current = typeof performance !== 'undefined' ? performance.now() : Date.now()
    const root = markdownRef.current
    if (!root) return
    const previous = headingsRef.current
    const next = collectHeadingModels(root, previous, { lazyMathHtml: true })
    if (next === previous) return
    if (streamingRef.current || contentRapidRef.current) {
      // Existing offsets assume earlier headings did not move. If a heading
      // before the last one changed (or headings disappeared), re-measure all;
      // otherwise only new appended headings need layout reads.
      const shared = Math.min(previous.length, next.length)
      for (let index = 0; index < shared; index += 1) {
        if (previous[index] !== next[index] && index < next.length - 1) {
          headingLayoutDirtyRef.current = true
          break
        }
      }
      if (previous.length > next.length) headingLayoutDirtyRef.current = true
    }
    headingsRef.current = next
    setHeadings(next)
  }, [])

  const scheduleHeadingCollection = useCallback(immediate => {
    if (headingTimerRef.current) {
      if (!immediate) return
      window.clearTimeout(headingTimerRef.current)
      headingTimerRef.current = 0
    }
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now()
    const delay = immediate ? 0 : Math.max(0, STREAMING_REFRESH_MS - (now - headingLastRunRef.current))
    headingTimerRef.current = window.setTimeout(flushHeadings, delay)
  }, [flushHeadings])

  // A content burst (streaming chunks, or rapid auto-refresh file appends whose
  // pages are already at EOF) defers heading extraction to the throttled timer.
  // A settled revision collects in the layout phase so headings are present in
  // the first paint and a settle never leaves the outline one frame behind.
  useLayoutEffect(() => {
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now()
    const doc = resourceAddress ?? ''
    const docChanged = lastBodyDocRef.current !== doc
    const textChanged = lastBodyTextRef.current !== bodyText
    const rapid = streaming || (!docChanged && textChanged && lastBodyChangeAtRef.current > 0
      && now - lastBodyChangeAtRef.current < CONTENT_BURST_WINDOW_MS)
    if (docChanged || textChanged) {
      lastBodyDocRef.current = doc
      lastBodyTextRef.current = bodyText
      lastBodyChangeAtRef.current = now
    }
    contentRapidRef.current = rapid
    if (!rapid) {
      window.clearTimeout(burstSettleTimerRef.current)
      burstSettleTimerRef.current = 0
      flushHeadings()
      if (bodyText.trim() === '') {
        setStatsState(previous => (previous.source === bodyText ? previous : { source: bodyText, value: EMPTY_STATS }))
      } else {
        const value = countReadingStats(bodyText)
        setStatsState(previous => (
          previous.source === bodyText && previous.value.units === value.units
            && previous.value.minutes === value.minutes && previous.value.cjk === value.cjk
            && previous.value.words === value.words
            ? previous
            : { source: bodyText, value }
        ))
      }
    } else {
      // After a burst goes quiet, take one final full heading measurement (the
      // throttled heading/search passes have already flushed by now) so a
      // later layout change or active-section step sees settled offsets.
      window.clearTimeout(burstSettleTimerRef.current)
      burstSettleTimerRef.current = window.setTimeout(() => {
        burstSettleTimerRef.current = 0
        contentRapidRef.current = false
        headingLayoutDirtyRef.current = true
        recomputeScrollState()
      }, CONTENT_BURST_WINDOW_MS)
    }
  }, [bodyText, streaming, resourceAddress, flushHeadings, recomputeScrollState])

  useEffect(() => {
    if (contentRapidRef.current) scheduleHeadingCollection(false)
  }, [bodyText, streaming, resourceAddress, scheduleHeadingCollection])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined
    const scroller = root.closest('[data-textpreview-body]') ?? root
    const markdown = markdownRef.current
    scrollerRef.current = scroller
    let raf = 0
    let disposed = false
    let firstResize = true
    const run = () => { raf = 0; recomputeScrollState() }
    const schedule = () => { if (!raf) raf = window.requestAnimationFrame(run) }
    const finishScroll = () => {
      window.clearTimeout(scrollIdleTimerRef.current)
      scrollIdleTimerRef.current = 0
      if (!scrollActiveRef.current) return
      scrollActiveRef.current = false
      // Re-read the final scroll position instead of trusting the last rAF: on a
      // busy frame the timer can fire before that frame ran. Cached offsets make
      // this one binary search and (usually) no layout.
      recomputeScrollState()
    }
    const onScroll = () => {
      if (selectionRef.current !== null) setSelection(null)
      // Chromium fires `scrollend` after individual wheel ticks and even after
      // each programmatic scrollTop step, so it cannot mark the end of a fast
      // scroll gesture. Reset a trailing idle timer on every scroll event and
      // commit the pending heading only when scrolling has genuinely paused.
      scrollLastAtRef.current = typeof performance !== 'undefined' ? performance.now() : Date.now()
      scrollActiveRef.current = true
      window.clearTimeout(scrollIdleTimerRef.current)
      scrollIdleTimerRef.current = window.setTimeout(finishScroll, SCROLL_IDLE_COMMIT_MS)
      schedule()
    }
    const invalidateLayout = () => {
      headingLayoutDirtyRef.current = true
      layoutRefreshRef.current?.()
      schedule()
    }
    const onResize = entries => {
      // While streaming, Markdown only grows downward: its height changes on
      // every chunk, but existing heading offsets stay valid. Width changes
      // reshape every line (and settled height changes may shift content), so
      // only those plus appended headings invalidate the cached offsets.
      let dirty = false
      let sawKnownWidth = true
      for (const entry of entries) {
        const width = entry.contentRect?.width ?? 0
        const key = entry.target === markdown ? 'markdown' : 'scroller'
        const previousWidth = observedWidthsRef.current[key]
        if (previousWidth === undefined) {
          observedWidthsRef.current[key] = width
          sawKnownWidth = false
        } else if (Math.abs(previousWidth - width) > 0.5) {
          observedWidthsRef.current[key] = width
          dirty = true
        }
      }
      // The first callback(s) after mount/doc switch only seed the width
      // baselines; the initial scroll effect + layout heading pass already
      // measured this revision. Later settled height changes can shift
      // content, so they still invalidate; rapid streams are handled by their
      // append-only paths.
      if (!dirty && !firstResize && sawKnownWidth && !(streamingRef.current || contentRapidRef.current)) dirty = true
      firstResize = false
      if (dirty) {
        headingLayoutDirtyRef.current = true
        layoutRefreshRef.current?.()
      }
      schedule()
    }
    const onMediaLoad = event => {
      if (event.target?.tagName === 'IMG') invalidateLayout()
    }
    scroller.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', invalidateLayout)
    if (markdown) markdown.addEventListener('load', onMediaLoad, true)
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(onResize) : null
    observer?.observe(scroller)
    if (markdown) observer?.observe(markdown)
    if (document.fonts?.ready && document.fonts.status !== 'loaded') {
      document.fonts.ready.then(() => { if (!disposed) invalidateLayout() }).catch(() => {})
    }
    recomputeScrollState()
    return () => {
      disposed = true
      scroller.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', invalidateLayout)
      if (markdown) markdown.removeEventListener('load', onMediaLoad, true)
      observer?.disconnect()
      if (raf) window.cancelAnimationFrame(raf)
      window.clearTimeout(scrollIdleTimerRef.current)
      scrollIdleTimerRef.current = 0
      scrollActiveRef.current = false
      scrollLastAtRef.current = 0
      pendingHeadingIdRef.current = undefined
    }
  }, [recomputeScrollState, resourceAddress, commitHeading])

  useEffect(() => {
    recomputeScrollState()
  }, [headings, recomputeScrollState])

  useEffect(() => {
    if (!statsLayoutReadyRef.current) {
      statsLayoutReadyRef.current = true
      return
    }
    headingLayoutDirtyRef.current = true
    recomputeScrollState()
  }, [
    stats.units, stats.minutes, annotations.length,
    settings.fontSize, settings.lineHeight, settings.paragraphGap,
    settings.fontFamily, settings.customFont, settings.contentWidth, recomputeScrollState,
  ])

  useEffect(() => {
    // Rapid bursts only append content; the trailing burst timer, newly
    // appended headings and the final settle handle their offsets instead of
    // remeasuring every heading on every chunk.
    if (contentRapidRef.current) { layoutReadyRef.current = true; return }
    if (!layoutReadyRef.current) {
      // First settled commit after mount/doc switch: the reset + heading/scroll
      // layout effects already measured this state, so do not measure twice.
      layoutReadyRef.current = true
      return
    }
    headingLayoutDirtyRef.current = true
    recomputeScrollState()
  }, [settledBodyText, streaming, recomputeScrollState])

  const anchorKey = useMemo(() => annotations.map(annotation => (
    [annotation.id, annotation.start, annotation.end, annotation.quote, annotation.prefix, annotation.suffix].join('\u0001')
  )).join('\u0002'), [annotations])

  searchOpenRef.current = searchOpen
  renderedTextRef.current = renderedText

  const measureGeometry = useCallback(index => {
    const article = articleRef.current
    if (!article || !index) return
    const base = article.getBoundingClientRect()
    const next = {}
    for (const annotation of annotationsRef.current) {
      const span = resolveAnnotation(index, annotation)
      if (!span) continue
      const range = createRangeForOffsets(index, span.start, span.end)
      if (!range) continue
      const rects = mergeClientRects(range.getClientRects())
      if (rects.length === 0) continue
      next[annotation.id] = {
        start: span.start, end: span.end,
        rects: rects.map(rect => ({ x: rect.left - base.left, y: rect.top - base.top, w: rect.width, h: rect.height })),
      }
    }
    geometryRef.current = next
    setGeometry(previous => (sameGeometry(previous, next) ? previous : next))
  }, [])

  const runDerivedRefresh = useCallback(() => {
    derivedRafRef.current = 0
    window.clearTimeout(derivedTimerRef.current)
    derivedTimerRef.current = 0
    derivedLastRunRef.current = typeof performance !== 'undefined' ? performance.now() : Date.now()
    const wantsGeometry = annotationsRef.current.length > 0
    const wantsSearch = searchOpenRef.current
    if (!wantsGeometry && !wantsSearch) return
    const index = getTextIndex()
    if (!index) return
    if (wantsGeometry) measureGeometry(index)
    if (wantsSearch && renderedTextRef.current !== index.text) {
      renderedTextRef.current = index.text
      setRenderedText(index.text)
    }
    // Range objects point at concrete text nodes. A rebuilt index has fresh
    // nodes after Shiki/wrap/content mutations, so repaint CSS highlights even
    // when match offsets and anchor rectangles are unchanged.
    setTextEpoch(epoch => epoch + 1)
  }, [getTextIndex, measureGeometry])

  // Geometry and search share one coalesced refresh. Streaming refreshes at a
  // bounded cadence instead of once per chunk; passive DOM work (Shiki) waits
  // for a short settle window so scrolling does not trigger a full re-measure
  // in the middle of a burst. Explicit edits and completed streams run next frame.
  const scheduleDerivedRefresh = useCallback(mode => {
    if (annotationsRef.current.length === 0 && !searchOpenRef.current) return
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now()
    const startFrame = () => {
      if (!derivedRafRef.current) derivedRafRef.current = window.requestAnimationFrame(runDerivedRefresh)
    }
    if (mode === 'immediate') {
      window.clearTimeout(derivedTimerRef.current)
      derivedTimerRef.current = 0
      startFrame()
      return
    }
    if (derivedRafRef.current) return
    if (mode === 'stream') {
      if (derivedTimerRef.current) return
      const delay = Math.max(0, STREAMING_REFRESH_MS - (now - derivedLastRunRef.current))
      if (delay <= 0) { startFrame(); return }
      derivedTimerRef.current = window.setTimeout(() => {
        derivedTimerRef.current = 0
        startFrame()
      }, delay)
      return
    }
    window.clearTimeout(derivedTimerRef.current)
    derivedTimerRef.current = window.setTimeout(() => {
      derivedTimerRef.current = 0
      startFrame()
    }, DOM_SETTLE_MS)
  }, [runDerivedRefresh])
  layoutRefreshRef.current = () => scheduleDerivedRefresh('immediate')

  useLayoutEffect(() => {
    if (!searchOpen) return
    const index = getTextIndex()
    if (!index) return
    renderedTextRef.current = index.text
    setRenderedText(index.text)
  }, [searchOpen, getTextIndex])

  const rawSearchMatches = useMemo(() => (
    searchOpen ? findTextMatches(renderedText, searchQuery, MAX_SEARCH_MATCHES + 1) : []
  ), [searchOpen, renderedText, searchQuery])
  const searchTruncated = rawSearchMatches.length > MAX_SEARCH_MATCHES
  const searchMatches = useMemo(() => (
    searchTruncated ? rawSearchMatches.slice(0, MAX_SEARCH_MATCHES) : rawSearchMatches
  ), [rawSearchMatches, searchTruncated])
  const activeSearchIndex = searchMatches.length > 0
    ? Math.min(Math.max(0, searchIndex), searchMatches.length - 1)
    : 0
  const highlightCss = useMemo(() => {
    if (!cssHighlightsSupported) return ''
    const fills = HIGHLIGHT_FILLS[palette.tone] ?? HIGHLIGHT_FILLS.light
    const searchFills = SEARCH_FILLS[palette.tone] ?? SEARCH_FILLS.light
    return [
      ...HIGHLIGHT_COLORS.map(color => (
        `::highlight(${highlightPrefix}-${color}) { background-color: ${fills[color]}; }`
      )),
      `::highlight(${highlightPrefix}-search) { background-color: ${searchFills.match}; }`,
      `::highlight(${highlightPrefix}-search-current) { background-color: ${searchFills.current}; }`,
    ].join('\n')
  }, [palette.tone, highlightPrefix])

  // Re-measure annotation rectangles after anchors, typography, width or
  // content change. Without annotations there is nothing to measure.
  useEffect(() => {
    if (!articleRef.current || !markdownRef.current || annotationsRef.current.length === 0) {
      geometryRef.current = {}
      setGeometry(previous => (Object.keys(previous).length === 0 ? previous : {}))
      return
    }
    scheduleDerivedRefresh('immediate')
  }, [
    anchorKey, settings.fontSize, settings.lineHeight, settings.paragraphGap, settings.fontFamily,
    settings.customFont, settings.contentWidth, absolutePath, resourceAddress, scheduleDerivedRefresh,
  ])

  // Content and streaming updates drive search/geometry at the shared cadence.
  // The layout effect above handles opening search synchronously; ordinary body
  // changes go through the coalesced path.
  useEffect(() => {
    if (!markdownRef.current) return
    if (annotationsRef.current.length === 0 && !searchOpenRef.current) return
    scheduleDerivedRefresh(contentRapidRef.current ? 'stream' : 'immediate')
  }, [bodyText, streaming, resourceAddress, scheduleDerivedRefresh])

  // DOM work inside code blocks (Shiki activation, wrap toggles) must not leave
  // a stale text index. Ignore mutations inside chrome whose text the index
  // excludes (copy labels, KaTeX MathML). A relevant mutation drops the cache
  // and schedules one coalesced refresh when search or annotations consume it.
  useEffect(() => {
    const markdown = markdownRef.current
    if (!markdown || typeof MutationObserver !== 'function') return undefined
    const observer = new MutationObserver(records => {
      let relevant = false
      for (const record of records) {
        const target = record.target
        const element = target?.nodeType === 1 ? target : target?.parentElement
        if (element && typeof element.closest === 'function'
          && element.closest(EXCLUDED_MUTATION_SELECTOR) !== null) continue
        relevant = true
        break
      }
      if (!relevant) return
      textIndexRef.current = null
      const now = typeof performance !== 'undefined' ? performance.now() : Date.now()
      const rapid = streamingRef.current || (lastBodyChangeAtRef.current > 0
        && now - lastBodyChangeAtRef.current < CONTENT_BURST_WINDOW_MS)
      scheduleDerivedRefresh(rapid ? 'stream' : 'settle')
    })
    observer.observe(markdown, { subtree: true, childList: true, characterData: true })
    return () => observer.disconnect()
  }, [resourceAddress, content?.kind, scheduleDerivedRefresh])

  // Paint annotations with the Custom Highlight API so glyphs keep their own contrast.
  // Older Chromium falls back to the DOM rectangles rendered inside `.bmr-highlights`.
  const highlightKey = useMemo(() => annotations.map(annotation => `${annotation.id}\u0002${annotation.color}`).join('\u0001'), [annotations])
  useEffect(() => {
    if (!cssHighlightsSupported) return undefined
    // Plain reading must not build the full visible-text index just to paint
    // zero annotations; the previous cleanup already removed any old names.
    if (annotationsRef.current.length === 0) return undefined
    const index = getTextIndex()
    const names = HIGHLIGHT_COLORS.map(color => `${highlightPrefix}-${color}`)
    if (index) {
      for (const color of HIGHLIGHT_COLORS) {
        const ranges = []
        for (const annotation of annotationsRef.current) {
          if (annotation.color !== color) continue
          const entry = geometry[annotation.id]
          if (!entry) continue
          const range = createRangeForOffsets(index, entry.start, entry.end)
          if (range) ranges.push(range)
        }
        CSS.highlights.set(`${highlightPrefix}-${color}`, makeHighlight(ranges, 0))
      }
    }
    return () => { for (const name of names) CSS.highlights.delete(name) }
  }, [highlightKey, geometry, textEpoch, getTextIndex, highlightPrefix])

  // Find-in-document: highlight every match, with the stepping match above the rest.
  const searchRangesRef = useRef([])
  useEffect(() => {
    if (!cssHighlightsSupported || !searchOpen || searchMatches.length === 0) {
      searchRangesRef.current = []
      return undefined
    }
    const index = getTextIndex()
    if (!index) { searchRangesRef.current = []; return undefined }
    const ranges = new Array(searchMatches.length).fill(null)
    searchMatches.forEach((match, position) => {
      ranges[position] = createRangeForOffsets(index, match.start, match.end)
    })
    searchRangesRef.current = ranges
    const name = `${highlightPrefix}-search`
    CSS.highlights.set(name, makeHighlight(ranges.filter(Boolean), 1))
    return () => { CSS.highlights.delete(name) }
  }, [searchOpen, searchMatches, renderedText, textEpoch, highlightPrefix, getTextIndex])

  // Stepping only swaps one active range: all-match ranges stay cached so
  // Enter/Shift+Enter does not recreate hundreds of Range objects.
  useEffect(() => {
    if (!cssHighlightsSupported) return undefined
    const name = `${highlightPrefix}-search-current`
    const range = searchOpen ? searchRangesRef.current[activeSearchIndex] : null
    if (range) CSS.highlights.set(name, makeHighlight([range], 2))
    else CSS.highlights.delete(name)
    return () => { CSS.highlights.delete(name) }
  }, [searchOpen, activeSearchIndex, searchMatches, textEpoch, highlightPrefix])

  // Keep the active find match comfortably inside the reading viewport.
  useEffect(() => {
    if (!searchOpen || searchMatches.length === 0) return undefined
    const frame = window.requestAnimationFrame(() => {
      const markdown = markdownRef.current
      const scroller = scrollerRef.current
      const match = searchMatches[activeSearchIndex]
      if (!markdown || !scroller || !match) return
      let range = searchRangesRef.current[activeSearchIndex]
      if (!range) {
        const index = getTextIndex()
        if (!index) return
        range = createRangeForOffsets(index, match.start, match.end)
      }
      if (!range) return
      const rect = range.getBoundingClientRect()
      if (rect.width <= 0 && rect.height <= 0) return
      const scrollerRect = scroller.getBoundingClientRect()
      const top = Math.max(0, scroller.scrollTop + (rect.top - scrollerRect.top)
        - Math.max(84, Math.round(scroller.clientHeight * 0.32)))
      scroller.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [searchOpen, searchMatches, activeSearchIndex, getTextIndex])

  const openOverlay = useCallback(next => {
    window.clearTimeout(jumpTimer.current)
    setOverlay(next)
  }, [])
  const closeOverlay = useCallback(() => { setOverlay(null) }, [])

  // Remember whether the reader itself was the last surface the user touched so
  // Ctrl/Cmd+F only becomes find-in-document while reading, not while chatting.
  useEffect(() => {
    const onPointerDown = event => {
      readerActiveRef.current = event.target instanceof Node && Boolean(rootRef.current?.contains(event.target))
    }
    document.addEventListener('pointerdown', onPointerDown, true)
    return () => document.removeEventListener('pointerdown', onPointerDown, true)
  }, [])

  useEffect(() => {
    const onFindKey = event => {
      if (event.defaultPrevented || event.isComposing || event.altKey || event.shiftKey) return
      if (!(event.ctrlKey || event.metaKey) || String(event.key).toLowerCase() !== 'f') return
      const target = event.target
      if (target instanceof Element && target.closest('input, textarea, select, [contenteditable="true"], .bmr-popover')) return
      const root = rootRef.current
      if (!root) return
      const active = document.activeElement
      const activeInside = active instanceof Node && root.contains(active)
      if (!activeInside && !readerActiveRef.current) return
      event.preventDefault()
      event.stopPropagation()
      setSelection(null)
      const button = searchButtonRef.current
      const anchor = button
        ? rectSnapshot(button.getBoundingClientRect())
        : rectSnapshot(root.getBoundingClientRect())
      openOverlay({ type: 'search', anchor, align: 'start', seq: ++overlaySeq.current })
    }
    window.addEventListener('keydown', onFindKey, true)
    return () => window.removeEventListener('keydown', onFindKey, true)
  }, [openOverlay])

  const togglePanel = useCallback((type, event) => {
    if (typeof event?.preventDefault === 'function') event.preventDefault()
    const button = event?.currentTarget
    if (!button) return
    setSelection(null)
    const anchor = rectSnapshot(button.getBoundingClientRect())
    setOverlay(previous => {
      if (previous?.type === type) return null
      window.clearTimeout(jumpTimer.current)
      return {
        type, anchor, align: type === 'outline' || type === 'search' ? 'start' : 'end',
        seq: ++overlaySeq.current,
      }
    })
  }, [])

  const captureSelection = useCallback(() => {
    const markdown = markdownRef.current
    const native = window.getSelection()
    if (!markdown || !native || native.rangeCount === 0 || native.isCollapsed) { setSelection(null); return }
    const range = native.getRangeAt(0)
    if (!markdown.contains(range.commonAncestorContainer)) { setSelection(null); return }
    const index = getTextIndex()
    if (!index) { setSelection(null); return }
    const anchor = selectionToAnchor(index, range)
    if (!anchor) { setSelection(null); return }
    if (anchor.quote.length > MAX_QUOTE_LENGTH) {
      setSelection(null)
      showToast(t('selection.tooLong', { max: MAX_QUOTE_LENGTH }))
      return
    }
    const rect = range.getBoundingClientRect()
    if (rect.width <= 0 && rect.height <= 0) { setSelection(null); return }
    setOverlay(null)
    // A selection in a just-appended stream tail may be ahead of the throttled
    // heading collection; flush before resolving its section label.
    if (headingTimerRef.current) flushHeadings()
    setSelection({
      ...anchor,
      heading: findHeadingPlainTextForRange(markdown, range, headingsRef.current),
      rect: rectSnapshot(rect),
    })
  }, [showToast, t, getTextIndex, flushHeadings])

  useEffect(() => {
    const onMouseUp = event => {
      if (event.button !== 0) return
      const target = event.target
      if (target instanceof Element && target.closest('.bmr-popover, .bmr-selbar, .bmr-toast')) return
      if (!(target instanceof Node) || !markdownRef.current?.contains(target)) return
      window.requestAnimationFrame(captureSelection)
    }
    const onKeyUp = event => {
      if (!event.shiftKey) return
      if (!(event.key.startsWith('Arrow') || event.key === 'Home' || event.key === 'End')) return
      const native = window.getSelection()
      if (!native || !markdownRef.current?.contains(native.anchorNode)) return
      window.requestAnimationFrame(captureSelection)
    }
    document.addEventListener('mouseup', onMouseUp)
    document.addEventListener('keyup', onKeyUp)
    return () => {
      document.removeEventListener('mouseup', onMouseUp)
      document.removeEventListener('keyup', onKeyUp)
    }
  }, [captureSelection])

  useEffect(() => {
    const onSelectionChange = () => {
      if (selectionRef.current === null) return
      const native = window.getSelection()
      if (!native || native.rangeCount === 0 || native.isCollapsed || !markdownRef.current?.contains(native.anchorNode)) {
        setSelection(null)
      }
    }
    document.addEventListener('selectionchange', onSelectionChange)
    return () => document.removeEventListener('selectionchange', onSelectionChange)
  }, [])

  useEffect(() => {
    if (!overlay) return undefined
    const onPointerDown = event => {
      const target = event.target
      if (!(target instanceof Element)) return
      if (target.closest('.bmr-popover, [data-bmr-panel-trigger], .bmr-note-pin, .bmr-selbar, .bmr-toast')) return
      setOverlay(null)
    }
    document.addEventListener('pointerdown', onPointerDown, true)
    return () => document.removeEventListener('pointerdown', onPointerDown, true)
  }, [overlay])

  useEffect(() => {
    const onKeyDown = event => {
      if (event.key !== 'Escape') return
      if (event.isComposing || event.keyCode === 229) return
      if (overlay) {
        event.preventDefault()
        event.stopPropagation()
        setOverlay(null)
        return
      }
      if (selection) {
        event.preventDefault()
        event.stopPropagation()
        setSelection(null)
        clearDocumentSelection(document)
      }
    }
    window.addEventListener('keydown', onKeyDown, true)
    return () => window.removeEventListener('keydown', onKeyDown, true)
  }, [overlay, selection])

  const handleAnnotate = useCallback((color, withNote) => {
    const current = selection
    if (!current) return
    if (annotationsRef.current.length >= MAX_ANNOTATIONS) {
      showToast(t('notes.limit', { max: MAX_ANNOTATIONS }))
      return
    }
    const now = Date.now()
    const annotation = {
      id: createAnnotationId(), start: current.start, end: current.end, docLength: current.docLength,
      quote: current.quote, prefix: current.prefix, suffix: current.suffix, heading: current.heading,
      color, note: '', createdAt: now, updatedAt: now,
    }
    commitAnnotations(list => [...list, annotation])
    clearDocumentSelection(document)
    setSelection(null)
    if (withNote) {
      openOverlay({ type: 'annotation', annotationId: annotation.id, anchor: current.rect, align: 'center', seq: ++overlaySeq.current })
    }
  }, [commitAnnotations, openOverlay, selection, showToast, t])

  const openAskFromSelection = useCallback(() => {
    const current = selection
    if (!current) return
    if (!canAsk) { showToast(t('ask.unavailable')); return }
    setSelection(null)
    openOverlay({
      type: 'ask', anchor: current.rect, align: 'start', seq: ++overlaySeq.current,
      ask: {
        quote: current.quote, heading: current.heading, fileName, note: '',
        defaultQuestion: t('ask.defaultQuestion'),
      },
    })
  }, [canAsk, fileName, openOverlay, selection, showToast, t])

  const openAskFromAnnotation = useCallback(annotation => {
    if (!canAsk) { showToast(t('ask.unavailable')); return }
    const currentOverlay = overlay
    let anchor = currentOverlay?.anchor
    const entry = geometryRef.current[annotation.id]
    const article = articleRef.current
    if (entry?.rects?.length && article) {
      const base = article.getBoundingClientRect()
      const rect = entry.rects[0]
      anchor = { left: base.left + rect.x, top: base.top + rect.y, right: base.left + rect.x + rect.w, bottom: base.top + rect.y + rect.h, width: rect.w, height: rect.h }
    }
    if (!anchor) {
      anchor = { left: window.innerWidth / 2, top: window.innerHeight / 2, right: window.innerWidth / 2, bottom: window.innerHeight / 2, width: 0, height: 0 }
    }
    openOverlay({
      type: 'ask', anchor, align: 'center', seq: ++overlaySeq.current,
      ask: {
        quote: annotation.quote, heading: annotation.heading, fileName, note: annotation.note ?? '',
        defaultQuestion: t('ask.defaultQuestion'),
      },
    })
  }, [canAsk, fileName, openOverlay, overlay, showToast, t])

  const submitAsk = useCallback((question, composer = {}) => {
    const currentOverlay = overlay
    if (!currentOverlay || currentOverlay.type !== 'ask') return
    const payload = currentOverlay.ask
    const trimmed = question.trim()
    if (!payload || trimmed === '' || !canAsk) return
    const actions = inputActionsRef.current
    if (!actions) { showToast(t('ask.unavailable')); return }
    const quoted = payload.quote.replace(/\r\n?/g, '\n').split('\n').map(line => `> ${line}`).join('\n')
    const headingLine = payload.heading
      ? t('ask.messageHeadWithSection', { file: payload.fileName, section: payload.heading })
      : t('ask.messageHead', { file: payload.fileName })
    let message = `${headingLine}\n\n${quoted}`
    if (payload.note && payload.note.trim() !== '') message += `\n\n${t('ask.myNote', { note: payload.note.trim() })}`
    message += `\n\n${trimmed}`
    // Insert through the revision-guarded editor path instead of replacing the
    // draft: staged attachments, reference chips and any existing text survive.
    const hasExistingText = composer.hasExistingText === true
    const hasContent = composer.hasContent === true
    let inserted = false
    try {
      const text = `${hasExistingText ? '\n\n' : ''}${message}`
      const captured = actions.captureInsertion()
      // Never replace selected composer text: collapse any non-empty selection
      // to its end, then insert the question as one guarded edit.
      const insertion = captured.end > captured.start
        ? { start: captured.end, end: captured.end, draftRev: captured.draftRev }
        : captured
      inserted = actions.insertText(text, insertion)
    } catch { inserted = false }
    if (!inserted) {
      // Leave the panel and selection open so the question can be copied or retried.
      showToast(t('ask.appendFailed'))
      return
    }
    if (hasContent) {
      showToast(t('ask.appended'))
    } else {
      window.setTimeout(() => {
        try { actions.submit() } catch { /* The composer surfaces its own notices. */ }
      }, 0)
      showToast(t('ask.sent'))
    }
    clearDocumentSelection(document)
    setOverlay(null)
  }, [canAsk, overlay, showToast, t])

  const jumpToHeading = useCallback(heading => {
    const scroller = scrollerRef.current
    if (!scroller) return
    const scrollerRect = scroller.getBoundingClientRect()
    const headingRect = heading.el.getBoundingClientRect()
    const top = Math.max(0, scroller.scrollTop + (headingRect.top - scrollerRect.top) - 68)
    commitHeading(heading.id)
    scroller.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    setOverlay(null)
  }, [commitHeading])

  const markHeadingLayoutDirty = useCallback(() => {
    headingLayoutDirtyRef.current = true
    recomputeScrollState()
  }, [recomputeScrollState])

  const changeSearchQuery = useCallback(value => {
    setSearchQuery(value)
    setSearchIndex(0)
  }, [])

  const stepSearch = useCallback(direction => {
    const count = searchMatches.length
    if (count === 0) return
    setSearchIndex(previous => {
      const current = Math.min(Math.max(0, previous), count - 1)
      return (current + direction + count) % count
    })
  }, [searchMatches.length])

  const jumpToAnnotation = useCallback(id => {
    const scroller = scrollerRef.current
    const entry = geometryRef.current[id]
    const article = articleRef.current
    setOverlay(null)
    if (!scroller || !entry?.rects?.length || !article) return
    const scrollerRect = scroller.getBoundingClientRect()
    const articleRect = article.getBoundingClientRect()
    const rect = entry.rects[0]
    const top = Math.max(0, scroller.scrollTop + (articleRect.top - scrollerRect.top) + rect.y - Math.max(96, Math.round(scroller.clientHeight * 0.24)))
    const reduced = prefersReducedMotion()
    scroller.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' })
    window.clearTimeout(jumpTimer.current)
    const openCard = () => {
      const liveArticle = articleRef.current
      const liveEntry = geometryRef.current[id]
      if (!liveArticle || !liveEntry?.rects?.length) return
      const base = liveArticle.getBoundingClientRect()
      const line = liveEntry.rects[0]
      openOverlay({
        type: 'annotation', annotationId: id, align: 'center', seq: ++overlaySeq.current,
        anchor: { left: base.left + line.x, top: base.top + line.y, right: base.left + line.x + line.w, bottom: base.top + line.y + line.h, width: line.w, height: line.h },
      })
    }
    if (reduced) window.requestAnimationFrame(openCard)
    else jumpTimer.current = window.setTimeout(openCard, 300)
  }, [openOverlay])

  const copyAllAnnotations = useCallback(async () => {
    const list = annotationsRef.current
    if (list.length === 0) return
    const markdown = annotationsToMarkdown(list, fileName, t)
    let copied = false
    try {
      if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(markdown); copied = true }
    } catch { copied = false }
    if (!copied) {
      try {
        const area = document.createElement('textarea')
        area.value = markdown
        area.setAttribute('readonly', '')
        area.style.position = 'fixed'
        area.style.opacity = '0'
        document.body.appendChild(area)
        area.select()
        copied = document.execCommand('copy')
        area.remove()
      } catch { copied = false }
    }
    showToast(copied ? t('notes.copied', { count: list.length }) : t('notes.copyFailed'))
  }, [fileName, showToast, t])

  const handleArticleClick = useCallback(event => {
    if (event.defaultPrevented || event.button !== 0 || event.detail > 1) return
    const target = event.target
    if (target instanceof Element && target.closest('a, button, input, textarea, select, summary, .bmr-note-pin')) return
    const native = window.getSelection()
    if (native && !native.isCollapsed) return
    const article = articleRef.current
    if (!article || annotationsRef.current.length === 0 || Object.keys(geometryRef.current).length === 0) return
    const base = article.getBoundingClientRect()
    const x = event.clientX - base.left
    const y = event.clientY - base.top
    const entries = Object.entries(geometryRef.current)
    for (let index = entries.length - 1; index >= 0; index -= 1) {
      const [id, entry] = entries[index]
      const hit = entry.rects.some(rect => x >= rect.x - 2 && x <= rect.x + rect.w + 2 && y >= rect.y - 1 && y <= rect.y + rect.h + 1)
      if (!hit) continue
      const annotation = annotationsRef.current.find(item => item.id === id)
      if (annotation) {
        setSelection(null)
        openOverlay({
          type: 'annotation', annotationId: id, align: 'center', seq: ++overlaySeq.current,
          anchor: { left: event.clientX, top: event.clientY, right: event.clientX, bottom: event.clientY, width: 0, height: 0 },
        })
      }
      return
    }
  }, [openOverlay])

  if (content?.kind !== 'text') return null

  const currentHeading = headings.find(heading => heading.id === currentHeadingId) ?? null
  const annotationOverlay = overlay?.type === 'annotation'
    ? annotations.find(annotation => annotation.id === overlay.annotationId) ?? null
    : null

  let overlayContent = null
  if (overlay?.type === 'search') {
    overlayContent = (
      <FloatingPanel key={`search-${overlay.seq}`} anchor={overlay.anchor} width={394} align={overlay.align} vars={cssVars} onClose={closeOverlay} ariaLabel={t('search.label')} className="bmr-search-pop">
        <SearchPanel
          query={searchQuery} count={searchMatches.length} index={activeSearchIndex}
          capped={searchTruncated}
          onChange={changeSearchQuery} onNext={() => stepSearch(1)} onPrev={() => stepSearch(-1)}
          onClose={closeOverlay} t={t}
        />
      </FloatingPanel>
    )
  } else if (overlay?.type === 'settings') {
    overlayContent = (
      <FloatingPanel key={`settings-${overlay.seq}`} anchor={overlay.anchor} width={344} align={overlay.align} vars={cssVars} onClose={closeOverlay} ariaLabel={t('settings.title')} className="bmr-settings-pop">
        <SettingsPanel settings={settings} onChange={updateSettings} onReset={resetSettings} onClose={closeOverlay} t={t} />
      </FloatingPanel>
    )
  } else if (overlay?.type === 'outline') {
    overlayContent = (
      <FloatingPanel key={`outline-${overlay.seq}`} anchor={overlay.anchor} width={306} align={overlay.align} vars={cssVars} onClose={closeOverlay} ariaLabel={t('outline.aria')} className="bmr-outline-pop">
        <OutlinePanel headings={headings} currentId={currentHeadingId} onJump={jumpToHeading} onClose={closeOverlay} t={t} />
      </FloatingPanel>
    )
  } else if (overlay?.type === 'notes') {
    overlayContent = (
      <FloatingPanel key={`notes-${overlay.seq}`} anchor={overlay.anchor} width={372} align={overlay.align} vars={cssVars} onClose={closeOverlay} ariaLabel={t('notes.title')} className="bmr-notes-pop">
        <NotesPanel annotations={annotations} resolvedMap={geometry} onJump={jumpToAnnotation} onDelete={deleteAnnotation} onCopyAll={copyAllAnnotations} onClose={closeOverlay} t={t} />
      </FloatingPanel>
    )
  } else if (overlay?.type === 'annotation' && annotationOverlay) {
    overlayContent = (
      <FloatingPanel key={`annotation-${overlay.seq}-${annotationOverlay.id}`} anchor={overlay.anchor} width={368} align={overlay.align} vars={cssVars} onClose={closeOverlay} ariaLabel={t('ann.title')} className="bmr-ann-pop">
        <AnnotationCard
          annotation={annotationOverlay} canAsk={canAsk} saveState={annotationSaveState}
          onChange={patch => updateAnnotation(annotationOverlay.id, patch)}
          onClose={closeOverlay} onAsk={annotation => openAskFromAnnotation(annotation)}
          onDelete={id => deleteAnnotation(id)} t={t}
        />
      </FloatingPanel>
    )
  } else if (overlay?.type === 'ask' && overlay.ask) {
    overlayContent = (
      <FloatingPanel key={`ask-${overlay.seq}`} anchor={overlay.anchor} width={408} align={overlay.align} vars={cssVars} onClose={closeOverlay} ariaLabel={t('ask.title')} className="bmr-ask-pop">
        <AskPanelLive
          useInput={useInput}
          payload={overlay.ask} canAsk={canAsk} onSubmit={submitAsk} onClose={closeOverlay} t={t}
        />
      </FloatingPanel>
    )
  }

  return (
    <div
      ref={rootRef} className="bmr-reader" data-bmr-reader="" data-bmr-theme={settings.theme} data-bmr-tone={palette.tone}
      style={cssVars}
    >
      {highlightCss ? <style data-bmr-highlight-style="">{highlightCss}</style> : null}
      <div className="bmr-toolbar" role="toolbar" aria-label={t('toolbar.label')}>
        <div className="bmr-toolbar-side bmr-toolbar-left">
          <button
            type="button" className={cx('bmr-tbtn', overlay?.type === 'outline' && 'is-open')}
            data-bmr-panel-trigger="outline" aria-label={t('outline.open')} aria-haspopup="dialog"
            aria-expanded={overlay?.type === 'outline'} title={headings.length > 0 ? t('outline.open') : t('outline.empty')}
            disabled={headings.length === 0} onClick={event => togglePanel('outline', event)}
          >
            <IconList size={16} /><span className="bmr-tbtn-label">{t('outline.label')}</span>
          </button>
          <button
            ref={searchButtonRef} type="button" className={cx('bmr-tbtn', overlay?.type === 'search' && 'is-open')}
            data-bmr-panel-trigger="search" aria-label={t('search.open')} aria-haspopup="dialog"
            aria-expanded={overlay?.type === 'search'} title={t('search.openHint')}
            onClick={event => togglePanel('search', event)}
          >
            <IconSearch size={16} /><span className="bmr-tbtn-label">{t('search.label')}</span>
          </button>
          <span
            className="bmr-current-section" title={currentHeading?.text ?? ''}
            aria-label={currentHeading?.text ?? t('reader.ready')}
          >
            {currentHeading ? <HeadingContent heading={currentHeading} srOnly /> : t('reader.ready')}
          </span>
        </div>
        <div className="bmr-toolbar-side bmr-toolbar-right">
          <div className="bmr-font-quick" role="group" aria-label={t('font.size')}>
            <button type="button" className="bmr-tbtn bmr-tbtn-square" aria-label={t('font.decrease')} title={t('font.decrease')} disabled={settings.fontSize <= FONT_SIZE.min} onClick={() => updateSettings({ fontSize: settings.fontSize - 1 })}><IconMinus size={15} /></button>
            <span className="bmr-size-readout" aria-live="polite" title={t('font.size')}>{settings.fontSize}<small>px</small></span>
            <button type="button" className="bmr-tbtn bmr-tbtn-square" aria-label={t('font.increase')} title={t('font.increase')} disabled={settings.fontSize >= FONT_SIZE.max} onClick={() => updateSettings({ fontSize: settings.fontSize + 1 })}><IconPlus size={15} /></button>
          </div>
          <span className="bmr-toolbar-divider" aria-hidden="true" />
          <button
            type="button" className={cx('bmr-tbtn', overlay?.type === 'settings' && 'is-open')}
            data-bmr-panel-trigger="settings" aria-label={t('settings.open')} aria-haspopup="dialog"
            aria-expanded={overlay?.type === 'settings'} title={t('settings.open')}
            onClick={event => togglePanel('settings', event)}
          >
            <span className="bmr-aa" aria-hidden="true">Aa</span><span className="bmr-tbtn-label">{t('settings.label')}</span>
          </button>
          <button
            type="button" className={cx('bmr-tbtn', annotations.length > 0 && 'has-notes', overlay?.type === 'notes' && 'is-open')}
            data-bmr-panel-trigger="notes" aria-label={t('notes.open')} aria-haspopup="dialog"
            aria-expanded={overlay?.type === 'notes'} title={t('notes.open')}
            onClick={event => togglePanel('notes', event)}
          >
            <IconHighlighter size={16} /><span className="bmr-tbtn-label">{t('notes.label')}</span>
            {annotations.length > 0 ? <span className="bmr-count" aria-hidden="true">{annotations.length > 99 ? '99+' : annotations.length}</span> : null}
          </button>
        </div>
        <div ref={progressRef} className="bmr-progress" role="progressbar" aria-label={t('progress.label')} aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}>
          <span ref={progressFillRef} className="bmr-progress-fill" />
        </div>
      </div>

      <main className="bmr-main">
        {showDocMeta ? (
          <div className="bmr-docmeta" aria-busy={statsPending || undefined}>
            {stats.units > 0 ? <span>{t('stats.summary', { units: stats.units.toLocaleString(), minutes: stats.minutes })}</span> : null}
            {annotations.length > 0 ? <span>{t('stats.annotations', { count: annotations.length })}</span> : null}
            {statsPending && annotations.length === 0 ? (
              <span className="bmr-docmeta-placeholder" aria-hidden="true">{'\u00A0'}</span>
            ) : null}
          </div>
        ) : null}
        {split && split.source.trim() !== '' ? (
          <details className="bmr-frontmatter" onToggle={markHeadingLayoutDirty}>
            <summary><IconChevronDown size={13} /><span>{t('frontmatter.title')}</span></summary>
            {frontmatterRows.length > 0 ? (
              <dl className="bmr-frontmatter-grid">
                {frontmatterRows.map((row, index) => (
                  <div key={`${row.key}-${index}`} className="bmr-frontmatter-row"><dt>{row.key}</dt><dd>{row.value}</dd></div>
                ))}
              </dl>
            ) : <pre className="bmr-frontmatter-raw">{split.source.trim()}</pre>}
          </details>
        ) : null}
        <div className="bmr-article" ref={articleRef} onClick={handleArticleClick}>
          {!cssHighlightsSupported ? (
            <div className="bmr-highlights" aria-hidden="true">
              {annotations.map(annotation => {
                const item = geometry[annotation.id]
                if (!item) return null
                return item.rects.map((rect, index) => (
                  <span
                    key={`${annotation.id}-${index}`} className={cx('bmr-hl', `bmr-hl-${annotation.color}`)}
                    style={{ left: rect.x, top: rect.y, width: rect.w, height: rect.h }}
                  />
                ))
              })}
            </div>
          ) : null}
          <div className="bmr-markdown" ref={markdownRef}>
            <MarkdownText text={bodyText} streaming={streaming} labels={labels} pathImages={pathImages} variant="body" />
          </div>
          <div className="bmr-markers">
            {annotations.map(annotation => {
              const item = geometry[annotation.id]
              if (!item || annotation.note.trim() === '') return null
              const rect = item.rects[item.rects.length - 1]
              const excerpt = annotation.quote.replace(/\s+/g, ' ').trim()
              const pinLabel = t('ann.openPinLabel', { quote: excerpt.length > 24 ? `${excerpt.slice(0, 24)}…` : excerpt })
              return (
                <button
                  key={annotation.id} type="button" className={cx('bmr-note-pin', `bmr-pin-${annotation.color}`)}
                  style={{ left: rect.x + rect.w, top: rect.y }} aria-label={pinLabel} title={t('ann.openPin')}
                  onPointerDown={event => event.stopPropagation()}
                  onClick={event => {
                    event.stopPropagation()
                    setSelection(null)
                    openOverlay({
                      type: 'annotation', annotationId: annotation.id, anchor: rectSnapshot(event.currentTarget.getBoundingClientRect()),
                      align: 'start', seq: ++overlaySeq.current,
                    })
                  }}
                >
                  <IconNote size={12} />
                </button>
              )
            })}
          </div>
        </div>
        {!streaming && bodyText.trim() !== '' ? (
          <footer className="bmr-end" aria-hidden="true"><span>{t('footer.end')}</span></footer>
        ) : null}
      </main>

      {selection ? (
        <SelectionToolbar
          anchor={selection.rect} vars={cssVars} t={t} canAsk={canAsk}
          onAnnotate={handleAnnotate} onAsk={openAskFromSelection}
        />
      ) : null}
      {overlayContent}
      {toast ? (
        <Toast toast={toast} vars={cssVars} />
      ) : null}
    </div>
  )
}

export const BetterMarkdownReader = memo(BetterMarkdownReaderView, readerPropsEqual)
