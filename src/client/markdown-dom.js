/** Pure Markdown helpers plus DOM text indexing and annotation anchoring. */
import { MAX_SEARCH_MATCHES } from './constants.js'

const FRONTMATTER = /^\uFEFF?---[ \t]*\r?\n(?:([\s\S]*?)\r?\n)??(?:---|\.\.\.)[ \t]*(?:\r?\n|$)/u

/** Split leading YAML frontmatter from the Markdown body (same rule as the builtin viewer). */
export function splitFrontmatter(text) {
  if (typeof text !== 'string' || text === '') return undefined
  const match = FRONTMATTER.exec(text)
  if (match === null) return undefined
  return { source: match[1] ?? '', body: text.slice(match[0].length) }
}

/** Parse simple top-level `key: value` lines for a quiet metadata disclosure. */
export function parseFrontmatterRows(source) {
  if (typeof source !== 'string' || source.trim() === '') return []
  const rows = []
  for (const rawLine of source.replace(/\r\n?/g, '\n').split('\n')) {
    if (rawLine.trim() === '' || /^\s/.test(rawLine) || rawLine.trim().startsWith('#')) continue
    const match = /^([^:#][^:]*?)\s*:\s*(.*)$/.exec(rawLine)
    if (match === null) continue
    let value = match[2].trim()
    if (value.length >= 2 && ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'")))) {
      value = value.slice(1, -1)
    }
    if (value.length > 280) value = `${value.slice(0, 277)}…`
    rows.push({ key: match[1].trim().slice(0, 80), value })
    if (rows.length >= 16) break
  }
  return rows
}

const ASCII_CLASS = new Uint8Array(128)
for (let code = 48; code <= 57; code += 1) ASCII_CLASS[code] = 1
for (let code = 65; code <= 90; code += 1) ASCII_CLASS[code] = 1
for (let code = 97; code <= 122; code += 1) ASCII_CLASS[code] = 1
ASCII_CLASS[39] = 2 // apostrophe joins a word
ASCII_CLASS[60] = 3 // '<' may open an HTML tag

/**
 * Count visible CJK characters and Latin words in one allocation-free pass.
 * The original pipeline ran separate HTML-tag and symbol replacements and then
 * two global match arrays over the same string; here HTML spans are skipped and
 * stripped symbols / other punctuation act as word separators directly.
 * Hyphens are separators because the original symbol pass removed every '-'.
 */
function countVisibleUnits(text) {
  let cjk = 0
  let words = 0
  let state = 0 // 0 outside a word, 1 inside, 2 after an in-word apostrophe
  const length = text.length
  for (let index = 0; index < length; index += 1) {
    const code = text.charCodeAt(index)
    if (code < 128) {
      const kind = ASCII_CLASS[code]
      if (kind === 1) {
        if (state === 0) words += 1
        state = 1
      } else if (kind === 2) {
        state = state === 1 ? 2 : 0
      } else if (kind === 3) {
        const close = text.indexOf('>', index + 1)
        if (close > index + 1) index = close
        state = 0
      } else {
        state = 0
      }
    } else if ((code >= 0x3400 && code <= 0x9FFF) || (code >= 0xF900 && code <= 0xFAFF)) {
      cjk += 1
      state = 0
    } else if (code === 0x2019) {
      state = state === 1 ? 2 : 0
    } else {
      state = 0
    }
  }
  return { cjk, words }
}

/** Rough reading statistics: CJK characters plus Latin word tokens, ignoring markup and formulas. */
export function countReadingStats(text) {
  if (typeof text !== 'string' || text.trim() === '') return { units: 0, minutes: 0, cjk: 0, words: 0 }
  // The first seven stages are the original passes in the original order.
  // The HTML-tag and symbol passes are folded into countVisibleUnits: both only
  // turn characters into separators, and the scanner never joins across them.
  const visible = text
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\\\([\s\S]*?\\\)/g, ' ')
    .replace(/\\\[[\s\S]*?\\\]/g, ' ')
    .replace(/\$(?!\s)[^$\n]+?\$/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
  const { cjk, words } = countVisibleUnits(visible)
  const units = cjk + words
  if (units === 0) return { units: 0, minutes: 0, cjk: 0, words: 0 }
  const minutes = Math.max(1, Math.ceil(cjk / 350 + words / 220))
  return { units, minutes, cjk, words }
}

/**
 * Find non-overlapping literal matches in visible text, ignoring letter case.
 * Regex escaping keeps punctuation and Markdown-ish input literal and `index`
 * stays in UTF-16 code units so callers can feed it straight to Range helpers.
 * @param {string} text - canonical rendered text.
 * @param {string} query - literal search query.
 * @param {number} limit - maximum matches returned.
 */
export function findTextMatches(text, query, limit = MAX_SEARCH_MATCHES) {
  if (typeof text !== 'string' || text === '') return []
  const needle = typeof query === 'string' ? query.trim() : ''
  if (needle === '') return []
  // Allow one probe past the display cap so exactly-at-cap results are not
  // misreported as truncated; callers slice the visible list themselves.
  const safeLimit = Number.isFinite(limit) ? Math.max(1, Math.min(MAX_SEARCH_MATCHES + 1, Math.trunc(limit))) : MAX_SEARCH_MATCHES
  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const pattern = new RegExp(escaped, 'giu')
  const matches = []
  let match
  while ((match = pattern.exec(text)) !== null) {
    if (match[0].length === 0) { pattern.lastIndex += 1; continue }
    matches.push({ start: match.index, end: match.index + match[0].length })
    if (matches.length >= safeLimit) break
  }
  return matches
}

const SKIP_TEXT_SELECTOR = '.katex-mathml, [data-text-interaction-exclude], button, svg, script, style, noscript, template, input, textarea, select, [hidden]'

// TreeWalker constants kept local so this pure helper runs in Node's checks too.
const SHOW_ELEMENT_AND_TEXT = 0x1 | 0x4
const FILTER_ACCEPT = 1
const FILTER_REJECT = 2
const FILTER_SKIP = 3

function countTextLength(text) {
  // UTF-16 code units, matching Range offsets, DOM node lengths and String#slice.
  return text.length
}

/**
 * Build the canonical visible-text index of a rendered Markdown region.
 * Text nodes are taken in document order and skipped inside renderer chrome such as copy buttons
 * and KaTeX hidden MathML. Range offsets and annotation offsets both use this canonical text.
 * @param {HTMLElement} root - rendered Markdown region.
 */
export function buildTextIndex(root) {
  const entries = []
  const byNode = new Map()
  if (!root) return { text: '', entries, byNode }
  const doc = root.ownerDocument
  if (typeof root.matches === 'function' && root.matches(SKIP_TEXT_SELECTOR)) return { text: '', entries, byNode }
  // Reject skipped subtrees while walking instead of running `closest()` for
  // every text node. Long documents with KaTeX/code buttons otherwise pay that
  // ancestor scan thousands of times per index build.
  const walker = doc.createTreeWalker(root, SHOW_ELEMENT_AND_TEXT, {
    acceptNode(node) {
      if (node.nodeType === 1) return node.matches(SKIP_TEXT_SELECTOR) ? FILTER_REJECT : FILTER_SKIP
      return node.nodeValue ? FILTER_ACCEPT : FILTER_SKIP
    },
  })
  let offset = 0
  const parts = []
  for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
    const value = node.nodeValue ?? ''
    const entry = { node, start: offset, end: offset + value.length, text: value }
    entries.push(entry)
    byNode.set(node, entry)
    parts.push(value)
    offset += countTextLength(value)
  }
  return { text: parts.join(''), entries, byNode }
}

function clampNumber(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function linearIntersectionBoundary(index, range, edge) {
  let first = null
  let last = null
  for (const entry of index.entries) {
    let intersects = false
    try { intersects = range.intersectsNode(entry.node) } catch { intersects = false }
    if (!intersects) continue
    if (first === null) first = entry
    last = entry
  }
  if (first === null || last === null) return null
  return edge === 'start' ? first.start : last.end
}

function boundaryOffset(index, range, edge) {
  const container = edge === 'start' ? range.startContainer : range.endContainer
  const offset = edge === 'start' ? range.startOffset : range.endOffset
  if (container.nodeType === 3) {
    const entry = index.byNode.get(container)
    if (entry !== undefined) {
      const local = clampNumber(offset, 0, entry.text.length)
      return entry.start + local
    }
  }
  // Element container: the old path tested every text entry with
  // intersectsNode() (thousands of calls for a triple-click/select-all range).
  // Entries are in document order and a text node cannot straddle an element
  // boundary, so comparePoint() makes the two edges binary-searchable.
  if (range.collapsed || index.entries.length === 0) return null
  const entries = index.entries
  const count = entries.length
  try {
    if (typeof range.comparePoint === 'function') {
      if (edge === 'start') {
        let low = 0
        let high = count
        while (low < high) {
          const middle = (low + high) >> 1
          if (range.comparePoint(entries[middle].node, 0) < 0) low = middle + 1
          else high = middle
        }
        if (low >= count || range.comparePoint(entries[low].node, 0) !== 0) return null
        return entries[low].start
      }
      let low = 0
      let high = count
      while (low < high) {
        const middle = (low + high) >> 1
        if (range.comparePoint(entries[middle].node, 0) <= 0) low = middle + 1
        else high = middle
      }
      const last = low - 1
      if (last < 0 || !range.intersectsNode(entries[last].node)) return null
      return entries[last].end
    }
  } catch { /* fall through to the original linear scan */ }
  return linearIntersectionBoundary(index, range, edge)
}

/**
 * Convert a browser selection Range into canonical offsets and trimmed quote/context.
 * @param {{text:string,entries:Array,byNode:Map}} index - result of buildTextIndex.
 * @param {Range} range - live browser selection.
 */
export function selectionToAnchor(index, range) {
  const rawStart = boundaryOffset(index, range, 'start')
  const rawEnd = boundaryOffset(index, range, 'end')
  if (rawStart === null || rawEnd === null) return null
  let start = clampNumber(Math.min(rawStart, rawEnd), 0, index.text.length)
  let end = clampNumber(Math.max(rawStart, rawEnd), 0, index.text.length)
  if (end <= start) return null
  const raw = index.text.slice(start, end)
  const leading = raw.length - raw.trimStart().length
  const trailing = raw.length - raw.trimEnd().length
  start += leading
  end -= trailing
  if (end <= start) return null
  const quote = index.text.slice(start, end)
  return {
    start, end, quote, docLength: index.text.length,
    prefix: index.text.slice(Math.max(0, start - 64), start),
    suffix: index.text.slice(end, Math.min(index.text.length, end + 64)),
  }
}

/** Create one DOM Range spanning canonical offsets across any number of text nodes. */
export function createRangeForOffsets(index, start, end) {
  if (!index || end <= start || index.entries.length === 0) return null
  const doc = index.entries[0].node.ownerDocument
  const entries = index.entries
  // Entries are contiguous and sorted: binary-search the first one that
  // reaches `start`, then the last one beginning before `end`. This keeps
  // annotations and search ranges O(log N) instead of O(N) per range.
  let low = 0
  let high = entries.length - 1
  let firstIndex = -1
  while (low <= high) {
    const middle = (low + high) >> 1
    if (entries[middle].end > start) { firstIndex = middle; high = middle - 1 }
    else low = middle + 1
  }
  if (firstIndex < 0 || entries[firstIndex].start >= end) return null
  low = firstIndex
  high = entries.length - 1
  let lastIndex = firstIndex
  while (low <= high) {
    const middle = (low + high) >> 1
    if (entries[middle].start < end) { lastIndex = middle; low = middle + 1 }
    else high = middle - 1
  }
  const first = entries[firstIndex]
  const last = entries[lastIndex]
  const range = doc.createRange()
  range.setStart(first.node, clampNumber(start - first.start, 0, first.text.length))
  range.setEnd(last.node, clampNumber(end - last.start, 0, last.text.length))
  if (range.collapsed) return null
  return range
}

/**
 * Re-locate a stored annotation in the current document text.
 * Exact offsets win. Otherwise occurrences are visited from the stored offset
 * outwards, nearest first. A full prefix+suffix match is optimal and ends the
 * search immediately; for documents with at most 6000 occurrences this yields
 * exactly the old left-to-right score/distance result (ties prefer leftmost).
 * With more than 6000 occurrences the inspected set is the nearest 6000 rather
 * than the leftmost 6000, keeping shifted annotations anchored near their source.
 * @returns {{start:number,end:number}|null}
 */
export function resolveAnnotation(index, annotation) {
  if (!index || typeof annotation?.quote !== 'string' || annotation.quote === '') return null
  const { quote, prefix = '', suffix = '' } = annotation
  const text = index.text
  if (quote.length > text.length) return null
  const expectedStart = Number.isFinite(annotation.start) ? Math.max(0, Math.trunc(annotation.start)) : -1
  if (expectedStart >= 0 && expectedStart + quote.length <= text.length
    && text.slice(expectedStart, expectedStart + quote.length) === quote) {
    return { start: expectedStart, end: expectedStart + quote.length }
  }
  const maxScore = prefix.length + suffix.length
  let left = expectedStart >= 0 ? text.lastIndexOf(quote, Math.min(expectedStart, text.length)) : -1
  let right = -1
  let rightKnown = false
  let best = null
  let bestScore = -1
  let bestDistance = Number.POSITIVE_INFINITY
  let inspected = 0
  while (inspected < 6000) {
    let at
    let takeLeft = false
    if (expectedStart < 0) {
      if (!rightKnown) { right = text.indexOf(quote, 0); rightKnown = true }
      if (right < 0) break
      at = right
    } else if (left < 0) {
      if (!rightKnown) { right = text.indexOf(quote, expectedStart); rightKnown = true }
      if (right < 0) break
      at = right
    } else {
      const leftDistance = expectedStart - left
      if (!rightKnown) {
        // Only probe the window in which a right occurrence could be closer
        // than the current left candidate.
        const windowLength = leftDistance - 1 + quote.length
        if (windowLength > 0 && expectedStart < text.length) {
          const offset = text.slice(expectedStart, Math.min(text.length, expectedStart + windowLength)).indexOf(quote)
          if (offset >= 0 && offset < leftDistance) {
            right = expectedStart + offset
            rightKnown = true
          }
        }
      }
      if (rightKnown && right >= 0 && right - expectedStart < leftDistance) {
        at = right
      } else {
        at = left
        takeLeft = true
      }
    }
    inspected += 1
    const end = at + quote.length
    let prefixMatch = 0
    while (prefixMatch < prefix.length && at - prefixMatch - 1 >= 0
      && text[at - prefixMatch - 1] === prefix[prefix.length - prefixMatch - 1]) prefixMatch += 1
    let suffixMatch = 0
    while (suffixMatch < suffix.length && end + suffixMatch < text.length
      && text[end + suffixMatch] === suffix[suffixMatch]) suffixMatch += 1
    const score = prefixMatch + suffixMatch
    const distance = expectedStart >= 0 ? Math.abs(at - expectedStart) : at
    if (score > bestScore || (score === bestScore && distance < bestDistance)) {
      best = { start: at, end }
      bestScore = score
      bestDistance = distance
    }
    // Nearest-first visit plus a maximum score means no later candidate can
    // beat this one; an equal-score candidate cannot be closer.
    if (score === maxScore) break
    if (takeLeft) left = left > 0 ? text.lastIndexOf(quote, left - 1) : -1
    else { right = text.indexOf(quote, at + 1); rightKnown = true }
  }
  return best
}

/** Merge browser client rects into one clean rectangle per visual line. */
export function mergeClientRects(input) {
  const valid = []
  for (const rect of Array.from(input ?? [])) {
    if (!rect || rect.width <= 0.2 || rect.height <= 0.2) continue
    valid.push({ left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom, width: rect.width, height: rect.height })
  }
  valid.sort((a, b) => a.top - b.top || a.left - b.left)
  const lines = []
  for (const rect of valid) {
    // Lines are appended in non-decreasing top order. Lower-bound the window
    // whose top can still match, then scan only that handful of candidates.
    const reach = Math.max(2, rect.height * 0.42)
    let low = 0
    let high = lines.length
    while (low < high) {
      const middle = (low + high) >> 1
      if (lines[middle].top < rect.top - reach) low = middle + 1
      else high = middle
    }
    let line
    for (let index = low; index < lines.length; index += 1) {
      const candidate = lines[index]
      if (Math.abs(candidate.top - rect.top) <= Math.max(2, Math.min(candidate.height, rect.height) * 0.42)) {
        line = candidate
        break
      }
    }
    if (line === undefined) {
      lines.push({ top: rect.top, bottom: rect.bottom, height: rect.height, items: [rect] })
    } else {
      line.items.push(rect)
      line.top = Math.min(line.top, rect.top)
      line.bottom = Math.max(line.bottom, rect.bottom)
      line.height = line.bottom - line.top
    }
  }
  const merged = []
  for (const line of lines) {
    line.items.sort((a, b) => a.left - b.left)
    let current = null
    const flush = () => {
      if (current === null) return
      merged.push({
        left: current.left, top: current.top, right: current.right, bottom: current.bottom,
        width: current.right - current.left, height: current.bottom - current.top,
      })
    }
    for (const item of line.items) {
      if (current === null) {
        current = { left: item.left, top: line.top, right: item.right, bottom: line.bottom }
      } else if (item.left <= current.right + 4) {
        current.right = Math.max(current.right, item.right)
      } else {
        flush()
        current = { left: item.left, top: line.top, right: item.right, bottom: line.bottom }
      }
    }
    flush()
  }
  // Lines were created in non-decreasing top order and each emits left to
  // right, so `merged` is already sorted by (top, left).
  return merged
}

/** Clear all native selection ranges when supported. */
export function clearDocumentSelection(doc = globalThis.document) {
  try { doc?.getSelection?.()?.removeAllRanges() } catch { /* Selection may be unavailable. */ }
}

/** Whether smooth scrolling should be replaced with an immediate jump. */
export function prefersReducedMotion() {
  try { return globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches === true } catch { return false }
}

/** Whether a decoded path is absolute in the workspace runtime (POSIX or Windows drive). */
export function isAbsoluteWorkspacePath(path) {
  return typeof path === 'string' && (/^\//.test(path) || /^[a-zA-Z]:[\\/]/.test(path))
}

function documentDirectory(path) {
  const cut = Math.max(path.lastIndexOf('/'), path.lastIndexOf('\\')) + 1
  return cut <= 0 ? '' : path.slice(0, cut)
}

/** Authenticated file route for an absolute native path, mirroring the builtin preview helper. */
export function fileMediaUrl(base, path) {
  if (typeof base !== 'string' || typeof path !== 'string') return undefined
  const baseAllowed = /^https?:/i.test(base) || base.startsWith('dsh-app://app/')
  if (!baseAllowed || !isAbsoluteWorkspacePath(path) || /^[/\\]{2}/.test(path) || /[\u0000-\u001f\u007f]/.test(path)) return undefined
  try { return new URL(`api/file?path=${encodeURIComponent(path)}`, base).href } catch { return undefined }
}

/** Resolve a Markdown image destination beside the previewed document and turn it into a file URL. */
export function markdownImageUrl(base, documentPath, destination) {
  if (typeof destination !== 'string' || destination === '') return undefined
  const suffix = destination.search(/[?#]/)
  let path
  try { path = decodeURIComponent(suffix === -1 ? destination : destination.slice(0, suffix)) } catch { return undefined }
  if (path === '') return undefined
  const windowsDrive = /^[a-z]:[/\\]/i.test(path)
  if (!windowsDrive && /^[a-z][a-z\d+.-]*:/i.test(path)) return undefined
  if (!isAbsoluteWorkspacePath(path)) {
    if (typeof documentPath !== 'string' || documentPath === '') return undefined
    path = documentDirectory(documentPath) + path
  }
  return fileMediaUrl(base, path)
}
