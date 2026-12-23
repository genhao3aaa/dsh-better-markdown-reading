#!/usr/bin/env node
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import { fileURLToPath, pathToFileURL } from 'node:url'
import {
  DEFAULT_SETTINGS, FONT_OPTIONS, HIGHLIGHT_COLORS, HIGHLIGHT_FILLS, MAX_NOTE_LENGTH, MAX_SEARCH_MATCHES,
  READING_THEMES, SEARCH_FILLS,
} from '../src/client/constants.js'
import {
  annotationsToMarkdown, buildCssVars, contrastRatio, ensureContrast, ensureContrastAll, fontStackFor, loadAnnotations,
  loadSettings, mixHex, normalizeCustomFont, normalizeHex, normalizeSettings, paletteFor, resolveAnnotationMigration,
  rgbToHex, saveAnnotations, saveSettings,
} from '../src/client/storage.js'
import {
  countReadingStats, findTextMatches, mergeClientRects, parseFrontmatterRows, resolveAnnotation, splitFrontmatter,
} from '../src/client/markdown-dom.js'
import {
  collectHeadingModels, extractHeadingContent, findHeadingPlainTextForRange, headingMathLabel,
  joinHeadingSegments, normalizeHeadingText, plainTextFromHeading,
} from '../src/client/heading-model.js'
import { findActiveHeading, offsetsFromRects, progressPercent, scrollProgress } from '../src/client/scroll-metrics.js'
import { en, zh } from '../src/client/i18n.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8')

