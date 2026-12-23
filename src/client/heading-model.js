/**
 * Structured heading content for the outline, the current-section label and
 * Ask/annotation heading text.
 *
 * The host renders headings with the same MarkdownText pipeline as the body,
 * so a heading's `textContent` concatenates hidden KaTeX MathML, the raw TeX
 * annotation and the visual glyphs. Walk the rendered heading once instead:
 * flatten ordinary inline markup to text and keep each `.katex` subtree as a
 * formula segment. Its TeX source (from KaTeX's own annotation) becomes the
 * plain-text label for tooltips, aria labels and Ask headings; a sanitised
 * clone of the already-rendered KaTeX output lets the outline display the
 * typeset formula without adding KaTeX as a runtime dependency.
 */

const HEADING_SELECTOR = 'h1, h2, h3, h4, h5, h6'
const TEX_ANNOTATION_ENCODING = 'application/x-tex'
const MATH_DISPLAY_CLASS = 'katex-display'
const MATH_ROOT_CLASS = 'katex'
const MATH_HTML_CLASS = 'katex-html'
const MATH_ML_CLASS = 'katex-mathml'
const MATH_ERROR_CLASS = 'katex-error'
const STRIPPED_MATH_ATTRIBUTES = new Set(['id', 'href', 'xlink:href', 'tabindex'])

/** Collapse layout whitespace in the same way the previous textContent pipeline did. */
export function normalizeHeadingText(value) {
  return String(value ?? '').replace(/\s+/g, ' ').trim()
}

/** Plain-text representation of one formula: `$…$` inline, `$$…$$` display. */
export function headingMathLabel(tex, display = false) {
  const source = normalizeHeadingText(tex)
  if (source === '') return ''
  const delimiter = display === true ? '$$' : '$'
  return `${delimiter}${source}${delimiter}`
}

/** Join structured segments into the canonical plain heading text. */
export function joinHeadingSegments(segments) {
  let raw = ''
  for (const segment of segments ?? []) {
    if (!segment || typeof segment !== 'object') continue
    if (segment.type === 'math') raw += headingMathLabel(segment.tex, segment.display === true)
    else raw += String(segment.value ?? '')
  }
  return normalizeHeadingText(raw)
}

function childNodesOf(node) {
  return Array.from(node?.childNodes ?? [])
}

function tagNameOf(element) {
  return String(element?.tagName ?? element?.nodeName ?? '').toUpperCase()
}

function attributeOf(element, name) {
  return typeof element?.getAttribute === 'function' ? element.getAttribute(name) : null
}

function hasClass(element, name) {
  if (!element || element.nodeType !== 1) return false
  const list = element.classList
  if (list && typeof list.contains === 'function') return list.contains(name)
  return String(attributeOf(element, 'class') ?? '').split(/\s+/).includes(name)
}

function findTexAnnotation(node) {
  for (const child of childNodesOf(node)) {
    if (child.nodeType !== 1) continue
    if (tagNameOf(child) === 'ANNOTATION' && attributeOf(child, 'encoding') === TEX_ANNOTATION_ENCODING) return child
    const nested = findTexAnnotation(child)
    if (nested !== null) return nested
  }
  return null
}

function isDisplayMath(element) {
  for (let node = element; node; node = node.parentElement ?? node.parentNode ?? null) {
    if (hasClass(node, MATH_DISPLAY_CLASS)) return true
  }
  return false
}

function findVisualMathText(node) {
  for (const child of childNodesOf(node)) {
    if (child.nodeType !== 1) continue
    if (hasClass(child, MATH_HTML_CLASS)) return child.textContent ?? ''
    if (hasClass(child, MATH_ML_CLASS)) continue
    const nested = findVisualMathText(child)
    if (nested !== '') return nested
  }
  return ''
}

function removeHiddenMathMl(node) {
  for (const child of childNodesOf(node)) {
    if (child.nodeType !== 1) continue
    if (hasClass(child, MATH_ML_CLASS)) {
      child.parentNode?.removeChild(child)
      continue
    }
    removeHiddenMathMl(child)
  }
}

