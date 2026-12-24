/** Reader UI surfaces: floating panels, settings, outline, annotations, Ask panel and toast. */
import React, { memo, useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  CONTENT_WIDTH, FONT_OPTIONS, FONT_SIZE, HIGHLIGHT_COLORS, LINE_HEIGHT, MAX_NOTE_LENGTH, PARAGRAPH_GAP,
  PIN_COLORS, READING_THEMES, SWATCH_COLORS,
} from './constants.js'
import { fontStackFor, normalizeHex } from './storage.js'
import { QUICK_PROMPTS } from './i18n.js'
import { HeadingContent } from './heading-view.jsx'
import {
  IconAlert, IconCheck, IconChevronDown, IconChevronUp, IconClose, IconCopy, IconExport, IconHighlighter, IconList,
  IconMinus, IconNote, IconPlus, IconRotateCcw, IconSearch, IconSend, IconSparkles, IconTrash,
} from './icons.jsx'

const cx = (...parts) => parts.filter(Boolean).join(' ')
const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

/** Position one portalled surface inside the viewport, preferring the requested side. */
function useAnchoredPosition(panelRef, anchor, { width = 340, align = 'start', gap = 10, prefer = 'below' } = {}) {
  const [position, setPosition] = useState(null)
  useLayoutEffect(() => {
    const element = panelRef.current
    if (!element || !anchor) return undefined
    let frame = 0
    let timer = 0
    const place = () => {
      const rect = element.getBoundingClientRect()
      const viewportWidth = window.innerWidth
      const viewportHeight = window.innerHeight
      const margin = 12
      const maxLeft = Math.max(margin, viewportWidth - rect.width - margin)
      let left
      if (align === 'end') left = anchor.right - rect.width
      else if (align === 'center') left = (anchor.left + anchor.right - rect.width) / 2
      else left = anchor.left
      left = clamp(left, margin, maxLeft)
      const maxTop = Math.max(margin, viewportHeight - rect.height - margin)
      let top
      if (prefer === 'above') {
        top = anchor.top - gap - rect.height
        if (top < margin) top = anchor.bottom + gap
      } else {
        top = anchor.bottom + gap
        if (top + rect.height > viewportHeight - margin) {
          const above = anchor.top - gap - rect.height
          if (above >= margin) top = above
        }
      }
      top = clamp(top, margin, maxTop)
      setPosition(previous => (previous && Math.abs(previous.left - left) < 0.5 && Math.abs(previous.top - top) < 0.5
        ? previous : { left, top }))
    }
    place()
    frame = window.requestAnimationFrame(place)
    timer = window.setTimeout(place, 80)
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(place) : null
    observer?.observe(element)
    window.addEventListener('resize', place)
    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(timer)
      observer?.disconnect()
      window.removeEventListener('resize', place)
    }
  }, [anchor?.left, anchor?.top, anchor?.right, anchor?.bottom, width, align, gap, prefer])
  return position
}

/**
 * A portalled popover anchored to a toolbar button or a text range.
 * It keeps itself inside the viewport, traps Tab within its controls, and restores focus on close.
 */
export function FloatingPanel({ anchor, width = 340, align = 'start', gap = 10, prefer = 'below', vars, onClose, ariaLabel, className = '', children }) {
  const panelRef = useRef(null)
  const previousFocusRef = useRef(null)
  const position = useAnchoredPosition(panelRef, anchor, { width, align, gap, prefer })
  useLayoutEffect(() => {
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const element = panelRef.current
    if (!element) return undefined
    const frame = window.requestAnimationFrame(() => {
      const target = element.querySelector('[data-autofocus]') ?? element
      if (target && typeof target.focus === 'function') {
        try { target.focus({ preventScroll: true }) } catch { /* Focus is best effort. */ }
      }
    })
    return () => {
      window.cancelAnimationFrame(frame)
      const previous = previousFocusRef.current
      if (previous && previous.isConnected && typeof previous.focus === 'function') {
        try { previous.focus({ preventScroll: true }) } catch { /* Restoring focus is best effort. */ }
      }
    }
  }, [])
  const handleKeyDown = useCallback(event => {
    if (event.key !== 'Tab') return
    const element = panelRef.current
    if (!element) return
    const focusable = [...element.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')]
      .filter(node => node.getClientRects().length > 0)
    if (focusable.length === 0) { event.preventDefault(); element.focus(); return }
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && (document.activeElement === first || document.activeElement === element)) {
      event.preventDefault(); last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault(); first.focus()
    }
  }, [])
  if (typeof document === 'undefined') return null
  return createPortal(
    <section
      ref={panelRef}
      className={cx('bmr-popover', className)}
      role="dialog"
      aria-modal="false"
      aria-label={ariaLabel}
      tabIndex={-1}
      style={{
        ...vars,
        position: 'fixed',
        left: position ? position.left : -9999,
        top: position ? position.top : -9999,
        width: `min(${width}px, calc(100vw - 24px))`,
        maxHeight: 'calc(100vh - 24px)',
        visibility: position ? 'visible' : 'hidden',
        zIndex: 1300,
      }}
      onKeyDown={handleKeyDown}
    >
      {children}
    </section>,
    document.body,
  )
}

