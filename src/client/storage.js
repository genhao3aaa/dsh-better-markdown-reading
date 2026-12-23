/** Settings, annotations and reading palette persistence helpers. */
import {
  ANNOTATION_KEY_PREFIX, CODE_FONT_STACK, CONTENT_WIDTH, DEFAULT_SETTINGS, FONT_OPTIONS, FONT_SIZE,
  HIGHLIGHT_COLORS, HIGHLIGHT_FILLS, LINE_HEIGHT, MAX_ANNOTATIONS, MAX_NOTE_LENGTH, MAX_QUOTE_LENGTH,
  PARAGRAPH_GAP, PIN_COLORS, READING_THEMES, SETTINGS_KEY, STORAGE_VERSION,
} from './constants.js'

const isObject = value => typeof value === 'object' && value !== null && !Array.isArray(value)
const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

/** Deep-clone the default reader settings. */
export function defaultSettings() {
  return { ...DEFAULT_SETTINGS }
}

/** Coerce persisted settings into safe slider ranges. */
export function normalizeSettings(value) {
  const raw = isObject(value) ? value : {}
  const numberOr = (candidate, fallback) => (typeof candidate === 'number' && Number.isFinite(candidate) ? candidate : fallback)
  const fontSize = clamp(Math.round(numberOr(raw.fontSize, FONT_SIZE.default)), FONT_SIZE.min, FONT_SIZE.max)
  const rawLineHeight = numberOr(raw.lineHeight, LINE_HEIGHT.default)
  const lineHeight = clamp(Math.round(rawLineHeight / LINE_HEIGHT.step) * LINE_HEIGHT.step, LINE_HEIGHT.min, LINE_HEIGHT.max)
  const paragraphGap = clamp(Math.round(numberOr(raw.paragraphGap, PARAGRAPH_GAP.default) / PARAGRAPH_GAP.step) * PARAGRAPH_GAP.step, PARAGRAPH_GAP.min, PARAGRAPH_GAP.max)
  const contentWidth = clamp(Math.round(numberOr(raw.contentWidth, CONTENT_WIDTH.default) / CONTENT_WIDTH.step) * CONTENT_WIDTH.step, CONTENT_WIDTH.min, CONTENT_WIDTH.max)
  const theme = raw.theme === 'custom' || READING_THEMES.some(item => item.id === raw.theme) ? raw.theme : DEFAULT_SETTINGS.theme
  const fontFamily = FONT_OPTIONS.some(item => item.id === raw.fontFamily) ? raw.fontFamily : DEFAULT_SETTINGS.fontFamily
  const customFont = typeof raw.customFont === 'string' ? raw.customFont.replace(/[\u0000-\u001f\u007f]/g, '').slice(0, 120) : ''
  const customBg = normalizeHex(raw.customBg) ?? DEFAULT_SETTINGS.customBg
  return {
    version: STORAGE_VERSION, fontSize, lineHeight: Math.round(lineHeight * 100) / 100,
    paragraphGap, contentWidth, fontFamily, customFont, theme, customBg,
  }
}

/** Read persisted settings; corrupted or unavailable storage falls back to defaults. */
export function loadSettings(storage = globalThis.localStorage) {
  try {
    const raw = storage?.getItem(SETTINGS_KEY)
    if (!raw) return defaultSettings()
    return normalizeSettings(JSON.parse(raw))
  } catch {
    return defaultSettings()
  }
}

/** Persist settings. Storage failures never break the live reader. */
export function saveSettings(settings, storage = globalThis.localStorage) {
  try {
    storage?.setItem(SETTINGS_KEY, JSON.stringify(normalizeSettings(settings)))
    return true
  } catch {
    return false
  }
}

const GENERIC_FONT_FAMILIES = new Set([
  'serif', 'sans-serif', 'monospace', 'cursive', 'fantasy', 'system-ui', 'ui-serif', 'ui-sans-serif',
  'ui-monospace', 'ui-rounded', 'emoji', 'math', 'fangsong', '-apple-system', 'blinkmacsystemfont',
])