/** Drop identifiers, link destinations and event handlers from the already-rendered KaTeX markup. */
function scrubMathAttributes(node) {
  for (const child of childNodesOf(node)) {
    if (child.nodeType !== 1) continue
    if (typeof child.getAttributeNames === 'function') {
      for (const name of child.getAttributeNames()) {
        if (STRIPPED_MATH_ATTRIBUTES.has(name) || /^on/i.test(name)) child.removeAttribute?.(name)
      }
    }
    scrubMathAttributes(child)
  }
}

function serializeHeadingMath(element) {
  try {
    if (typeof element.cloneNode !== 'function') return ''
    const clone = element.cloneNode(true)
    removeHiddenMathMl(clone)
    scrubMathAttributes(clone)
    return typeof clone.outerHTML === 'string' ? clone.outerHTML : ''
  } catch {
    return ''
  }
}

function createCollector(includeHtml) {
  const segments = []
  const pushText = value => {
    const text = String(value ?? '')
    if (text === '') return
    const last = segments[segments.length - 1]
    if (last?.type === 'text') last.value += text
    else segments.push({ type: 'text', value: text })
  }
  const pushMath = (element, display) => {
    const annotation = findTexAnnotation(element)
    const tex = normalizeHeadingText(annotation?.textContent ?? '')
    if (tex === '') return false
    const segment = { type: 'math', tex, display: display === true, html: '' }
    if (includeHtml) segment.html = serializeHeadingMath(element)
    segments.push(segment)
    return true
  }
  const visit = node => {
    if (!node) return
    if (node.nodeType === 3) { pushText(node.nodeValue); return }
    if (node.nodeType !== 1) return
    if (hasClass(node, MATH_ROOT_CLASS)) {
      if (pushMath(node, isDisplayMath(node))) return
      pushText(findVisualMathText(node))
      return
    }
    if (hasClass(node, MATH_ERROR_CLASS)) { pushText(node.textContent); return }
    for (const child of childNodesOf(node)) visit(child)
  }
  return { segments, visit }
}

/**
 * Extract a heading's structured content from its rendered DOM.
 * @param {Element} element - rendered h1–h6.
 * @param {{ includeHtml?: boolean }} [options] - omit rendered KaTeX clones for plain-text-only callers.
 * @returns {{ text: string, segments: Array<{type:'text', value:string}|{type:'math', tex:string, display:boolean, html?:string}> }}
 */
export function extractHeadingContent(element, options = {}) {
  if (!element) return { text: '', segments: [] }
  const collector = createCollector(options.includeHtml !== false)
  for (const child of childNodesOf(element)) collector.visit(child)
  const text = joinHeadingSegments(collector.segments)
  return text === '' ? { text: '', segments: [] } : { text, segments: collector.segments }
}

/** Canonical plain heading text (formulas as TeX) without cloning any DOM. */
export function plainTextFromHeading(element) {
  return extractHeadingContent(element, { includeHtml: false }).text
}

/**
 * Build outline entries from all rendered headings, preserving document order,
 * original heading indices for ids, and excluding headings with no readable text.
 */
export function collectHeadingModels(root) {
  if (!root || typeof root.querySelectorAll !== 'function') return []
  return [...root.querySelectorAll(HEADING_SELECTOR)].map((element, index) => {
    const { text, segments } = extractHeadingContent(element)
    return {
      id: `heading-${index}`,
      level: Number(String(element.tagName ?? '').slice(1)),
      text,
      segments,
      el: element,
    }
  }).filter(heading => heading.text !== '')
}

/**
 * Find the nearest plain heading at or before a selection Range. Reads the
 * structured headings so a selected formula yields its TeX label instead of
 * duplicated KaTeX glyphs.
 */
export function findHeadingPlainTextForRange(root, range) {
  if (!root || !range || typeof root.querySelectorAll !== 'function') return ''
  let heading = ''
  for (const element of root.querySelectorAll(HEADING_SELECTOR)) {
    const text = plainTextFromHeading(element)
    if (text === '') continue
    if (element.contains(range.startContainer)) { heading = text; break }
    const relation = element.compareDocumentPosition(range.startContainer)
    if ((relation & 4) !== 0) heading = text
    else if ((relation & 2) !== 0) break
  }
  return heading
}