// ── Package wiring ─────────────────────────────────────────────────────
const pkg = JSON.parse(read('package.json'))
assert.equal(pkg.name, 'dsh-better-markdown-reading')
assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml')
assert.equal(pkg.dsh.client.platform, 'web')
assert.ok(pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-ui-sidebar-documentpreview'))
assert.match(read('cordis.patch.yml'), /name: 'dsh-better-markdown-reading'/)
assert.deepEqual(Object.keys(zh).sort(), Object.keys(en).sort(), 'zh/en dictionaries must share keys')
assert.equal(pkg.exports['./icon'], './icon.svg')
assert.ok(pkg.files.includes('icon.svg') && pkg.files.includes('README.md') && pkg.files.includes('README.zh.md'))
for (const metaFile of ['locale/zh.json', 'locale/en.json']) {
  const meta = JSON.parse(read(metaFile)).meta
  assert.ok(meta.title.trim().length > 0, `${metaFile}: title`)
  assert.ok(meta.description.trim().length > 40, `${metaFile}: description explains the feature`)
  assert.equal(meta.detail, undefined, `${metaFile}: README fallback needs no detail document`)
  assert.match(meta.description, /Agent/i, `${metaFile}: description explains sending a question`)
}
assert.match(read('README.md'), /Ask the Agent/)
assert.match(read('README.zh.md'), /问 Agent/)
assert.ok(pkg.files.includes('lib') && pkg.files.includes('src') && pkg.files.includes('docs'))
assert.ok(pkg.files.includes('scripts/build.mjs') && pkg.files.includes('scripts/check.mjs'))
assert.ok(!pkg.files.includes('scripts'), 'do not pack the whole scripts directory')
assert.match(pkg.repository?.url ?? '', /^git\+https:\/\/github\.com\/[^/]+\/dsh-better-markdown-reading\.git$/)
assert.match(pkg.homepage ?? '', /^https:\/\/github\.com\/[^/]+\/dsh-better-markdown-reading#readme$/)
assert.match(pkg.bugs?.url ?? '', /^https:\/\/github\.com\/[^/]+\/dsh-better-markdown-reading\/issues$/)
assert.ok(Array.isArray(pkg.keywords) && pkg.keywords.includes('dsh-plugin'))
for (const shot of ['reading.png', 'annotations.png']) {
  assert.ok(fs.statSync(path.join(root, 'docs/screenshots', shot)).size > 10000, `${shot}: public screenshot exists`)
}
assert.match(read('README.md'), /docs\/screenshots\/reading\.png/)
assert.match(read('README.zh.md'), /docs\/screenshots\/annotations\.png/)
const icon = read('icon.svg').trim()
assert.match(icon, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" width="36" height="36" viewBox="0 0 36 36">/)
assert.equal((icon.match(/<svg/g) ?? []).length, 1)
assert.ok(!/<(script|style|text|image|foreignObject)\b|\son[a-z]+\s*=/i.test(icon), 'icon is self-contained flat SVG geometry')
assert.ok(Buffer.byteLength(icon) <= 256 * 1024, 'icon fits the Plugin Manager limit')

// ── Settings persistence and sanitising ────────────────────────────────
const memory = new Map()
const storage = { getItem: key => memory.get(key) ?? null, setItem: (key, value) => { memory.set(key, String(value)) } }
const clamped = normalizeSettings({ fontSize: 100, lineHeight: 0.01, paragraphGap: 1000, contentWidth: 1, theme: 'nope', fontFamily: 'nope', customBg: 'not-a-color' })
assert.equal(clamped.fontSize, 30)
assert.equal(clamped.lineHeight, 1.4)
assert.equal(clamped.paragraphGap, 32)
assert.equal(clamped.contentWidth, 560)
assert.equal(clamped.theme, DEFAULT_SETTINGS.theme)
assert.equal(clamped.fontFamily, DEFAULT_SETTINGS.fontFamily)
assert.equal(clamped.customBg, DEFAULT_SETTINGS.customBg)
assert.equal(normalizeHex('#abc'), '#AABBCC')
assert.equal(normalizeHex('red'), null)
assert.equal(mixHex('#000000', '#FFFFFF', 0.5), '#808080')
assert.ok(contrastRatio('#000000', '#FFFFFF') > 20.9)
assert.ok(contrastRatio(ensureContrast('#999999', '#FFFFFF'), '#FFFFFF') >= 4.5)
assert.ok(!normalizeCustomFont('Bad; background:red<script>').includes(';'))
assert.ok(!normalizeCustomFont('Bad; background:red<script>').includes('<'))
assert.match(normalizeCustomFont('LXGW WenKai, serif'), /"LXGW WenKai", serif/)
assert.equal(normalizeCustomFont('Sans-Serif, Noto Sans SC'), 'sans-serif, "Noto Sans SC"')
assert.equal(fontStackFor({ ...DEFAULT_SETTINGS, fontFamily: 'serif' }), FONT_OPTIONS.find(option => option.id === 'serif').stack)
saveSettings({ ...DEFAULT_SETTINGS, fontSize: 22, theme: 'night' }, storage)
assert.equal(loadSettings(storage).fontSize, 22)
assert.equal(loadSettings(storage).theme, 'night')
assert.equal(loadSettings({ getItem() { throw new Error('denied') } }).fontSize, DEFAULT_SETTINGS.fontSize)

// ── Palettes and contrast ──────────────────────────────────────────────
for (const theme of READING_THEMES) {
  const palette = paletteFor({ ...DEFAULT_SETTINGS, theme: theme.id })
  const settings = normalizeSettings({ ...DEFAULT_SETTINGS, theme: theme.id })
  const vars = buildCssVars(palette, settings)
  const fg = contrastRatio(palette.fg, palette.bg)
  const secondary = contrastRatio(palette.secondary, palette.bg)
  const tertiary = contrastRatio(palette.tertiary, palette.bg)
  const link = contrastRatio(palette.link, palette.bg)
  const accentButton = contrastRatio(palette.accentContrast, palette.accent)
  assert.ok(fg >= 7, `${theme.id}: body contrast ${fg.toFixed(2)}`)
  assert.ok(secondary >= 4.5, `${theme.id}: secondary contrast ${secondary.toFixed(2)}`)
  assert.ok(tertiary >= 4.5, `${theme.id}: tertiary contrast ${tertiary.toFixed(2)}`)
  assert.ok(link >= 4.5, `${theme.id}: link contrast ${link.toFixed(2)}`)
  assert.ok(accentButton >= 4.5, `${theme.id}: accent contrast ${accentButton.toFixed(2)}`)
  assert.ok(contrastRatio(vars['--bmr-accent-soft-ink'], vars['--bmr-accent-soft']) >= 4.5, `${theme.id}: selected text`)
  assert.ok(contrastRatio(vars['--bmr-accent-contrast'], vars['--bmr-accent']) >= 4.5, `${theme.id}: primary button text`)
  assert.ok(contrastRatio(vars['--bmr-danger'], palette.bg) >= 4.5, `${theme.id}: danger on canvas`)
  assert.ok(contrastRatio(vars['--bmr-danger'], palette.panelBg) >= 4.5, `${theme.id}: danger on panels`)
}
assert.ok(contrastRatio(ensureContrastAll('#FF9389', ['#7F5F00', '#86660C'], 4.5), '#7F5F00') >= 4.5)
const customBackgrounds = ['#FFF8E7', '#F0F4F0', '#E8D8C3', '#333333', '#101820', '#0B3D2E', '#5B2A86', '#777777', '#808080', '#7F5F00', '#0066FF', '#009900']
for (let r = 0; r <= 255; r += 51) {
  for (let g = 0; g <= 255; g += 51) {
    for (let b = 0; b <= 255; b += 51) customBackgrounds.push(rgbToHex(r, g, b))
  }
}
for (const bg of customBackgrounds) {
  const settings = normalizeSettings({ ...DEFAULT_SETTINGS, theme: 'custom', customBg: bg })
  const palette = paletteFor(settings)
  const vars = buildCssVars(palette, settings)
  assert.ok(contrastRatio(palette.fg, palette.bg) >= 4.5, `custom ${bg}: body`)
  assert.ok(contrastRatio(palette.secondary, palette.bg) >= 4.5, `custom ${bg}: secondary`)
  assert.ok(contrastRatio(palette.tertiary, palette.bg) >= 4.5, `custom ${bg}: tertiary`)
  assert.ok(contrastRatio(palette.link, palette.bg) >= 4.5, `custom ${bg}: link`)
  assert.ok(contrastRatio(vars['--bmr-accent-soft-ink'], vars['--bmr-accent-soft']) >= 4.5, `custom ${bg}: selected text`)
  assert.ok(contrastRatio(vars['--bmr-accent-contrast'], vars['--bmr-accent']) >= 4.5, `custom ${bg}: primary button text`)
  assert.ok(contrastRatio(vars['--bmr-danger'], palette.bg) >= 4.5, `custom ${bg}: danger on canvas`)
  assert.ok(contrastRatio(vars['--bmr-danger'], palette.panelBg) >= 4.5, `custom ${bg}: danger on panels`)
  assert.ok(contrastRatio(palette.fg, vars['--bmr-hover-bg']) >= 4.5, `custom ${bg}: body on hover`)
  assert.ok(contrastRatio(palette.secondary, vars['--bmr-hover-bg']) >= 4.5, `custom ${bg}: secondary on hover`)
  for (const color of HIGHLIGHT_COLORS) {
    assert.ok(contrastRatio(palette.fg, HIGHLIGHT_FILLS[palette.tone][color]) >= 4.5, `custom ${bg}: highlight ${color} keeps text readable`)
  }
  for (const fill of Object.values(SEARCH_FILLS[palette.tone])) {
    assert.ok(contrastRatio(palette.fg, fill) >= 4.5, `custom ${bg}: find fill keeps text readable`)
  }
  for (const color of HIGHLIGHT_COLORS) assert.ok(vars[`--bmr-hl-${color}`], `highlight token ${color}`)
}
for (const [tone, fg] of [['light', '#26231E'], ['dark', '#E1E6ED']]) {
  for (const color of HIGHLIGHT_COLORS) {
    assert.ok(contrastRatio(fg, HIGHLIGHT_FILLS[tone][color]) >= 4.5, `${tone} highlight ${color} keeps text readable`)
  }
  for (const [kind, fill] of Object.entries(SEARCH_FILLS[tone])) {
    assert.ok(contrastRatio(fg, fill) >= 4.5, `${tone} find ${kind} keeps text readable`)
  }
}

// ── Markdown parsing helpers ───────────────────────────────────────────
const split = splitFrontmatter('---\ntitle: "Redox"\ntags: [a, b]\n---\n# Heading\n\nBody')
assert.ok(split)
assert.equal(split.body.trim(), '# Heading\n\nBody')
assert.deepEqual(parseFrontmatterRows(split.source), [{ key: 'title', value: 'Redox' }, { key: 'tags', value: '[a, b]' }])
assert.equal(splitFrontmatter('# no metadata'), undefined)
const stats = countReadingStats('电子转移 electron transfer 2H+')
assert.equal(stats.units, 7)
assert.ok(stats.minutes >= 1)
assert.deepEqual(findTextMatches('Alpha beta ALPHA', 'alpha'), [{ start: 0, end: 5 }, { start: 11, end: 16 }])
assert.deepEqual(findTextMatches('a.b aXb a.b', 'a.b'), [{ start: 0, end: 3 }, { start: 8, end: 11 }])
assert.deepEqual(findTextMatches('电子转移，电子得失', '电子'), [{ start: 0, end: 2 }, { start: 5, end: 7 }])
assert.deepEqual(findTextMatches('aaaa', 'aa', 1), [{ start: 0, end: 2 }])
assert.deepEqual(findTextMatches('anything', '   '), [])
assert.equal(findTextMatches('x'.repeat(MAX_SEARCH_MATCHES + 4), 'x', MAX_SEARCH_MATCHES + 1).length, MAX_SEARCH_MATCHES + 1)

// ── Annotation anchoring and geometry merging ──────────────────────────
const index = { text: 'xx aatargetbb yy target zz' }
assert.deepEqual(resolveAnnotation(index, { start: 999, quote: 'target', prefix: 'aa', suffix: 'bb' }), { start: 5, end: 11 })
assert.deepEqual(resolveAnnotation(index, { start: 5, quote: 'target', prefix: '', suffix: '' }), { start: 5, end: 11 })
assert.equal(resolveAnnotation(index, { start: 0, quote: 'missing', prefix: '', suffix: '' }), null)
const merged = mergeClientRects([
  { left: 100, top: 20, right: 140, bottom: 42, width: 40, height: 22 },
  { left: 142, top: 20, right: 180, bottom: 42, width: 38, height: 22 },
  { left: 40, top: 50, right: 120, bottom: 72, width: 80, height: 22 },
])
assert.equal(merged.length, 2)
assert.equal(merged[0].width, 80)
assert.equal(merged[1].top, 50)

// ── Annotation persistence and export ──────────────────────────────────
const annotation = { id: 'a1', start: 0, end: 4, quote: 'abc', prefix: '', suffix: '', heading: 'H', color: 'green', note: 'note', createdAt: 1, updatedAt: 2 }
saveAnnotations('doc-a', [annotation], storage)
assert.equal(loadAnnotations('doc-a', storage).length, 1)
assert.equal(loadAnnotations('doc-a', storage)[0].color, 'green')
assert.deepEqual(loadAnnotations('missing', storage), [])
const translate = (key, params = {}) => zh[key].replace(/\{(\w+)\}/g, (_, name) => String(params[name] ?? ''))
const digest = annotationsToMarkdown([annotation], 'paper.md', translate)
assert.match(digest, /paper\.md/)
assert.match(digest, /> abc/)
assert.match(digest, /我的批注.*note/)

// ── Annotation migration never leaks notes across documents ─────────────
const resourceKey = 'dsh-resource://file/session/s1/paper.md'
const migrated = resolveAnnotationMigration({
  previousKey: resourceKey, previousResourceAddress: resourceKey,
  nextKey: 'D:\\papers\\paper.md', nextResourceAddress: resourceKey,
  currentList: [annotation], loadedList: [],
})
assert.equal(migrated.migrated, true)
assert.deepEqual(migrated.list, [annotation])
const switched = resolveAnnotationMigration({
  previousKey: 'D:\\papers\\a.md', previousResourceAddress: 'dsh-resource://file/session/s1/a.md',
  nextKey: 'D:\\papers\\b.md', nextResourceAddress: 'dsh-resource://file/session/s1/b.md',
  currentList: [annotation], loadedList: [],
})
assert.equal(switched.migrated, false)
assert.deepEqual(switched.list, [], 'switching to a clean document must not copy the previous notes')
const ownNotes = resolveAnnotationMigration({
  previousKey: resourceKey, previousResourceAddress: resourceKey,
  nextKey: 'D:\\papers\\paper.md', nextResourceAddress: resourceKey,
  currentList: [annotation], loadedList: [{ ...annotation, id: 'existing' }],
})
assert.equal(ownNotes.migrated, false)
assert.equal(ownNotes.list[0].id, 'existing')
const noAddress = resolveAnnotationMigration({
  previousKey: 'unknown-document', previousResourceAddress: undefined,
  nextKey: 'D:\\papers\\b.md', nextResourceAddress: undefined,
  currentList: [annotation], loadedList: [],
})
assert.equal(noAddress.migrated, false)
assert.deepEqual(noAddress.list, [])

// ── Structured heading content for typeset outline formulas ───────────
class TestTextNode {
  constructor(value) { this.nodeType = 3; this.nodeValue = value; this.parentNode = null }
  get parentElement() { return this.parentNode?.nodeType === 1 ? this.parentNode : null }
  get textContent() { return this.nodeValue }
  cloneNode() { return new TestTextNode(this.nodeValue) }
  get outerHTML() { return this.nodeValue.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') }
}
class TestElement {
  constructor(tagName, attributes = {}, children = []) {
    this.nodeType = 1
    this.tagName = tagName.toUpperCase()
    this.nodeName = this.tagName
    this.attributesMap = new Map(Object.entries(attributes))
    this.childNodes = []
    this.parentNode = null
    for (const child of children) this.appendChild(child)
  }
  get parentElement() { return this.parentNode?.nodeType === 1 ? this.parentNode : null }
  get classList() {
    const owner = this
    return { contains: name => owner.classNames().includes(name) }
  }
  classNames() { return String(this.attributesMap.get('class') ?? '').split(/\s+/).filter(Boolean) }
  getAttribute(name) { return this.attributesMap.has(name) ? this.attributesMap.get(name) : null }
  getAttributeNames() { return [...this.attributesMap.keys()] }
  removeAttribute(name) { this.attributesMap.delete(name) }
  appendChild(child) { child.parentNode = this; this.childNodes.push(child); return child }
  removeChild(child) {
    const index = this.childNodes.indexOf(child)
    if (index >= 0) { this.childNodes.splice(index, 1); child.parentNode = null }
    return child
  }
  get textContent() { return this.childNodes.map(child => child.textContent).join('') }
  contains(node) {
    for (let current = node; current; current = current.parentNode) if (current === this) return true
    return false
  }
  compareDocumentPosition(other) {
    if (other === this) return 0
    if (this.contains(other)) return 4 | 16
    if (other?.contains?.(this)) return 2 | 8
    const pathOf = node => {
      const trail = []
      for (let current = node; current; current = current.parentNode) trail.unshift(current)
      return trail
    }
    const a = pathOf(this)
    const b = pathOf(other)
    let index = 0
    while (index < a.length && index < b.length && a[index] === b[index]) index += 1
    if (index === 0 || index >= a.length || index >= b.length) return 1
    const siblings = a[index - 1].childNodes
    return siblings.indexOf(a[index]) < siblings.indexOf(b[index]) ? 4 : 2
  }
  querySelectorAll(selector) {
    const tags = String(selector).split(',').map(part => part.trim().toUpperCase()).filter(Boolean)
    const found = []
    const visit = node => {
      for (const child of node.childNodes ?? []) {
        if (child.nodeType === 1 && tags.includes(child.tagName)) found.push(child)
        visit(child)
      }
    }
    visit(this)
    return found
  }
  cloneNode(deep = false) {
    const clone = new TestElement(this.tagName, Object.fromEntries(this.attributesMap))
    if (deep) for (const child of this.childNodes) clone.appendChild(child.cloneNode(true))
    return clone
  }
  get outerHTML() {
    const tag = this.tagName.toLowerCase()
    const attrs = [...this.attributesMap]
      .map(([name, value]) => ` ${name}="${String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"`).join('')
    return `<${tag}${attrs}>${this.childNodes.map(child => child.outerHTML).join('')}</${tag}>`
  }
}
const textNode = value => new TestTextNode(value)
const element = (tag, attributes, ...children) => new TestElement(tag, attributes, children)
function katexFixture(tex, { display = false } = {}) {
  const root = element('span', { class: 'katex' },
    element('span', { class: 'katex-mathml' },
      element('math', {},
        element('semantics', {},
          element('mrow', {}, element('mi', {}, textNode('E')), element('mo', {}, textNode('=')), element('mi', {}, textNode('m'))),
          element('annotation', { encoding: 'application/x-tex' }, textNode(tex)))),
    ),
    element('span', { class: 'katex-html', 'aria-hidden': 'true', id: 'dup-id', onclick: 'alert(1)', href: 'javascript:alert(1)', tabindex: '0' },
      element('span', { class: 'mord' }, textNode('E'))),
  )
  return display ? element('span', { class: 'katex-display' }, root) : root
}

assert.equal(normalizeHeadingText('  Energy\n\t$E$  '), 'Energy $E$')
assert.equal(headingMathLabel(' E = mc^2 ', false), '$E = mc^2$')
assert.equal(headingMathLabel(' E = mc^2 ', true), '$$E = mc^2$$')
assert.equal(headingMathLabel('   ', false), '')
assert.equal(joinHeadingSegments([
  { type: 'text', value: 'Energy ' },
  { type: 'math', tex: ' E = mc^2 ', display: false },
  { type: 'text', value: ' 守恒' },
]), 'Energy $E = mc^2$ 守恒')

const inlineHeading = element('h2', {}, textNode('能量方程 '), katexFixture('E = mc^2'), textNode(' 守恒'))
const inline = extractHeadingContent(inlineHeading)
assert.equal(inline.text, '能量方程 $E = mc^2$ 守恒')
assert.deepEqual(inline.segments.map(segment => segment.type), ['text', 'math', 'text'])
const inlineMath = inline.segments[1]
assert.equal(inlineMath.tex, 'E = mc^2')
assert.equal(inlineMath.display, false)
assert.match(inlineMath.html, /class="katex"/)
assert.match(inlineMath.html, /katex-html/)
assert.match(inlineMath.html, /aria-hidden="true"/)
assert.doesNotMatch(inlineMath.html, /katex-mathml|<annotation|<math|<mrow|<mi/)
assert.doesNotMatch(inlineMath.html, /\sid=|\sonclick=|\shref=|\stabindex=|\son[a-z]+=/)
assert.equal((inline.text.match(/E = mc\^2/g) ?? []).length, 1, 'formula appears once in plain text')
assert.ok(!inline.text.includes('E=mE'), 'hidden MathML tokens do not leak into plain text')
assert.equal(plainTextFromHeading(inlineHeading), inline.text)
assert.equal(extractHeadingContent(inlineHeading, { includeHtml: false }).segments[1].html, '')

const formattedHeading = element('h3', {}, textNode('A '), element('strong', {}, textNode('bold')), textNode(' and '), element('code', {}, textNode('code')), textNode(' '), katexFixture('x^2'))
const formatted = extractHeadingContent(formattedHeading)
assert.equal(formatted.text, 'A bold and code $x^2$')
assert.deepEqual(formatted.segments.map(segment => segment.type), ['text', 'math'])
assert.equal(formatted.segments[0].value, 'A bold and code ')

const displayHeading = element('h1', {}, katexFixture('x^2 + y^2 = z^2', { display: true }))
const display = extractHeadingContent(displayHeading)
assert.equal(display.text, '$$x^2 + y^2 = z^2$$')
assert.equal(display.segments[0].display, true)
assert.equal(display.segments[0].tex, 'x^2 + y^2 = z^2')
assert.equal(extractHeadingContent(element('h2', {}, textNode('  A\n\tB  '), katexFixture(' x \n + y '), textNode('  C  '))).text, 'A B $x + y$ C')

const failedHeading = element('h2', {}, textNode('Broken '), element('span', { class: 'katex-error' }, textNode('\\frac{')))
const failed = extractHeadingContent(failedHeading)
assert.equal(failed.text, 'Broken \\frac{')
assert.deepEqual(failed.segments.map(segment => segment.type), ['text'])
assert.deepEqual(extractHeadingContent(element('h2', {}, textNode('  \n '))), { text: '', segments: [] })
assert.deepEqual(extractHeadingContent(null), { text: '', segments: [] })
const noAnnotation = extractHeadingContent(element('h2', {},
  element('span', { class: 'katex' },
    element('span', { class: 'katex-mathml' }, textNode('garbage')),
    element('span', { class: 'katex-html' }, textNode('x')))))
assert.equal(noAnnotation.text, 'x')
assert.deepEqual(noAnnotation.segments.map(segment => segment.type), ['text'])

const introNode = element('h2', {}, textNode('Intro'))
const emptyHeading = element('h3', {}, element('span', { class: 'katex-error' }, textNode('   ')))
const beforeParagraph = element('p', {}, textNode('before'))
const afterParagraph = element('p', {}, textNode('after'))
const rootNode = element('div', {}, beforeParagraph, introNode, emptyHeading, inlineHeading, displayHeading, afterParagraph)
const models = collectHeadingModels(rootNode)
assert.deepEqual(models.map(heading => heading.id), ['heading-0', 'heading-2', 'heading-3'])
assert.deepEqual(models.map(heading => heading.level), [2, 2, 1])
assert.equal(models[0].text, 'Intro')
assert.equal(models[1].el, inlineHeading)
assert.equal(models[1].text, '能量方程 $E = mc^2$ 守恒')
assert.ok(models[1].segments[1].html)
assert.equal(models[2].text, '$$x^2 + y^2 = z^2$$')
assert.equal(findHeadingPlainTextForRange(rootNode, { startContainer: beforeParagraph.childNodes[0] }), '')
assert.equal(findHeadingPlainTextForRange(rootNode, { startContainer: introNode.childNodes[0] }), 'Intro')
assert.equal(findHeadingPlainTextForRange(rootNode, { startContainer: emptyHeading.childNodes[0].childNodes[0] }), 'Intro')
assert.equal(findHeadingPlainTextForRange(rootNode, { startContainer: inlineHeading.childNodes[1].childNodes[1].childNodes[0].childNodes[0] }), '能量方程 $E = mc^2$ 守恒')
assert.equal(findHeadingPlainTextForRange(rootNode, { startContainer: afterParagraph.childNodes[0] }), '$$x^2 + y^2 = z^2$$')

// ── Outline wiring uses structured heading content ────────────────────
const uiSource = read('src/client/ui.jsx')
assert.match(uiSource, /<HeadingContent heading=\{heading\}/)
assert.match(uiSource, /aria-label=\{heading\.text\}/)
assert.doesNotMatch(uiSource, /bmr-outline-text">\{heading\.text\}/)
const readerSource = read('src/client/reader.jsx')
assert.match(readerSource, /collectHeadingModels\(root\)/)
assert.match(readerSource, /findHeadingPlainTextForRange\(markdown, range\)/)
assert.match(readerSource, /<HeadingContent heading=\{currentHeading\} srOnly \/>/)
const styleSource = read('src/client/styles.css')
assert.match(styleSource, /\.bmr-heading-math \{ display: inline-block;/)
assert.match(styleSource, /\.bmr-outline-text \{[^}]*-webkit-line-clamp: 2/)

// ── Scroll HUD cache and hot-path guards ───────────────────────────────
assert.equal(scrollProgress(0, 1000, 200), 0)
assert.equal(scrollProgress(800, 1000, 200), 1)
assert.equal(scrollProgress(400, 1000, 200), 0.5)
assert.equal(scrollProgress(100, 200, 200), 0)
assert.equal(scrollProgress(Number.NaN, 1000, 200), 0)
assert.equal(progressPercent(0.504), 50)
assert.equal(progressPercent(1.5), 100)
assert.equal(progressPercent(-0.2), 0)
assert.equal(progressPercent(Number.NaN), 0)
assert.equal(findActiveHeading([], 500), -1)
assert.equal(findActiveHeading([100, 300, 700], 0, 74), -1)
assert.equal(findActiveHeading([100, 300, 700], 30, 74), 0)
assert.equal(findActiveHeading([100, 300, 700], 220, 74), 0)
assert.equal(findActiveHeading([100, 300, 700], 230, 74), 1)
assert.equal(findActiveHeading([100, 300, 700], 700, 74), 2)
assert.equal(findActiveHeading([100, 300, 700], 7000, 74), 2)
assert.equal(findActiveHeading([0], 0, 74), 0)
assert.deepEqual(offsetsFromRects([{ top: 200 }, { top: 500 }], 50, 40), [190, 490])

assert.match(readerSource, /const getTextIndex = useCallback\(\(\) => \{/)
assert.equal((readerSource.match(/buildTextIndex\(/g) ?? []).length, 1, 'one cached text-index builder in reader hot paths')
assert.match(readerSource, /if \(!article \|\| !markdown \|\| annotationsRef\.current\.length === 0\)/)
assert.match(readerSource, /findActiveHeading\(offsets, scroller\.scrollTop, 74\)/)
assert.match(readerSource, /progressFillRef\.current\.style\.transform/)
assert.doesNotMatch(readerSource, /setProgress\(/, 'scroll progress no longer causes a React render')
assert.match(readerSource, /highlightKey.*\[annotations\]/)
assert.match(readerSource, /if \(selectionRef\.current !== null\) setSelection\(null\)/)
assert.doesNotMatch(styleSource, /(?:^|[;{])\s*(?:-webkit-)?backdrop-filter\s*:/m, 'sticky toolbar must stay opaque for smooth scrolling')
assert.match(styleSource, /\.bmr-progress-fill \{[^}]*transform: scaleX\(0\)/)
// ── Built bundles ──────────────────────────────────────────────────────
const host = read('lib/index.js')
assert.match(host, /better-markdown-reading/)
const client = read('lib/client.js')
new vm.Script(client, { filename: 'lib/client.js' })
assert.match(client, /window\.__ModuleLoader__\.load/)
assert.match(client, /id: "dsh-better-markdown-reading"/)
assert.match(client, /stylesheets/)
assert.match(client, /\.bmr-toolbar/)
assert.match(client, /\.bmr-selbar/)
assert.match(client, /MarkdownText/)
assert.match(client, /\.bmr-findbar/)
assert.match(client, /CSS\.highlights/)
assert.match(client, /data-bmr-highlight-style/)
assert.match(client, /findTextMatches/)
assert.match(client, /headingMathLabel/)
assert.match(client, /data-bmr-heading-math/)
assert.match(client, /bmr-heading-math/)
assert.doesNotMatch(client, /backdrop-filter\s*:\s*blur/, 'built stylesheet has no per-frame toolbar blur')
assert.match(client, /scrollProgress/)
assert.match(client, /findActiveHeading/)
assert.match(client, /progressFillRef/)
const imported = await import(`${pathToFileURL(path.join(root, 'lib/index.js')).href}?t=${Date.now()}`)
assert.equal(typeof imported.apply, 'function')
assert.equal(imported.name, 'better-markdown-reading')

console.log('✓ Better Markdown Reading checks passed')