function PanelHeader({ icon, title, meta, onClose, closeLabel, children }) {
  return (
    <header className="bmr-panel-head">
      <div className="bmr-panel-heading">
        {icon ? <span className="bmr-panel-icon" aria-hidden="true">{icon}</span> : null}
        <h2 className="bmr-panel-title">{title}</h2>
        {meta !== undefined && meta !== null ? <span className="bmr-panel-meta">{meta}</span> : null}
      </div>
      <div className="bmr-panel-actions">
        {children}
        <button type="button" className="bmr-iconbtn" aria-label={closeLabel} title={closeLabel} onClick={onClose}>
          <IconClose size={16} />
        </button>
      </div>
    </header>
  )
}

function RangeRow({ id, label, valueText, min, max, step, value, onChange, hint, autofocus }) {
  return (
    <div className="bmr-field bmr-range-field">
      <div className="bmr-field-top">
        <label htmlFor={id} className="bmr-field-label">{label}</label>
        <output htmlFor={id} className="bmr-field-value">{valueText}</output>
      </div>
      <input
        id={id} type="range" className="bmr-range" min={min} max={max} step={step} value={value}
        data-autofocus={autofocus ? '' : undefined}
        aria-describedby={hint ? `${id}-hint` : undefined}
        onChange={event => onChange(Number(event.target.value))}
      />
      {hint ? <p id={`${id}-hint`} className="bmr-field-hint">{hint}</p> : null}
    </div>
  )
}

function ColorSwatches({ value, onSelect, label, large = false, getColorLabel }) {
  return (
    <div className={cx('bmr-swatches', large && 'bmr-swatches-large')} role="group" aria-label={label}>
      {HIGHLIGHT_COLORS.map(color => (
        <button
          key={color} type="button"
          className={cx('bmr-swatch-btn', large && 'bmr-swatch-btn-lg', value === color && 'is-active')}
          style={{ '--swatch-color': SWATCH_COLORS[color] }}
          aria-label={getColorLabel ? getColorLabel(color) : (label ? `${label}: ${color}` : color)}
          aria-pressed={value === color}
          title={getColorLabel ? getColorLabel(color) : color}
          onClick={() => onSelect(color)}
        >
          <span className="bmr-swatch-dot" aria-hidden="true" />
        </button>
      ))}
    </div>
  )
}