/** Normalize a user-typed font list into a safe CSS font-family list. */
export function normalizeCustomFont(value) {
  if (typeof value !== 'string') return ''
  return value
    .slice(0, 240)
    .split(',')
    .map(part => part.replace(/["'\\`;{}<>\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .slice(0, 4)
    .map(name => (GENERIC_FONT_FAMILIES.has(name.toLowerCase()) ? name.toLowerCase() : `"${name}"`))
    .join(', ')
    .slice(0, 180)
}

/** Resolve the prose font stack for one settings snapshot. */
export function fontStackFor(settings) {
  if (settings.fontFamily === 'custom') {
    const custom = normalizeCustomFont(settings.customFont)
    if (custom) return `${custom}, "Microsoft YaHei", sans-serif`
  }
  return (FONT_OPTIONS.find(option => option.id === settings.fontFamily) ?? FONT_OPTIONS[0]).stack
}

/** Accept #RGB or #RRGGBB and return uppercase six-digit hex. */
export function normalizeHex(value) {
  if (typeof value !== 'string') return null
  let hex = value.trim()
  if (/^#[0-9a-f]{3}$/i.test(hex)) hex = `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}`
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return null
  return hex.toUpperCase()
}

/** @returns {{r:number,g:number,b:number}} RGB channels in 0..255. */
export function hexToRgb(hex) {
  const normalized = normalizeHex(hex) ?? '#000000'
  return {
    r: Number.parseInt(normalized.slice(1, 3), 16),
    g: Number.parseInt(normalized.slice(3, 5), 16),
    b: Number.parseInt(normalized.slice(5, 7), 16),
  }
}

/** Build six-digit uppercase hex from RGB channels. */
export function rgbToHex(r, g, b) {
  const channel = n => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0')
  return `#${channel(r)}${channel(g)}${channel(b)}`.toUpperCase()
}

/** Linearly blend two hex colors. `t = 0` returns a, `t = 1` returns b. */
export function mixHex(a, b, t) {
  const ca = hexToRgb(a)
  const cb = hexToRgb(b)
  const amount = clamp(t, 0, 1)
  return rgbToHex(ca.r + (cb.r - ca.r) * amount, ca.g + (cb.g - ca.g) * amount, ca.b + (cb.b - ca.b) * amount)
}

/** WCAG relative luminance for a hex color. */
export function relativeLuminance(hex) {
  const { r, g, b } = hexToRgb(hex)
  const linear = channel => {
    const c = channel / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b)
}

/** WCAG contrast ratio between two colors. */
export function contrastRatio(a, b) {
  const la = relativeLuminance(a)
  const lb = relativeLuminance(b)
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)
}

const DARK_INK = '#111318'
const LIGHT_INK = '#F7F8FA'

/** Pick the readable ink for a background. */
export function readableInk(bg) {
  // Compare the extreme inks: only black or white can guarantee AA on every
  // possible background, including midtones where both soft inks fall short.
  return contrastRatio(bg, '#000000') >= contrastRatio(bg, '#FFFFFF') ? DARK_INK : LIGHT_INK
}

/** Push a color toward black or white until it clears the requested contrast. */
export function ensureContrast(color, bg, minimum = 4.5) {
  let next = normalizeHex(color) ?? bg
  const target = readableInk(bg) === DARK_INK ? '#000000' : '#FFFFFF'
  for (let step = 0; step < 48 && contrastRatio(next, bg) < minimum; step += 1) {
    next = mixHex(next, target, 0.16)
  }
  if (contrastRatio(next, bg) < minimum && contrastRatio(target, bg) >= minimum) next = target
  return next
}

/** Push a color toward whichever extreme clears every surface it may sit on. */
export function ensureContrastAll(color, backgrounds, minimum = 4.5) {
  const surfaces = (backgrounds ?? []).filter(bg => normalizeHex(bg) !== null)
  if (surfaces.length === 0) return normalizeHex(color) ?? '#000000'
  const start = normalizeHex(color) ?? surfaces[0]
  const scoreOf = candidate => Math.min(...surfaces.map(bg => contrastRatio(candidate, bg)))
  let best = start
  let bestScore = scoreOf(start)
  for (const target of ['#000000', '#FFFFFF']) {
    let candidate = start
    for (let step = 0; step <= 48; step += 1) {
      const score = scoreOf(candidate)
      if (score > bestScore) { best = candidate; bestScore = score }
      if (score >= minimum) break
      if (step < 48) candidate = mixHex(candidate, target, 0.16)
    }
  }
  return best
}

const CUSTOM_LIGHT_ACCENTS = ['#25579B', '#0F6650', '#8A3F12', '#5B3AA8', '#9B2C4E']
const CUSTOM_DARK_ACCENTS = ['#8AB8FF', '#75D6B4', '#FFB98A', '#C4A8FF', '#FF9FBE']

function accentForCustom(bg, isDark) {
  const candidates = isDark ? CUSTOM_DARK_ACCENTS : CUSTOM_LIGHT_ACCENTS
  return candidates.find(candidate => contrastRatio(candidate, bg) >= 4.5)
    ?? ensureContrast(readableInk(bg), bg, 4.5)
}

function customPalette(bgInput) {
  const bg = normalizeHex(bgInput) ?? DEFAULT_SETTINGS.customBg
  const isDark = readableInk(bg) === LIGHT_INK
  const fg = ensureContrast(isDark ? LIGHT_INK : DARK_INK, bg, 7)
  const secondary = ensureContrast(mixHex(bg, fg, 0.7), bg, 4.5)
  const tertiary = ensureContrast(mixHex(bg, fg, 0.6), bg, 4.5)
  const accent = accentForCustom(bg, isDark)
  const accentSoft = mixHex(bg, accent, isDark ? 0.24 : 0.12)
  const away = isDark ? '#000000' : '#FFFFFF'
  const border = mixHex(bg, fg, isDark ? 0.18 : 0.15)
  const borderStrong = mixHex(bg, fg, isDark ? 0.3 : 0.25)
  return {
    id: 'custom', labelKey: 'theme.custom', tone: isDark ? 'dark' : 'light', bg, fg, secondary, tertiary,
    border, borderStrong, accent, accentContrast: ensureContrast(readableInk(accent), accent, 4.5),
    accentSoft, accentSoftInk: ensureContrast(accent, accentSoft, 4.5),
    link: ensureContrast(accent, bg, 4.5),
    codeBg: isDark ? mixHex(bg, '#000000', 0.28) : mixHex(bg, '#000000', 0.045),
    codeBanner: isDark ? mixHex(bg, '#FFFFFF', 0.07) : mixHex(bg, '#000000', 0.085),
    inlineCode: isDark ? mixHex(bg, '#FFFFFF', 0.08) : mixHex(bg, '#000000', 0.065),
    // Custom surfaces stay on the chosen background so their text guarantees
    // are the same as the reading canvas; hover nudges away from the ink.
    panelBg: bg,
    hoverBg: mixHex(bg, away, 0.08),
    selectionBg: isDark ? mixHex(bg, accent, 0.34) : mixHex(bg, accent, 0.22),
  }
}

/** Resolve all colors for the current reading theme. */
export function paletteFor(settings) {
  if (settings.theme === 'custom') return customPalette(settings.customBg)
  const preset = READING_THEMES.find(theme => theme.id === settings.theme) ?? READING_THEMES[0]
  return { ...preset }
}

/** CSS custom properties consumed by the reader and its portalled panels. */
export function buildCssVars(palette, settings) {
  const fills = HIGHLIGHT_FILLS[palette.tone] ?? HIGHLIGHT_FILLS.light
  const accentContrast = ensureContrast(palette.accentContrast ?? readableInk(palette.accent), palette.accent, 4.5)
  const accentSoftInk = palette.accentSoftInk ?? ensureContrast(palette.accent, palette.accentSoft, 4.5)
  const dangerBase = palette.danger ?? (palette.tone === 'dark' ? '#FF9389' : '#B42318')
  const danger = ensureContrastAll(dangerBase, [palette.bg, palette.panelBg], 4.5)
  const vars = {
    '--bmr-bg': palette.bg, '--bmr-fg': palette.fg, '--bmr-fg-secondary': palette.secondary,
    '--bmr-fg-tertiary': palette.tertiary, '--bmr-border': palette.border, '--bmr-border-strong': palette.borderStrong,
    '--bmr-accent': palette.accent, '--bmr-accent-contrast': accentContrast, '--bmr-accent-soft': palette.accentSoft,
    '--bmr-accent-soft-ink': accentSoftInk,
    '--bmr-link': palette.link ?? palette.accent, '--bmr-code-bg': palette.codeBg, '--bmr-code-banner': palette.codeBanner,
    '--bmr-inline-code': palette.inlineCode, '--bmr-panel-bg': palette.panelBg, '--bmr-hover-bg': palette.hoverBg,
    '--bmr-selection-bg': palette.selectionBg, '--bmr-font': fontStackFor(settings), '--bmr-code-font': CODE_FONT_STACK,
    '--bmr-font-size': `${settings.fontSize}px`, '--bmr-line-height': String(settings.lineHeight),
    '--bmr-para-gap': `${settings.paragraphGap}px`, '--bmr-content-width': `${settings.contentWidth}px`,
    '--bmr-danger': danger,
    '--bmr-panel-shadow': palette.tone === 'dark'
      ? '0 18px 48px rgba(0, 0, 0, .55), 0 2px 8px rgba(0, 0, 0, .38)'
      : '0 18px 46px rgba(43, 32, 16, .18), 0 2px 8px rgba(43, 32, 16, .09)',
  }
  for (const color of HIGHLIGHT_COLORS) {
    vars[`--bmr-hl-${color}`] = fills[color]
    vars[`--bmr-pin-${color}`] = PIN_COLORS[color]
  }
  return vars
}

/** Stable identity of a file for annotation buckets, preferring the absolute path across sessions. */
export function getDocKey(absolutePath, resourceAddress) {
  return absolutePath || resourceAddress || 'unknown-document'
}

/** Extract a human file name from a native path or a DSH resource address. */
export function fileNameOf(input) {
  if (typeof input !== 'string' || input.trim() === '') return ''
  let path = input.trim().split(/[?#]/)[0].replace(/\\/g, '/')
  const trailingSlash = path.endsWith('/')
  if (trailingSlash) path = path.replace(/\/+$/, '')
  let name = path.slice(path.lastIndexOf('/') + 1)
  try { name = decodeURIComponent(name) } catch { /* Keep the raw segment. */ }
  return name
}

/** Create a collision-resistant annotation id. */
export function createAnnotationId() {
  const uuid = globalThis.crypto?.randomUUID?.()
  if (typeof uuid === 'string') return `bmr-${uuid}`
  return `bmr-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

/**
 * Choose the annotation bucket after the reader's document identity settles.
 * An absolute Host path arriving for the same resource may adopt its earlier
 * resource-address bucket, but switching to another file must never copy notes
 * into a document that has none of its own.
 * @param {object} input
 * @param {string} input.previousKey - bucket key rendered before this transition.
 * @param {string | undefined} input.previousResourceAddress - previous resource identity.
 * @param {string} input.nextKey - bucket key for the newly resolved document.
 * @param {string | undefined} input.nextResourceAddress - current resource identity.
 * @param {Array} input.currentList - annotations currently loaded for `previousKey`.
 * @param {Array} input.loadedList - annotations already stored under `nextKey`.
 * @returns {{ list: Array, migrated: boolean }}
 */
export function resolveAnnotationMigration({
  previousKey, previousResourceAddress, nextKey, nextResourceAddress, currentList, loadedList,
}) {
  if (previousKey === nextKey) return { list: loadedList, migrated: false }
  const sameResource = typeof nextResourceAddress === 'string' && nextResourceAddress !== ''
    && nextResourceAddress === previousResourceAddress
  if (sameResource && loadedList.length === 0 && currentList.length > 0) {
    return { list: currentList, migrated: true }
  }
  return { list: loadedList, migrated: false }
}

/** Validate and bound one persisted annotation. */
export function sanitizeAnnotation(raw) {
  if (!isObject(raw)) return null
  const quote = typeof raw.quote === 'string' ? raw.quote.slice(0, MAX_QUOTE_LENGTH) : ''
  if (quote.trim() === '') return null
  const start = Number.isFinite(raw.start) ? Math.max(0, Math.trunc(raw.start)) : 0
  const fallbackEnd = start + quote.length
  const end = Number.isFinite(raw.end) ? Math.max(start, Math.trunc(raw.end)) : fallbackEnd
  const color = HIGHLIGHT_COLORS.includes(raw.color) ? raw.color : 'yellow'
  const note = typeof raw.note === 'string' ? raw.note.slice(0, MAX_NOTE_LENGTH) : ''
  const createdAt = Number.isFinite(raw.createdAt) ? raw.createdAt : Date.now()
  const updatedAt = Number.isFinite(raw.updatedAt) ? raw.updatedAt : createdAt
  return {
    id: typeof raw.id === 'string' && raw.id.trim() !== '' ? raw.id.slice(0, 100) : createAnnotationId(),
    start, end, docLength: Number.isFinite(raw.docLength) ? Math.max(0, Math.trunc(raw.docLength)) : undefined,
    quote, prefix: typeof raw.prefix === 'string' ? raw.prefix.slice(-64) : '',
    suffix: typeof raw.suffix === 'string' ? raw.suffix.slice(0, 64) : '',
    heading: typeof raw.heading === 'string' ? raw.heading.slice(0, 240) : '',
    color, note, createdAt, updatedAt,
  }
}

/** Read annotations for one document. */
export function loadAnnotations(docKey, storage = globalThis.localStorage) {
  try {
    const raw = storage?.getItem(`${ANNOTATION_KEY_PREFIX}${docKey}`)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    const source = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.annotations) ? parsed.annotations : []
    const seen = new Set()
    const annotations = []
    for (const item of source) {
      const clean = sanitizeAnnotation(item)
      if (clean === null || seen.has(clean.id)) continue
      seen.add(clean.id)
      annotations.push(clean)
      if (annotations.length >= MAX_ANNOTATIONS) break
    }
    return annotations
  } catch {
    return []
  }
}

/** Persist annotations for one document. */
export function saveAnnotations(docKey, annotations, storage = globalThis.localStorage) {
  try {
    storage?.setItem(`${ANNOTATION_KEY_PREFIX}${docKey}`, JSON.stringify({
      version: STORAGE_VERSION, updatedAt: Date.now(), annotations,
    }))
    return true
  } catch {
    return false
  }
}

/** Render a readable Markdown digest of the document annotations. */
export function annotationsToMarkdown(annotations, fileName, t) {
  const sorted = [...annotations].sort((a, b) => a.start - b.start || a.createdAt - b.createdAt)
  const lines = [`# ${t('export.title', { file: fileName || t('doc.untitled') })}`, '']
  sorted.forEach((annotation, index) => {
    if (index > 0) lines.push('---', '')
    if (annotation.heading) lines.push(`**${annotation.heading}**`, '')
    const quoteLines = annotation.quote.replace(/\r\n?/g, '\n').split('\n').map(line => `> ${line}`)
    lines.push(...quoteLines, '')
    if (annotation.note.trim() !== '') {
      const note = annotation.note.trim().replace(/\n/g, '\n  ')
      lines.push(`**${t('export.noteLabel')}** ${note}`, '')
    } else {
      lines.push(`*${t('export.noNote')}*`, '')
    }
  })
  return `${lines.join('\n').trimEnd()}\n`
}
