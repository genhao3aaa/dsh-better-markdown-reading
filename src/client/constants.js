/** Shared constants for Better Markdown Reading. */

export const PACKAGE_NAME = 'dsh-better-markdown-reading'
export const READER_ID = 'dsh-better-markdown-reading/reader'
export const LOCALE_NS = 'betterMarkdownReading'
export const SETTINGS_KEY = 'dsh.bmr.settings.v1'
export const ANNOTATION_KEY_PREFIX = 'dsh.bmr.annotations.v1:'
export const STORAGE_VERSION = 1

/** Reading typography ranges. */
export const FONT_SIZE = Object.freeze({ min: 13, max: 30, step: 1, default: 17 })
export const LINE_HEIGHT = Object.freeze({ min: 1.4, max: 2.4, step: 0.05, default: 1.85 })
export const PARAGRAPH_GAP = Object.freeze({ min: 8, max: 32, step: 2, default: 18 })
export const CONTENT_WIDTH = Object.freeze({ min: 560, max: 1100, step: 20, default: 780 })

/** Annotation limits, kept small enough for local storage and calm prompts. */
export const MAX_ANNOTATIONS = 500
export const MAX_QUOTE_LENGTH = 4000
export const MAX_NOTE_LENGTH = 4000
export const MAX_SEARCH_MATCHES = 500

/** Caret-safe background fills for in-document find matches, per reading tone. */
export const SEARCH_FILLS = Object.freeze({
  light: Object.freeze({ match: '#FFE58F', current: '#FFB24D' }),
  dark: Object.freeze({ match: '#5C4A16', current: '#7A4E08' }),
})

/** Highlight colors offered by the selection palette and annotation editor. */
export const HIGHLIGHT_COLORS = ['yellow', 'green', 'blue', 'pink', 'purple']

/** Strong swatches used on buttons; actual highlight fills are toned per reading theme. */
export const SWATCH_COLORS = Object.freeze({
  yellow: '#F2C94C',
  green: '#5FCB8A',
  blue: '#63A9F5',
  pink: '#EE8EB8',
  purple: '#A58AE8',
})

/** Strong pin colors for notes with a written annotation. */
export const PIN_COLORS = Object.freeze({
  yellow: '#C88A05',
  green: '#238A4D',
  blue: '#2B6CD4',
  pink: '#C43E80',
  purple: '#6F50D2',
})

/** Highlight fills blended with the reading background. */
export const HIGHLIGHT_FILLS = Object.freeze({
  light: Object.freeze({
    yellow: '#FFE79A',
    green: '#B7EDC5',
    blue: '#B9DFFF',
    pink: '#F8C6DC',
    purple: '#D9C9FB',
  }),
  dark: Object.freeze({
    yellow: '#4B4119',
    green: '#1D492B',
    blue: '#1B3D61',
    pink: '#542643',
    purple: '#3B2B62',
  }),
})

/** Font presets. `stack` is a complete CSS font-family list. */
export const FONT_OPTIONS = Object.freeze([
  { id: 'system', labelKey: 'font.system', sampleKey: 'font.sampleSystem', stack: 'var(--dsw-font-family, "Segoe UI", "Microsoft YaHei", sans-serif)' },
  { id: 'sans', labelKey: 'font.sans', sampleKey: 'font.sampleSans', stack: '"Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", "Source Han Sans SC", "Segoe UI", system-ui, sans-serif' },
  { id: 'serif', labelKey: 'font.serif', sampleKey: 'font.sampleSerif', stack: '"Source Han Serif SC", "Noto Serif CJK SC", "Songti SC", "STSong", "SimSun", Georgia, "Times New Roman", serif' },
  { id: 'kai', labelKey: 'font.kai', sampleKey: 'font.sampleKai', stack: '"LXGW WenKai", "Kaiti SC", "STKaiti", "KaiTi", "FangSong", serif' },
  { id: 'fangsong', labelKey: 'font.fangsong', sampleKey: 'font.sampleFangsong', stack: '"FangSong", "STFangsong", "仿宋", "Noto Serif CJK SC", "SimSun", serif' },
  { id: 'mono', labelKey: 'font.mono', sampleKey: 'font.sampleMono', stack: '"JetBrains Mono", "Cascadia Code", "SFMono-Regular", Consolas, "Courier New", monospace' },
  { id: 'custom', labelKey: 'font.custom', sampleKey: 'font.sampleCustom', stack: '' },
])

