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

/** Rough reading statistics: CJK characters plus Latin word tokens, ignoring markup and formulas. */
export function countReadingStats(text) {
  if (typeof text !== 'string' || text.trim() === '') return { units: 0, minutes: 0, cjk: 0, words: 0 }
  const visible = text
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\\\([\s\S]*?\\\)/g, ' ')
    .replace(/\\\[[\s\S]*?\\\]/g, ' ')
    .replace(/\$(?!\s)[^$\n]+?\$/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`~|\-]/g, ' ')
  const cjk = (visible.match(/[\u3400-\u9FFF\uF900-\uFAFF]/g) ?? []).length
  const words = (visible.match(/[A-Za-z0-9]+(?:['’\-][A-Za-z0-9]+)*/g) ?? []).length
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

function boundaryOffset(index, range, edge) {
  const container = edge === 'start' ? range.startContainer : range.endContainer
  const offset = edge === 'start' ? range.startOffset : range.endOffset
  if (container.nodeType === 3) {
    const entry = index.byNode.get(container)
    if (entry !== undefined) {
      const local = clampNumber(offset, 0, entry.text.length)
      return edge === 'start' ? entry.start + local : entry.start + local
    }
  }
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
 * Exact offsets win; otherwise occurrence search scores surrounding context and distance.
 * @returns {{start:number,end:number}|null}
 */
export function resolveAnnotation(index, annotation) {
  if (!index || typeof annotation?.quote !== 'string' || annotation.quote === '') return null
  const { quote, prefix = '', suffix = '' } = annotation
  if (quote.length > index.text.length) return null
  const expectedStart = Number.isFinite(annotation.start) ? Math.max(0, Math.trunc(annotation.start)) : -1
  if (expectedStart >= 0 && expectedStart + quote.length <= index.text.length
    && index.text.slice(expectedStart, expectedStart + quote.length) === quote) {
    return { start: expectedStart, end: expectedStart + quote.length }
  }
  let from = 0
  let best = null
  let bestScore = -1
  let bestDistance = Number.POSITIVE_INFINITY
  let inspected = 0
  while (inspected < 6000) {
    const at = index.text.indexOf(quote, from)
    if (at < 0) break
    inspected += 1
    const end = at + quote.length
    let prefixMatch = 0
    while (prefixMatch < prefix.length && at - prefixMatch - 1 >= 0
      && index.text[at - prefixMatch - 1] === prefix[prefix.length - prefixMatch - 1]) prefixMatch += 1
    let suffixMatch = 0
    while (suffixMatch < suffix.length && end + suffixMatch < index.text.length
      && index.text[end + suffixMatch] === suffix[suffixMatch]) suffixMatch += 1
    const score = prefixMatch + suffixMatch
    const distance = expectedStart >= 0 ? Math.abs(at - expectedStart) : at
    if (score > bestScore || (score === bestScore && distance < bestDistance)) {
      best = { start: at, end }
      bestScore = score
      bestDistance = distance
    }
    from = at + 1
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
    const line = lines.find(candidate => Math.abs(candidate.top - rect.top) <= Math.max(2, Math.min(candidate.height, rect.height) * 0.42))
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
  return merged.sort((a, b) => a.top - b.top || a.left - b.left)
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