/** Settings popover: type, spacing, reading themes and content width. */
export function SettingsPanel({ settings, onChange, onReset, onClose, t }) {
  const baseId = useId()
  const [hexDraft, setHexDraft] = useState(settings.customBg)
  useEffect(() => { setHexDraft(settings.customBg) }, [settings.customBg])
  const previewStack = fontStackFor(settings)
  const commitHex = useCallback(raw => {
    const normalized = normalizeHex(raw) ?? normalizeHex(settings.customBg) ?? '#F6F1E8'
    setHexDraft(normalized)
    onChange({ theme: 'custom', customBg: normalized })
  }, [onChange, settings.customBg])
  return (
    <>
      <PanelHeader title={t('settings.title')} icon={<span className="bmr-aa bmr-aa-head" aria-hidden="true">Aa</span>} onClose={onClose} closeLabel={t('close')} />
      <div className="bmr-panel-body bmr-settings-body">
        <section className="bmr-section">
          <h3 className="bmr-section-title">{t('settings.sectionTypography')}</h3>
          <div className="bmr-field">
            <label htmlFor={`${baseId}-font`} className="bmr-field-label">{t('font.family')}</label>
            <div className="bmr-select-wrap">
              <select id={`${baseId}-font`} className="bmr-select" value={settings.fontFamily} onChange={event => onChange({ fontFamily: event.target.value })}>
                {FONT_OPTIONS.map(option => <option key={option.id} value={option.id}>{t(option.labelKey)}</option>)}
              </select>
              <IconChevronDown size={14} />
            </div>
            <div className="bmr-font-preview" style={{ fontFamily: previewStack }} aria-hidden="true">{t('font.preview')}</div>
            {settings.fontFamily === 'custom' ? (
              <div className="bmr-custom-font">
                <label htmlFor={`${baseId}-customfont`} className="bmr-field-label">{t('font.customLabel')}</label>
                <input
                  id={`${baseId}-customfont`} type="text" className="bmr-text-input" value={settings.customFont}
                  placeholder={t('font.customPlaceholder')} maxLength={120} spellCheck={false} autoComplete="off"
                  onChange={event => onChange({ customFont: event.target.value })}
                />
                <p className="bmr-field-hint">{t('font.customHint')}</p>
              </div>
            ) : null}
          </div>
          <RangeRow
            id={`${baseId}-size`} label={t('settings.fontSize')} valueText={`${settings.fontSize} ${t('settings.pxUnit')}`}
            min={FONT_SIZE.min} max={FONT_SIZE.max} step={FONT_SIZE.step} value={settings.fontSize} autofocus
            onChange={value => onChange({ fontSize: value })}
          />
          <RangeRow
            id={`${baseId}-line`} label={t('settings.lineHeight')} valueText={`${settings.lineHeight.toFixed(2)} ${t('settings.timesUnit')}`}
            min={LINE_HEIGHT.min} max={LINE_HEIGHT.max} step={LINE_HEIGHT.step} value={settings.lineHeight}
            onChange={value => onChange({ lineHeight: value })}
          />
          <RangeRow
            id={`${baseId}-gap`} label={t('settings.paragraphGap')} valueText={`${settings.paragraphGap} ${t('settings.pxUnit')}`}
            min={PARAGRAPH_GAP.min} max={PARAGRAPH_GAP.max} step={PARAGRAPH_GAP.step} value={settings.paragraphGap}
            onChange={value => onChange({ paragraphGap: value })}
          />
        </section>
        <section className="bmr-section">
          <h3 className="bmr-section-title">{t('settings.sectionColor')}</h3>
          <div className="bmr-theme-grid" role="group" aria-label={t('settings.sectionColor')}>
            {READING_THEMES.map(theme => (
              <button
                key={theme.id} type="button"
                className={cx('bmr-theme-btn', settings.theme === theme.id && 'is-active')}
                aria-pressed={settings.theme === theme.id}
                onClick={() => onChange({ theme: theme.id })}
              >
                <span className="bmr-theme-swatch" style={{ background: theme.bg, color: theme.fg, borderColor: theme.border }} aria-hidden="true">
                  <span style={{ background: theme.accent }} />
                  <i style={{ background: theme.secondary }} />
                </span>
                <span>{t(theme.labelKey)}</span>
              </button>
            ))}
          </div>
          <div className={cx('bmr-custom-color', settings.theme === 'custom' && 'is-active')}>
            <label htmlFor={`${baseId}-color`} className="bmr-field-label">{t('theme.customLabel')}</label>
            <div className="bmr-color-controls">
              <input
                id={`${baseId}-color`} type="color" className="bmr-color-input"
                value={normalizeHex(hexDraft) ?? normalizeHex(settings.customBg) ?? '#F6F1E8'}
                aria-label={t('theme.customLabel')}
                onChange={event => { const value = normalizeHex(event.target.value) ?? event.target.value.toUpperCase(); setHexDraft(value); onChange({ theme: 'custom', customBg: value }) }}
              />
              <input
                type="text" className="bmr-text-input bmr-hex-input" value={hexDraft} maxLength={7} spellCheck={false}
                aria-label={t('theme.customLabel')}
                onChange={event => {
                  const value = event.target.value
                  setHexDraft(value)
                  if (/^#[0-9a-fA-F]{6}$/.test(value.trim())) onChange({ theme: 'custom', customBg: value.trim().toUpperCase() })
                }}
                onBlur={() => commitHex(hexDraft)}
                onKeyDown={event => { if (event.key === 'Enter') { event.currentTarget.blur() } }}
              />
              <button type="button" className={cx('bmr-chip-btn', settings.theme === 'custom' && 'is-active')} aria-pressed={settings.theme === 'custom'} onClick={() => onChange({ theme: 'custom' })}>{t('theme.custom')}</button>
            </div>
            <p className="bmr-field-hint">{t('settings.autoContrast')}</p>
          </div>
        </section>
        <section className="bmr-section">
          <h3 className="bmr-section-title">{t('settings.sectionLayout')}</h3>
          <RangeRow
            id={`${baseId}-width`} label={t('settings.contentWidth')} valueText={`${settings.contentWidth} ${t('settings.pxUnit')}`}
            min={CONTENT_WIDTH.min} max={CONTENT_WIDTH.max} step={CONTENT_WIDTH.step} value={settings.contentWidth}
            hint={t('settings.widthHint')}
            onChange={value => onChange({ contentWidth: value })}
          />
        </section>
      </div>
      <footer className="bmr-settings-foot">
        <button type="button" className="bmr-btn bmr-btn-ghost" onClick={onReset}><IconRotateCcw size={14} /><span>{t('settings.reset')}</span></button>
        <button type="button" className="bmr-btn bmr-btn-primary" onClick={onClose}>{t('done')}</button>
      </footer>
    </>
  )
}

/** Contextual toolbar shown after selecting visible text in the Markdown body. */
export function SelectionToolbar({ anchor, vars, t, canAsk, onAnnotate, onAsk }) {
  const barRef = useRef(null)
  const position = useAnchoredPosition(barRef, anchor, { width: 360, align: 'center', gap: 10, prefer: 'above' })
  if (typeof document === 'undefined') return null
  return createPortal(
    <div
      ref={barRef} className="bmr-selbar" role="toolbar" aria-label={t('selection.toolbar')}
      style={{
        ...vars, position: 'fixed', left: position ? position.left : -9999, top: position ? position.top : -9999,
        visibility: position ? 'visible' : 'hidden', zIndex: 1400,
      }}
      onPointerDown={event => { event.preventDefault() }}
    >
      <ColorSwatches
        label={t('ann.colorLabel')}
        getColorLabel={color => t('selection.color', { color: t(`color.${color}`) })}
        onSelect={color => onAnnotate(color, false)}
      />
      <span className="bmr-vr" aria-hidden="true" />
      <button type="button" className="bmr-selbtn" title={t('selection.note')} onClick={() => onAnnotate('yellow', true)}>
        <IconNote size={15} /><span>{t('selection.note')}</span>
      </button>
      <button type="button" className="bmr-selbtn bmr-selbtn-ask" disabled={!canAsk} title={canAsk ? t('selection.ask') : t('ask.unavailable')} onClick={onAsk}>
        <IconSparkles size={15} /><span>{t('selection.ask')}</span>
      </button>
    </div>,
    document.body,
  )
}

/**
 * One outline row. Heading models are reused across section changes, so memo
 * skips every row whose current/autofocus state did not change while scrolling
 * and leaves its already-hydrated KaTeX HTML untouched.
 */
const OutlineItem = memo(function OutlineItem({ heading, current, autoFocus, onJump }) {
  return (
    <button
      type="button"
      className={cx('bmr-outline-item', current && 'is-current', `bmr-outline-level-${heading.level}`)}
      style={{ paddingLeft: `${12 + Math.max(0, heading.level - 1) * 13}px` }}
      aria-current={current ? 'location' : undefined}
      data-autofocus={autoFocus ? '' : undefined}
      title={heading.text}
      aria-label={heading.text}
      onClick={() => onJump(heading)}
    >
      <span className="bmr-outline-dot" aria-hidden="true" />
      <span className="bmr-outline-text"><HeadingContent heading={heading} /></span>
    </button>
  )
})

/** Clickable outline generated from the rendered article headings. */
export const OutlinePanel = memo(function OutlinePanel({ headings, currentId, onJump, onClose, t }) {
  return (
    <>
      <PanelHeader title={t('outline.label')} meta={headings.length} icon={<IconList size={16} />} onClose={onClose} closeLabel={t('close')} />
      <div className="bmr-panel-body bmr-outline-body">
        {headings.length === 0 ? (
          <div className="bmr-empty">
            <div className="bmr-empty-icon"><IconList size={24} /></div>
            <p className="bmr-empty-title">{t('outline.empty')}</p>
          </div>
        ) : (
          <nav className="bmr-outline" aria-label={t('outline.aria')}>
            {headings.map((heading, index) => {
              const current = heading.id === currentId
              return (
                <OutlineItem
                  key={heading.id} heading={heading} current={current}
                  autoFocus={current || (!currentId && index === 0)} onJump={onJump}
                />
              )
            })}
          </nav>
        )}
      </div>
    </>
  )
})

/** Compact find bar: live count, Enter/Shift+Enter stepping and Esc close. */
export function SearchPanel({ query, count, index, capped, onChange, onNext, onPrev, onClose, t }) {
  const trimmed = query.trim()
  const empty = trimmed === ''
  const hasMatches = count > 0
  const status = empty ? '' : hasMatches ? `${index + 1} / ${count}${capped ? '+' : ''}` : t('search.none')
  const onKeyDown = event => {
    if (event.nativeEvent?.isComposing || event.keyCode === 229) return
    if (event.key !== 'Enter') return
    event.preventDefault()
    if (!hasMatches) return
    if (event.shiftKey) onPrev()
    else onNext()
  }
  return (
    <div className="bmr-findbar" role="search" aria-label={t('search.label')}>
      <span className="bmr-find-icon" aria-hidden="true"><IconSearch size={16} /></span>
      <input
        type="text" className="bmr-find-input" value={query} data-autofocus=""
        placeholder={t('search.placeholder')} aria-label={t('search.placeholder')}
        maxLength={120} spellCheck={false} autoComplete="off" enterKeyHint="search"
        onChange={event => onChange(event.target.value)} onKeyDown={onKeyDown}
      />
      <span className={cx('bmr-find-count', !empty && !hasMatches && 'is-empty')} role="status" aria-live="polite">
        {status}
      </span>
      <div className="bmr-find-nav">
        <button type="button" className="bmr-iconbtn" aria-label={t('search.prev')} title={t('search.prev')} disabled={!hasMatches} onClick={onPrev}>
          <IconChevronUp size={16} />
        </button>
        <button type="button" className="bmr-iconbtn" aria-label={t('search.next')} title={t('search.next')} disabled={!hasMatches} onClick={onNext}>
          <IconChevronDown size={16} />
        </button>
      </div>
      <button type="button" className="bmr-iconbtn bmr-find-close" aria-label={t('search.close')} title={t('search.close')} onClick={onClose}>
        <IconClose size={16} />
      </button>
    </div>
  )
}

/** Annotation list with jump, delete and Markdown export actions. */
export const NotesPanel = memo(function NotesPanel({ annotations, resolvedMap, onJump, onDelete, onCopyAll, onClose, t }) {
  const sorted = useMemo(() => [...annotations].sort((a, b) => {
    const aStart = resolvedMap[a.id]?.start ?? Number.MAX_SAFE_INTEGER
    const bStart = resolvedMap[b.id]?.start ?? Number.MAX_SAFE_INTEGER
    return aStart - bStart || a.createdAt - b.createdAt
  }), [annotations, resolvedMap])
  return (
    <>
      <PanelHeader
        title={t('notes.title')} meta={annotations.length} icon={<IconHighlighter size={16} />}
        onClose={onClose} closeLabel={t('close')}
      />
      <div className="bmr-panel-body bmr-notes-body">
        {annotations.length === 0 ? (
          <div className="bmr-empty">
            <div className="bmr-empty-icon"><IconNote size={26} /></div>
            <p className="bmr-empty-title">{t('notes.emptyTitle')}</p>
            <p className="bmr-empty-hint">{t('notes.emptyHint')}</p>
          </div>
        ) : (
          <div className="bmr-notes-list">
            {sorted.map((annotation, index) => {
              const located = Boolean(resolvedMap[annotation.id])
              const hasNote = annotation.note.trim() !== ''
              return (
                <div key={annotation.id} className="bmr-note-row">
                  <button
                    type="button" className="bmr-note-main" disabled={!located}
                    title={located ? undefined : t('notes.unresolvedHint')}
                    data-autofocus={index === 0 ? '' : undefined}
                    onClick={() => onJump(annotation.id)}
                  >
                    <span className="bmr-note-stripe" style={{ background: PIN_COLORS[annotation.color] }} aria-hidden="true" />
                    <span className="bmr-note-content">
                      <span className={cx('bmr-note-quote', !hasNote && 'is-single')}>{`“${annotation.quote.trim()}”`}</span>
                      {hasNote ? <span className="bmr-note-text">{annotation.note.trim()}</span> : null}
                      <span className="bmr-note-meta">
                        <span>{annotation.heading || t('notes.noHeading')}</span>
                        {!located ? <span className="bmr-note-missing">{t('notes.unresolved')}</span> : null}
                      </span>
                    </span>
                  </button>
                  <button
                    type="button" className="bmr-iconbtn bmr-note-delete"
                    aria-label={t('notes.delete')} title={t('notes.delete')}
                    onClick={() => onDelete(annotation.id)}
                  >
                    <IconTrash size={14} />
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </div>
      {annotations.length > 0 ? (
        <footer className="bmr-panel-foot">
          <button type="button" className="bmr-btn bmr-btn-ghost" onClick={onCopyAll}>
            <IconExport size={14} /><span>{t('notes.copyAll')}</span>
          </button>
        </footer>
      ) : null}
    </>
  )
})

/** In-place annotation editor. Every edit is committed immediately, so closing never loses a note. */
export function AnnotationCard({ annotation, canAsk, saveState = 'saved', onChange, onClose, onAsk, onDelete, t }) {
  const inputId = useId()
  const saveFailed = saveState === 'failed'
  return (
    <>
      <PanelHeader
        title={t('ann.title')} icon={<span className="bmr-title-dot" style={{ background: PIN_COLORS[annotation.color] }} aria-hidden="true" />}
        onClose={onClose} closeLabel={t('close')}
      />
      <div className="bmr-panel-body bmr-ann-body">
        <div className="bmr-ann-quote-wrap">
          <div className="bmr-mini-label">{t('ann.quoteLabel')}</div>
          <blockquote className="bmr-ann-quote">{annotation.quote}</blockquote>
        </div>
        <div className="bmr-field">
          <span className="bmr-field-label">{t('ann.colorLabel')}</span>
          <ColorSwatches large label={t('ann.colorLabel')} getColorLabel={color => t(`color.${color}`)} value={annotation.color} onSelect={color => onChange({ color })} />
        </div>
        <label htmlFor={inputId} className="bmr-sr-only">{t('ann.title')}</label>
        <textarea
          id={inputId} className="bmr-textarea" rows={4} maxLength={MAX_NOTE_LENGTH}
          value={annotation.note} placeholder={t('ann.notePlaceholder')} data-autofocus=""
          onChange={event => onChange({ note: event.target.value })}
          onKeyDown={event => {
            if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) { event.preventDefault(); onClose() }
          }}
        />
      </div>
      <footer className="bmr-ann-foot">
        <button type="button" className="bmr-btn bmr-btn-danger" onClick={() => onDelete(annotation.id)}>
          <IconTrash size={14} /><span>{t('ann.delete')}</span>
        </button>
        <div className="bmr-ann-foot-end">
          <span className={cx('bmr-autosave', saveFailed && 'is-error')} role="status" aria-live="polite">
            {saveFailed ? <IconAlert size={12} /> : <IconCheck size={12} />}
            <span>{saveFailed ? t('ann.saveFailed') : t('ann.saved')}</span>
          </span>
          <button type="button" className="bmr-btn bmr-btn-ghost" disabled={!canAsk} title={canAsk ? undefined : t('ask.unavailable')} onClick={() => onAsk(annotation)}>
            <IconSparkles size={14} /><span>{t('ann.ask')}</span>
          </button>
          <button type="button" className="bmr-btn bmr-btn-primary" onClick={onClose}>{t('done')}</button>
        </div>
      </footer>
    </>
  )
}

/** Compose a question about the selected excerpt; sends directly or appends to an existing draft. */
export function AskPanel({ payload, draft, hasAttachments = false, canAsk, onSubmit, onClose, t }) {
  const [question, setQuestion] = useState(payload.defaultQuestion ?? t('ask.defaultQuestion'))
  const [touched, setTouched] = useState(false)
  const textareaRef = useRef(null)
  const hasText = typeof draft === 'string' && draft.trim() !== ''
  const hasDraft = hasText || hasAttachments
  const empty = question.trim() === ''
  const submit = useCallback(() => {
    setTouched(true)
    if (empty || !canAsk) return
    onSubmit(question.trim(), { hasExistingText: hasText, hasContent: hasDraft })
  }, [canAsk, empty, hasDraft, hasText, onSubmit, question])
  const onKeyDown = useCallback(event => {
    if (event.key !== 'Enter' || event.shiftKey) return
    if (event.nativeEvent?.isComposing || event.keyCode === 229) return
    event.preventDefault()
    submit()
  }, [submit])
  const choosePrompt = useCallback(prompt => {
    setQuestion(prompt)
    setTouched(false)
    window.requestAnimationFrame(() => {
      const area = textareaRef.current
      if (area) { area.focus(); area.setSelectionRange(prompt.length, prompt.length) }
    })
  }, [])
  return (
    <>
      <PanelHeader title={t('ask.title')} icon={<IconSparkles size={16} />} onClose={onClose} closeLabel={t('close')} />
      <div className="bmr-panel-body bmr-ask-body">
        <div className="bmr-ask-excerpt">
          <div className="bmr-ask-excerpt-head">
            <span className="bmr-mini-label">{t('ask.excerptLabel')}</span>
            <span className="bmr-ask-context" title={payload.heading || payload.fileName}>{payload.heading || payload.fileName}</span>
          </div>
          <blockquote className="bmr-ask-quote">{payload.quote}</blockquote>
          {payload.note && payload.note.trim() !== '' ? (
            <p className="bmr-ask-note"><span>{t('ask.notePrefix')}</span>{payload.note.trim()}</p>
          ) : null}
        </div>
        <div className="bmr-ask-chips" role="group" aria-label={t('ask.questionLabel')}>
          {QUICK_PROMPTS.map(item => {
            const prompt = t(item.promptKey)
            const active = question === prompt
            return (
              <button
                key={item.id} type="button" className={cx('bmr-chip-btn', active && 'is-active')}
                aria-pressed={active} onClick={() => choosePrompt(prompt)}
              >
                {t(item.labelKey)}
              </button>
            )
          })}
        </div>
        <label htmlFor="bmr-ask-question" className="bmr-sr-only">{t('ask.questionLabel')}</label>
        <textarea
          id="bmr-ask-question" ref={textareaRef} className="bmr-textarea bmr-ask-input" rows={4} maxLength={2000}
          value={question} placeholder={t('ask.placeholder')} data-autofocus=""
          onChange={event => { setQuestion(event.target.value); setTouched(false) }}
          onKeyDown={onKeyDown}
        />
        {!canAsk ? <p className="bmr-callout bmr-callout-warn" role="status">{t('ask.unavailable')}</p> : null}
        {canAsk && hasDraft ? (
          <div className="bmr-callout">
            <strong>{hasText ? t('ask.draftPresent') : t('ask.attachmentPresent')}</strong>
            <span>{t('ask.draftHint')}</span>
          </div>
        ) : null}
      </div>
      <footer className="bmr-ask-foot">
        <span className={cx('bmr-ask-hint', touched && empty && 'is-error')}>
          {touched && empty ? t('ask.emptyQuestion') : hasDraft ? t('ask.hintAppend') : t('ask.hintSend')}
        </span>
        <div className="bmr-ask-actions">
          <button type="button" className="bmr-btn bmr-btn-ghost" onClick={onClose}>{t('cancel')}</button>
          <button type="button" className="bmr-btn bmr-btn-primary" disabled={empty || !canAsk} onClick={submit}>
            {hasDraft ? <IconPlus size={14} /> : <IconSend size={14} />}
            <span>{hasDraft ? t('ask.append') : t('ask.send')}</span>
          </button>
        </div>
      </footer>
    </>
  )
}

/** Short non-blocking status message, optionally carrying an Undo action. */
export function Toast({ toast, vars }) {
  if (typeof document === 'undefined' || !toast) return null
  return createPortal(
    <div className="bmr-toast" role="status" aria-live="polite" style={{ ...vars, zIndex: 1600 }}>
      <span className="bmr-toast-dot" aria-hidden="true" />
      <span className="bmr-toast-text">{toast.text}</span>
      {toast.action ? (
        <button type="button" className="bmr-toast-action" onClick={() => { toast.action.onClick() }}>
          {toast.action.label}
        </button>
      ) : null}
    </div>,
    document.body,
  )
}