/** Curated reading themes. Every preset was picked for long-form reading contrast. */
export const READING_THEMES = Object.freeze([
  {
    id: 'paper', labelKey: 'theme.paper', tone: 'light',
    bg: '#FBFAF6', fg: '#26231E', secondary: '#655E53', tertiary: '#766F64',
    border: '#E5DFD3', borderStrong: '#D5CEBF', accent: '#A4491F', accentSoft: '#F4E5DB', accentContrast: '#FFFFFF',
    link: '#95411A', codeBg: '#F2EEE5', codeBanner: '#EAE4D8', inlineCode: '#EFEADF',
    panelBg: '#FFFEFB', hoverBg: '#F0ECE3', selectionBg: '#E9DFD0',
  },
  {
    id: 'eye', labelKey: 'theme.eye', tone: 'light',
    bg: '#E9F1E4', fg: '#243127', secondary: '#56685A', tertiary: '#5E6E62',
    border: '#D2DFCC', borderStrong: '#BFD1B8', accent: '#2E6B4B', accentSoft: '#D7E8D9', accentContrast: '#FFFFFF',
    link: '#276345', codeBg: '#DDE9D7', codeBanner: '#D1E0CB', inlineCode: '#D8E6D2',
    panelBg: '#F5FAF2', hoverBg: '#DCE9D7', selectionBg: '#C7DDC9',
  },
  {
    id: 'warm', labelKey: 'theme.warm', tone: 'light',
    bg: '#F7EEE1', fg: '#352A1F', secondary: '#6F5F4E', tertiary: '#776858',
    border: '#E5D5BF', borderStrong: '#D6C2A8', accent: '#A35424', accentSoft: '#F0DDCA', accentContrast: '#FFFFFF',
    link: '#92491C', codeBg: '#EFE3D0', codeBanner: '#E6D7C0', inlineCode: '#EADCC7',
    panelBg: '#FDF7EC', hoverBg: '#EFE2CF', selectionBg: '#E7D4BA',
  },
  {
    id: 'mist', labelKey: 'theme.mist', tone: 'light',
    bg: '#F2F4F8', fg: '#242A33', secondary: '#586372', tertiary: '#626C7A',
    border: '#D9DFE8', borderStrong: '#C7D0DC', accent: '#315C9F', accentSoft: '#E1E9F5', accentContrast: '#FFFFFF',
    link: '#2B5698', codeBg: '#E9EDF3', codeBanner: '#DFE5ED', inlineCode: '#E5EAF1',
    panelBg: '#FAFBFD', hoverBg: '#E6EBF2', selectionBg: '#D3DDEB',
  },
  {
    id: 'night', labelKey: 'theme.night', tone: 'dark',
    bg: '#191C22', fg: '#E1E6ED', secondary: '#A7B0BE', tertiary: '#828D9D',
    border: '#2E3541', borderStrong: '#3B4452', accent: '#7FB4FF', accentSoft: '#22334B', accentContrast: '#0B1626',
    link: '#93C0FF', codeBg: '#111419', codeBanner: '#242B34', inlineCode: '#262D37',
    panelBg: '#20252D', hoverBg: '#2A313C', selectionBg: '#314766',
  },
])

/** Default reader settings. */
export const DEFAULT_SETTINGS = Object.freeze({
  version: STORAGE_VERSION,
  fontSize: FONT_SIZE.default,
  lineHeight: LINE_HEIGHT.default,
  paragraphGap: PARAGRAPH_GAP.default,
  contentWidth: CONTENT_WIDTH.default,
  fontFamily: 'system',
  customFont: '',
  theme: 'paper',
  customBg: '#F6F1E8',
})

/** Stacks used only for code, independently from the prose font choice. */
export const CODE_FONT_STACK = 'ui-monospace, "Cascadia Code", "SFMono-Regular", "JetBrains Mono", Consolas, "Liberation Mono", monospace'
