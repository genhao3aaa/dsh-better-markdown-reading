/* Better Markdown Reading — generated browser bundle. Edit src/client and run npm run build. */
window.__ModuleLoader__.load({
  id: "dsh-better-markdown-reading",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.jsx
var index_exports = {};
__export(index_exports, {
  BetterMarkdownReader: () => BetterMarkdownReader,
  apply: () => apply,
  inject: () => inject,
  name: () => name
});
module.exports = __toCommonJS(index_exports);

// src/client/constants.js
var READER_ID = "dsh-better-markdown-reading/reader";
var LOCALE_NS = "betterMarkdownReading";
var SETTINGS_KEY = "dsh.bmr.settings.v1";
var ANNOTATION_KEY_PREFIX = "dsh.bmr.annotations.v1:";
var STORAGE_VERSION = 1;
var FONT_SIZE = Object.freeze({ min: 13, max: 30, step: 1, default: 17 });
var LINE_HEIGHT = Object.freeze({ min: 1.4, max: 2.4, step: 0.05, default: 1.85 });
var PARAGRAPH_GAP = Object.freeze({ min: 8, max: 32, step: 2, default: 18 });
var CONTENT_WIDTH = Object.freeze({ min: 560, max: 1100, step: 20, default: 780 });
var MAX_ANNOTATIONS = 500;
var MAX_QUOTE_LENGTH = 4e3;
var MAX_NOTE_LENGTH = 4e3;
var MAX_SEARCH_MATCHES = 500;
var SEARCH_FILLS = Object.freeze({
  light: Object.freeze({ match: "#FFE58F", current: "#FFB24D" }),
  dark: Object.freeze({ match: "#5C4A16", current: "#7A4E08" })
});
var HIGHLIGHT_COLORS = ["yellow", "green", "blue", "pink", "purple"];
var SWATCH_COLORS = Object.freeze({
  yellow: "#F2C94C",
  green: "#5FCB8A",
  blue: "#63A9F5",
  pink: "#EE8EB8",
  purple: "#A58AE8"
});
var PIN_COLORS = Object.freeze({
  yellow: "#C88A05",
  green: "#238A4D",
  blue: "#2B6CD4",
  pink: "#C43E80",
  purple: "#6F50D2"
});
var HIGHLIGHT_FILLS = Object.freeze({
  light: Object.freeze({
    yellow: "#FFE79A",
    green: "#B7EDC5",
    blue: "#B9DFFF",
    pink: "#F8C6DC",
    purple: "#D9C9FB"
  }),
  dark: Object.freeze({
    yellow: "#4B4119",
    green: "#1D492B",
    blue: "#1B3D61",
    pink: "#542643",
    purple: "#3B2B62"
  })
});
var FONT_OPTIONS = Object.freeze([
  { id: "system", labelKey: "font.system", sampleKey: "font.sampleSystem", stack: 'var(--dsw-font-family, "Segoe UI", "Microsoft YaHei", sans-serif)' },
  { id: "sans", labelKey: "font.sans", sampleKey: "font.sampleSans", stack: '"Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", "Source Han Sans SC", "Segoe UI", system-ui, sans-serif' },
  { id: "serif", labelKey: "font.serif", sampleKey: "font.sampleSerif", stack: '"Source Han Serif SC", "Noto Serif CJK SC", "Songti SC", "STSong", "SimSun", Georgia, "Times New Roman", serif' },
  { id: "kai", labelKey: "font.kai", sampleKey: "font.sampleKai", stack: '"LXGW WenKai", "Kaiti SC", "STKaiti", "KaiTi", "FangSong", serif' },
  { id: "fangsong", labelKey: "font.fangsong", sampleKey: "font.sampleFangsong", stack: '"FangSong", "STFangsong", "\u4EFF\u5B8B", "Noto Serif CJK SC", "SimSun", serif' },
  { id: "mono", labelKey: "font.mono", sampleKey: "font.sampleMono", stack: '"JetBrains Mono", "Cascadia Code", "SFMono-Regular", Consolas, "Courier New", monospace' },
  { id: "custom", labelKey: "font.custom", sampleKey: "font.sampleCustom", stack: "" }
]);
var READING_THEMES = Object.freeze([
  {
    id: "paper",
    labelKey: "theme.paper",
    tone: "light",
    bg: "#FBFAF6",
    fg: "#26231E",
    secondary: "#655E53",
    tertiary: "#766F64",
    border: "#E5DFD3",
    borderStrong: "#D5CEBF",
    accent: "#A4491F",
    accentSoft: "#F4E5DB",
    accentContrast: "#FFFFFF",
    link: "#95411A",
    codeBg: "#F2EEE5",
    codeBanner: "#EAE4D8",
    inlineCode: "#EFEADF",
    panelBg: "#FFFEFB",
    hoverBg: "#F0ECE3",
    selectionBg: "#E9DFD0"
  },
  {
    id: "eye",
    labelKey: "theme.eye",
    tone: "light",
    bg: "#E9F1E4",
    fg: "#243127",
    secondary: "#56685A",
    tertiary: "#5E6E62",
    border: "#D2DFCC",
    borderStrong: "#BFD1B8",
    accent: "#2E6B4B",
    accentSoft: "#D7E8D9",
    accentContrast: "#FFFFFF",
    link: "#276345",
    codeBg: "#DDE9D7",
    codeBanner: "#D1E0CB",
    inlineCode: "#D8E6D2",
    panelBg: "#F5FAF2",
    hoverBg: "#DCE9D7",
    selectionBg: "#C7DDC9"
  },
  {
    id: "warm",
    labelKey: "theme.warm",
    tone: "light",
    bg: "#F7EEE1",
    fg: "#352A1F",
    secondary: "#6F5F4E",
    tertiary: "#776858",
    border: "#E5D5BF",
    borderStrong: "#D6C2A8",
    accent: "#A35424",
    accentSoft: "#F0DDCA",
    accentContrast: "#FFFFFF",
    link: "#92491C",
    codeBg: "#EFE3D0",
    codeBanner: "#E6D7C0",
    inlineCode: "#EADCC7",
    panelBg: "#FDF7EC",
    hoverBg: "#EFE2CF",
    selectionBg: "#E7D4BA"
  },
  {
    id: "mist",
    labelKey: "theme.mist",
    tone: "light",
    bg: "#F2F4F8",
    fg: "#242A33",
    secondary: "#586372",
    tertiary: "#626C7A",
    border: "#D9DFE8",
    borderStrong: "#C7D0DC",
    accent: "#315C9F",
    accentSoft: "#E1E9F5",
    accentContrast: "#FFFFFF",
    link: "#2B5698",
    codeBg: "#E9EDF3",
    codeBanner: "#DFE5ED",
    inlineCode: "#E5EAF1",
    panelBg: "#FAFBFD",
    hoverBg: "#E6EBF2",
    selectionBg: "#D3DDEB"
  },
  {
    id: "night",
    labelKey: "theme.night",
    tone: "dark",
    bg: "#191C22",
    fg: "#E1E6ED",
    secondary: "#A7B0BE",
    tertiary: "#828D9D",
    border: "#2E3541",
    borderStrong: "#3B4452",
    accent: "#7FB4FF",
    accentSoft: "#22334B",
    accentContrast: "#0B1626",
    link: "#93C0FF",
    codeBg: "#111419",
    codeBanner: "#242B34",
    inlineCode: "#262D37",
    panelBg: "#20252D",
    hoverBg: "#2A313C",
    selectionBg: "#314766"
  }
]);
var DEFAULT_SETTINGS = Object.freeze({
  version: STORAGE_VERSION,
  fontSize: FONT_SIZE.default,
  lineHeight: LINE_HEIGHT.default,
  paragraphGap: PARAGRAPH_GAP.default,
  contentWidth: CONTENT_WIDTH.default,
  fontFamily: "system",
  customFont: "",
  theme: "paper",
  customBg: "#F6F1E8"
});
var CODE_FONT_STACK = 'ui-monospace, "Cascadia Code", "SFMono-Regular", "JetBrains Mono", Consolas, "Liberation Mono", monospace';

// src/client/i18n.js
var zh = {
  "viewer.label": "\u7CBE\u8BFB",
  "close": "\u5173\u95ED",
  "cancel": "\u53D6\u6D88",
  "done": "\u5B8C\u6210",
  "undo": "\u64A4\u9500",
  "toolbar.label": "Markdown \u9605\u8BFB\u5DE5\u5177\u680F",
  "reader.ready": "\u5F00\u59CB\u9605\u8BFB",
  "outline.label": "\u76EE\u5F55",
  "outline.open": "\u6253\u5F00\u76EE\u5F55",
  "outline.empty": "\u672C\u6587\u6CA1\u6709\u53EF\u8DF3\u8F6C\u7684\u6807\u9898",
  "outline.aria": "\u6587\u7AE0\u76EE\u5F55",
  "outline.current": "\u5F53\u524D\u7AE0\u8282",
  "search.label": "\u67E5\u627E",
  "search.open": "\u5728\u6587\u6863\u4E2D\u67E5\u627E",
  "search.openHint": "\u5728\u6587\u6863\u4E2D\u67E5\u627E\uFF08Ctrl+F\uFF09",
  "search.placeholder": "\u8F93\u5165\u5173\u952E\u8BCD\u67E5\u627E\u5168\u6587\u2026",
  "search.prev": "\u4E0A\u4E00\u5904\u5339\u914D",
  "search.next": "\u4E0B\u4E00\u5904\u5339\u914D",
  "search.close": "\u5173\u95ED\u67E5\u627E",
  "search.none": "\u672A\u627E\u5230",
  "font.decrease": "\u51CF\u5C0F\u5B57\u53F7",
  "font.increase": "\u589E\u5927\u5B57\u53F7",
  "font.size": "\u5B57\u53F7",
  "font.family": "\u6B63\u6587\u5B57\u4F53",
  "font.system": "\u8DDF\u968F\u5E94\u7528",
  "font.sans": "\u9ED1\u4F53\uFF08\u65E0\u886C\u7EBF\uFF09",
  "font.serif": "\u5B8B\u4F53\uFF08\u886C\u7EBF\uFF09",
  "font.kai": "\u6977\u4F53 / \u6587\u6977",
  "font.fangsong": "\u4EFF\u5B8B",
  "font.mono": "\u7B49\u5BBD\u5B57\u4F53",
  "font.custom": "\u81EA\u5B9A\u4E49\u5B57\u4F53\u2026",
  "font.customLabel": "\u81EA\u5B9A\u4E49\u5B57\u4F53\u540D\u79F0",
  "font.customPlaceholder": "\u4F8B\u5982\uFF1A\u971E\u9E5C\u6587\u6977",
  "font.customHint": "\u586B\u5199\u672C\u673A\u5DF2\u5B89\u88C5\u7684\u5B57\u4F53\uFF1B\u591A\u4E2A\u5B57\u4F53\u7528\u9017\u53F7\u5206\u9694\u3002",
  "font.preview": "\u5B57\u4F53\u9884\u89C8 \xB7 \u7535\u5B50\u8F6C\u79FB\u4E0E\u5316\u5B66\u5E73\u8861\uFF1A2H\u207A + 2e\u207B \u21CC H\u2082",
  "settings.label": "\u6392\u7248",
  "settings.open": "\u6253\u5F00\u9605\u8BFB\u8BBE\u7F6E",
  "settings.title": "\u9605\u8BFB\u8BBE\u7F6E",
  "settings.reset": "\u6062\u590D\u9ED8\u8BA4",
  "settings.resetDone": "\u5DF2\u6062\u590D\u9ED8\u8BA4\u9605\u8BFB\u8BBE\u7F6E",
  "settings.saveFailed": "\u8BBE\u7F6E\u672A\u80FD\u4FDD\u5B58\u5230\u672C\u673A\u5B58\u50A8\uFF0C\u672C\u6B21\u6253\u5F00\u5185\u4ECD\u7136\u6709\u6548\u3002",
  "settings.sectionTypography": "\u5B57\u4F53\u4E0E\u884C\u8DDD",
  "settings.sectionColor": "\u9605\u8BFB\u5E95\u8272",
  "settings.sectionLayout": "\u7248\u5FC3\u5BBD\u5EA6",
  "settings.fontSize": "\u5B57\u53F7",
  "settings.lineHeight": "\u884C\u8DDD",
  "settings.paragraphGap": "\u6BB5\u95F4\u8DDD",
  "settings.contentWidth": "\u7248\u5FC3\u5BBD\u5EA6",
  "settings.widthHint": "\u7248\u5FC3\u5BBD\u5EA6\u4E0D\u4F1A\u8D85\u8FC7\u9884\u89C8\u680F\u7684\u53EF\u7528\u5BBD\u5EA6\u3002",
  "settings.pxUnit": "px",
  "settings.timesUnit": "\u500D",
  "settings.lineCompact": "\u7D27\u51D1",
  "settings.lineComfort": "\u8212\u9002",
  "settings.lineRelaxed": "\u5BBD\u677E",
  "settings.autoContrast": "\u6587\u5B57\u989C\u8272\u4F1A\u968F\u5E95\u8272\u81EA\u52A8\u8C03\u6574\u5BF9\u6BD4\u5EA6",
  "theme.paper": "\u7EB8\u767D",
  "theme.eye": "\u62A4\u773C\u7EFF",
  "theme.warm": "\u6696\u674F",
  "theme.mist": "\u96FE\u7070",
  "theme.night": "\u591C\u8BFB",
  "theme.custom": "\u81EA\u5B9A\u4E49",
  "theme.customLabel": "\u81EA\u5B9A\u4E49\u5E95\u8272",
  "stats.summary": "\u7EA6 {units} \u5B57 \xB7 \u9884\u8BA1 {minutes} \u5206\u949F",
  "stats.annotations": "{count} \u6761\u6279\u6CE8",
  "frontmatter.title": "\u6587\u6863\u4FE1\u606F",
  "doc.untitled": "\u672A\u547D\u540D\u6587\u6863",
  "md.copy": "\u590D\u5236",
  "md.copied": "\u5DF2\u590D\u5236",
  "md.codeTitle": "\u4EE3\u7801",
  "md.wrap": "\u6362\u884C",
  "md.unwrap": "\u53D6\u6D88\u6362\u884C",
  "md.footnotes": "\u811A\u6CE8",
  "footer.end": "\u2014 \u6587\u6863\u7ED3\u675F \u2014",
  "progress.label": "\u9605\u8BFB\u8FDB\u5EA6",
  "selection.toolbar": "\u9009\u533A\u64CD\u4F5C",
  "selection.color": "\u6807\u8BB0\u4E3A{color}",
  "selection.note": "\u6279\u6CE8",
  "selection.ask": "\u95EE Agent",
  "selection.tooLong": "\u9009\u533A\u8FC7\u957F\uFF0C\u8BF7\u63A7\u5236\u5728 {max} \u5B57\u4EE5\u5185",
  "color.yellow": "\u9EC4\u8272",
  "color.green": "\u7EFF\u8272",
  "color.blue": "\u84DD\u8272",
  "color.pink": "\u7C89\u8272",
  "color.purple": "\u7D2B\u8272",
  "notes.label": "\u6279\u6CE8",
  "notes.open": "\u6253\u5F00\u6279\u6CE8\u5217\u8868",
  "notes.title": "\u6211\u7684\u6279\u6CE8",
  "notes.emptyTitle": "\u8FD8\u6CA1\u6709\u6279\u6CE8",
  "notes.emptyHint": "\u9009\u4E2D\u6B63\u6587\u4E2D\u7684\u4EFB\u610F\u6587\u5B57\uFF0C\u5373\u53EF\u9AD8\u4EAE\u3001\u5199\u6279\u6CE8\uFF0C\u6216\u76F4\u63A5\u95EE Agent\u3002",
  "notes.delete": "\u5220\u9664\u6279\u6CE8",
  "notes.unresolved": "\u539F\u6587\u5DF2\u66F4\u65B0",
  "notes.unresolvedHint": "\u539F\u6587\u53D8\u5316\u540E\u6682\u65F6\u65E0\u6CD5\u5B9A\u4F4D\u8FD9\u6761\u6279\u6CE8\u3002",
  "notes.noHeading": "\u6B63\u6587",
  "notes.copyAll": "\u590D\u5236\u5168\u90E8\u6279\u6CE8",
  "notes.copied": "\u5DF2\u590D\u5236 {count} \u6761\u6279\u6CE8",
  "notes.copyFailed": "\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5",
  "notes.deleted": "\u5DF2\u5220\u9664\u6279\u6CE8",
  "notes.restored": "\u5DF2\u6062\u590D\u6279\u6CE8",
  "notes.limit": "\u6279\u6CE8\u6570\u91CF\u5DF2\u8FBE\u4E0A\u9650\uFF08{max} \u6761\uFF09",
  "ann.title": "\u6279\u6CE8",
  "ann.quoteLabel": "\u539F\u6587",
  "ann.notePlaceholder": "\u5199\u4E0B\u4F60\u7684\u7406\u89E3\u3001\u7591\u95EE\u6216\u8054\u60F3\u2026",
  "ann.colorLabel": "\u6807\u8BB0\u989C\u8272",
  "ann.saved": "\u5DF2\u81EA\u52A8\u4FDD\u5B58",
  "ann.saveFailed": "\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u5B58\u50A8\u7A7A\u95F4",
  "ann.delete": "\u5220\u9664\u8FD9\u6761\u6279\u6CE8",
  "ann.ask": "\u95EE Agent",
  "ann.openPin": "\u6253\u5F00\u6279\u6CE8",
  "ann.openPinLabel": "\u6253\u5F00\u6279\u6CE8\uFF1A\u201C{quote}\u201D",
  "ask.title": "\u95EE\u95EE Agent",
  "ask.excerptLabel": "\u9009\u4E2D\u5185\u5BB9",
  "ask.questionLabel": "\u4F60\u7684\u95EE\u9898",
  "ask.placeholder": "\u8F93\u5165\u4F60\u7684\u95EE\u9898\uFF0C\u4F8B\u5982\uFF1A\u8FD9\u4E2A\u516C\u5F0F\u662F\u600E\u4E48\u63A8\u5BFC\u51FA\u6765\u7684\uFF1F",
  "ask.defaultQuestion": "\u8BF7\u89E3\u91CA\u8FD9\u6BB5\u5185\u5BB9\uFF0C\u5E76\u8BF4\u660E\u5B83\u5728\u5168\u6587\u4E2D\u7684\u4F5C\u7528\u3002",
  "ask.quickExplain": "\u89E3\u91CA",
  "ask.quickSummarize": "\u603B\u7ED3",
  "ask.quickCritique": "\u6279\u5224\u5206\u6790",
  "ask.quickExample": "\u4E3E\u4F8B\u8BF4\u660E",
  "ask.quickTranslate": "\u7FFB\u8BD1",
  "prompt.explain": "\u8BF7\u89E3\u91CA\u8FD9\u6BB5\u8BDD\u7684\u542B\u4E49\uFF0C\u5E76\u8BF4\u660E\u5B83\u5728\u5168\u6587\u4E2D\u7684\u4F5C\u7528\u3002",
  "prompt.summarize": "\u8BF7\u7528\u7B80\u6D01\u7684\u8BED\u8A00\u6982\u62EC\u8FD9\u6BB5\u8BDD\u7684\u6838\u5FC3\u8981\u70B9\u3002",
  "prompt.critique": "\u8BF7\u6279\u5224\u6027\u5730\u5206\u6790\u8FD9\u6BB5\u8BDD\uFF1A\u8BBA\u8BC1\u662F\u5426\u6210\u7ACB\uFF1F\u6709\u54EA\u4E9B\u524D\u63D0\u3001\u5C40\u9650\u6216\u53EF\u80FD\u7684\u6F0F\u6D1E\uFF1F",
  "prompt.example": "\u8BF7\u7ED3\u5408\u5177\u4F53\u7684\u4F8B\u5B50\u6216\u5B9E\u9A8C\u73B0\u8C61\uFF0C\u5E2E\u52A9\u6211\u7406\u89E3\u8FD9\u6BB5\u8BDD\u3002",
  "prompt.translate": "\u8BF7\u5C06\u8FD9\u6BB5\u5185\u5BB9\u51C6\u786E\u3001\u6D41\u7545\u5730\u7FFB\u8BD1\u6210\u82F1\u6587\uFF1B\u5982\u679C\u539F\u6587\u4E3B\u8981\u662F\u82F1\u6587\uFF0C\u5219\u7FFB\u8BD1\u6210\u4E2D\u6587\u3002\u4FDD\u7559\u4E13\u4E1A\u672F\u8BED\u3001\u516C\u5F0F\u548C\u7B26\u53F7\u3002",
  "ask.send": "\u53D1\u9001\u7ED9 Agent",
  "ask.append": "\u52A0\u5165\u8F93\u5165\u6846",
  "ask.hintSend": "Enter \u53D1\u9001 \xB7 Shift+Enter \u6362\u884C",
  "ask.hintAppend": "Enter \u52A0\u5165\u8F93\u5165\u6846 \xB7 Shift+Enter \u6362\u884C",
  "ask.draftPresent": "\u8F93\u5165\u6846\u5DF2\u6709\u8349\u7A3F",
  "ask.attachmentPresent": "\u8F93\u5165\u6846\u5DF2\u6709\u9644\u4EF6",
  "ask.draftHint": "\u4E3A\u4E86\u4E0D\u8986\u76D6\u5DF2\u6709\u8349\u7A3F\u4E0E\u9644\u4EF6\uFF0C\u6240\u9009\u5185\u5BB9\u4F1A\u63D2\u5165\u5230\u5F53\u524D\u8349\u7A3F\u4E2D\uFF0C\u7531\u4F60\u786E\u8BA4\u540E\u53D1\u9001\u3002",
  "ask.notePrefix": "\u6211\u7684\u6279\u6CE8\uFF1A",
  "ask.sent": "\u5DF2\u63D0\u4EA4\u7ED9 Agent",
  "ask.appended": "\u5DF2\u52A0\u5165\u8F93\u5165\u6846\uFF0C\u8BF7\u786E\u8BA4\u540E\u53D1\u9001",
  "ask.appendFailed": "\u672A\u80FD\u52A0\u5165\u8F93\u5165\u6846\uFF0C\u8BF7\u91CD\u8BD5\u6216\u5148\u590D\u5236\u95EE\u9898",
  "ask.unavailable": "\u5F53\u524D\u4F1A\u8BDD\u6682\u4E0D\u53EF\u53D1\u9001\u6D88\u606F",
  "ask.emptyQuestion": "\u8BF7\u5148\u8F93\u5165\u4E00\u4E2A\u95EE\u9898",
  "ask.messageHead": "\u8BF7\u9605\u8BFB\u6587\u6863\u300A{file}\u300B\u4E2D\u7684\u8FD9\u6BB5\u8BDD\uFF1A",
  "ask.messageHeadWithSection": "\u8BF7\u9605\u8BFB\u6587\u6863\u300A{file}\u300B\u300C{section}\u300D\u4E2D\u7684\u8FD9\u6BB5\u8BDD\uFF1A",
  "ask.myNote": "\u6211\u7684\u6279\u6CE8\uFF1A{note}",
  "export.title": "\u6279\u6CE8 \xB7 {file}",
  "export.noteLabel": "\u6211\u7684\u6279\u6CE8\uFF1A",
  "export.noNote": "\uFF08\u65E0\u6587\u5B57\u6279\u6CE8\uFF09"
};
var en = {
  "viewer.label": "Deep Read",
  "close": "Close",
  "cancel": "Cancel",
  "done": "Done",
  "undo": "Undo",
  "toolbar.label": "Markdown reading toolbar",
  "reader.ready": "Ready to read",
  "outline.label": "Contents",
  "outline.open": "Open contents",
  "outline.empty": "This document has no headings",
  "outline.aria": "Document contents",
  "outline.current": "Current section",
  "search.label": "Find",
  "search.open": "Find in document",
  "search.openHint": "Find in document (Ctrl+F)",
  "search.placeholder": "Find in document\u2026",
  "search.prev": "Previous match",
  "search.next": "Next match",
  "search.close": "Close find",
  "search.none": "No matches",
  "font.decrease": "Decrease font size",
  "font.increase": "Increase font size",
  "font.size": "Font size",
  "font.family": "Text font",
  "font.system": "Follow app",
  "font.sans": "Sans serif",
  "font.serif": "Serif",
  "font.kai": "Kai / Literary",
  "font.fangsong": "FangSong",
  "font.mono": "Monospace",
  "font.custom": "Custom font\u2026",
  "font.customLabel": "Custom font names",
  "font.customPlaceholder": "e.g. LXGW WenKai",
  "font.customHint": "Installed font names; separate multiple fonts with commas.",
  "font.preview": "Font preview \xB7 Electron transfer and equilibrium: 2H\u207A + 2e\u207B \u21CC H\u2082",
  "settings.label": "Typography",
  "settings.open": "Open reading settings",
  "settings.title": "Reading settings",
  "settings.reset": "Reset defaults",
  "settings.resetDone": "Reading settings restored",
  "settings.saveFailed": "Settings could not be saved locally; they remain active in this view.",
  "settings.sectionTypography": "Type & spacing",
  "settings.sectionColor": "Reading background",
  "settings.sectionLayout": "Measure",
  "settings.fontSize": "Font size",
  "settings.lineHeight": "Line height",
  "settings.paragraphGap": "Paragraph gap",
  "settings.contentWidth": "Content width",
  "settings.widthHint": "Content width never exceeds the space available in the preview pane.",
  "settings.pxUnit": "px",
  "settings.timesUnit": "\xD7",
  "settings.lineCompact": "Tight",
  "settings.lineComfort": "Comfortable",
  "settings.lineRelaxed": "Airy",
  "settings.autoContrast": "Text color adapts automatically to the background for contrast",
  "theme.paper": "Paper",
  "theme.eye": "Eye care",
  "theme.warm": "Warm",
  "theme.mist": "Mist",
  "theme.night": "Night",
  "theme.custom": "Custom",
  "theme.customLabel": "Custom background",
  "stats.summary": "\u2248 {units} words \xB7 {minutes} min read",
  "stats.annotations": "{count} annotations",
  "frontmatter.title": "Document details",
  "doc.untitled": "Untitled document",
  "md.copy": "Copy",
  "md.copied": "Copied",
  "md.codeTitle": "Code",
  "md.wrap": "Wrap",
  "md.unwrap": "Unwrap",
  "md.footnotes": "Footnotes",
  "footer.end": "\u2014 End of document \u2014",
  "progress.label": "Reading progress",
  "selection.toolbar": "Selection actions",
  "selection.color": "Highlight in {color}",
  "selection.note": "Note",
  "selection.ask": "Ask Agent",
  "selection.tooLong": "Selection is too long; keep it within {max} characters",
  "color.yellow": "yellow",
  "color.green": "green",
  "color.blue": "blue",
  "color.pink": "pink",
  "color.purple": "purple",
  "notes.label": "Notes",
  "notes.open": "Open annotations",
  "notes.title": "My annotations",
  "notes.emptyTitle": "No annotations yet",
  "notes.emptyHint": "Select any passage to highlight it, write a note, or ask the Agent.",
  "notes.delete": "Delete annotation",
  "notes.unresolved": "Text changed",
  "notes.unresolvedHint": "This annotation cannot be located after the document changed.",
  "notes.noHeading": "Body",
  "notes.copyAll": "Copy all annotations",
  "notes.copied": "Copied {count} annotations",
  "notes.copyFailed": "Copy failed \u2014 please try again",
  "notes.deleted": "Annotation deleted",
  "notes.restored": "Annotation restored",
  "notes.limit": "Annotation limit reached ({max})",
  "ann.title": "Annotation",
  "ann.quoteLabel": "Passage",
  "ann.notePlaceholder": "Write your thoughts, questions, or associations\u2026",
  "ann.colorLabel": "Highlight color",
  "ann.saved": "Saved automatically",
  "ann.saveFailed": "Save failed \u2014 check browser storage",
  "ann.delete": "Delete this annotation",
  "ann.ask": "Ask Agent",
  "ann.openPin": "Open annotation",
  "ann.openPinLabel": "Open annotation: \u201C{quote}\u201D",
  "ask.title": "Ask the Agent",
  "ask.excerptLabel": "Selected passage",
  "ask.questionLabel": "Your question",
  "ask.placeholder": "Ask anything, e.g. how is this equation derived?",
  "ask.defaultQuestion": "Please explain this passage and its role in the document.",
  "ask.quickExplain": "Explain",
  "ask.quickSummarize": "Summarize",
  "ask.quickCritique": "Critique",
  "ask.quickExample": "Example",
  "ask.quickTranslate": "Translate",
  "prompt.explain": "Please explain the meaning of this passage and its role in the document.",
  "prompt.summarize": "Please summarize the key points of this passage concisely.",
  "prompt.critique": "Please critically analyze this passage: does the argument hold? What premises, limits, or gaps might it have?",
  "prompt.example": "Please help me understand this passage with a concrete example or experimental observation.",
  "prompt.translate": "Please translate this passage accurately and fluently into Chinese; if the source is mainly Chinese, translate it into English. Preserve technical terms, formulas, and symbols.",
  "ask.send": "Send to Agent",
  "ask.append": "Add to composer",
  "ask.hintSend": "Enter to send \xB7 Shift+Enter for a new line",
  "ask.hintAppend": "Enter to add \xB7 Shift+Enter for a new line",
  "ask.draftPresent": "Composer has a draft",
  "ask.attachmentPresent": "The composer has attachments",
  "ask.draftHint": "To preserve your draft and attachments, the passage and question are inserted into the composer for you to review before sending.",
  "ask.notePrefix": "My note: ",
  "ask.sent": "Submitted to the Agent",
  "ask.appended": "Added to the composer \u2014 review and send when ready",
  "ask.appendFailed": "Could not add to the composer; retry or copy the question first",
  "ask.unavailable": "This session cannot send messages right now",
  "ask.emptyQuestion": "Please enter a question first",
  "ask.messageHead": "Please read this passage from \u201C{file}\u201D:",
  "ask.messageHeadWithSection": "Please read this passage from \u201C{file}\u201D, section \u201C{section}\u201D:",
  "ask.myNote": "My note: {note}",
  "export.title": "Annotations \xB7 {file}",
  "export.noteLabel": "My note:",
  "export.noNote": "(no written note)"
};
var QUICK_PROMPTS = [
  { id: "explain", labelKey: "ask.quickExplain", promptKey: "prompt.explain" },
  { id: "summarize", labelKey: "ask.quickSummarize", promptKey: "prompt.summarize" },
  { id: "critique", labelKey: "ask.quickCritique", promptKey: "prompt.critique" },
  { id: "example", labelKey: "ask.quickExample", promptKey: "prompt.example" },
  { id: "translate", labelKey: "ask.quickTranslate", promptKey: "prompt.translate" }
];

// src/client/reader.jsx
var import_react4 = __toESM(require("react"), 1);
var import_client = require("@deepseek-ai/dsh-client-ui-primitives/client");

// src/client/storage.js
var isObject = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var clamp = (value, min, max) => Math.min(max, Math.max(min, value));
function defaultSettings() {
  return { ...DEFAULT_SETTINGS };
}
function normalizeSettings(value) {
  const raw = isObject(value) ? value : {};
  const numberOr = (candidate, fallback) => typeof candidate === "number" && Number.isFinite(candidate) ? candidate : fallback;
  const fontSize = clamp(Math.round(numberOr(raw.fontSize, FONT_SIZE.default)), FONT_SIZE.min, FONT_SIZE.max);
  const rawLineHeight = numberOr(raw.lineHeight, LINE_HEIGHT.default);
  const lineHeight = clamp(Math.round(rawLineHeight / LINE_HEIGHT.step) * LINE_HEIGHT.step, LINE_HEIGHT.min, LINE_HEIGHT.max);
  const paragraphGap = clamp(Math.round(numberOr(raw.paragraphGap, PARAGRAPH_GAP.default) / PARAGRAPH_GAP.step) * PARAGRAPH_GAP.step, PARAGRAPH_GAP.min, PARAGRAPH_GAP.max);
  const contentWidth = clamp(Math.round(numberOr(raw.contentWidth, CONTENT_WIDTH.default) / CONTENT_WIDTH.step) * CONTENT_WIDTH.step, CONTENT_WIDTH.min, CONTENT_WIDTH.max);
  const theme = raw.theme === "custom" || READING_THEMES.some((item) => item.id === raw.theme) ? raw.theme : DEFAULT_SETTINGS.theme;
  const fontFamily = FONT_OPTIONS.some((item) => item.id === raw.fontFamily) ? raw.fontFamily : DEFAULT_SETTINGS.fontFamily;
  const customFont = typeof raw.customFont === "string" ? raw.customFont.replace(/[\u0000-\u001f\u007f]/g, "").slice(0, 120) : "";
  const customBg = normalizeHex(raw.customBg) ?? DEFAULT_SETTINGS.customBg;
  return {
    version: STORAGE_VERSION,
    fontSize,
    lineHeight: Math.round(lineHeight * 100) / 100,
    paragraphGap,
    contentWidth,
    fontFamily,
    customFont,
    theme,
    customBg
  };
}
function loadSettings(storage = globalThis.localStorage) {
  try {
    const raw = storage?.getItem(SETTINGS_KEY);
    if (!raw) return defaultSettings();
    return normalizeSettings(JSON.parse(raw));
  } catch {
    return defaultSettings();
  }
}
function saveSettings(settings, storage = globalThis.localStorage) {
  try {
    storage?.setItem(SETTINGS_KEY, JSON.stringify(normalizeSettings(settings)));
    return true;
  } catch {
    return false;
  }
}
var GENERIC_FONT_FAMILIES = /* @__PURE__ */ new Set([
  "serif",
  "sans-serif",
  "monospace",
  "cursive",
  "fantasy",
  "system-ui",
  "ui-serif",
  "ui-sans-serif",
  "ui-monospace",
  "ui-rounded",
  "emoji",
  "math",
  "fangsong",
  "-apple-system",
  "blinkmacsystemfont"
]);
function normalizeCustomFont(value) {
  if (typeof value !== "string") return "";
  return value.slice(0, 240).split(",").map((part) => part.replace(/["'\\`;{}<>\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim()).filter(Boolean).slice(0, 4).map((name2) => GENERIC_FONT_FAMILIES.has(name2.toLowerCase()) ? name2.toLowerCase() : `"${name2}"`).join(", ").slice(0, 180);
}
function fontStackFor(settings) {
  if (settings.fontFamily === "custom") {
    const custom = normalizeCustomFont(settings.customFont);
    if (custom) return `${custom}, "Microsoft YaHei", sans-serif`;
  }
  return (FONT_OPTIONS.find((option) => option.id === settings.fontFamily) ?? FONT_OPTIONS[0]).stack;
}
function normalizeHex(value) {
  if (typeof value !== "string") return null;
  let hex = value.trim();
  if (/^#[0-9a-f]{3}$/i.test(hex)) hex = `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}`;
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return null;
  return hex.toUpperCase();
}
function hexToRgb(hex) {
  const normalized = normalizeHex(hex) ?? "#000000";
  return {
    r: Number.parseInt(normalized.slice(1, 3), 16),
    g: Number.parseInt(normalized.slice(3, 5), 16),
    b: Number.parseInt(normalized.slice(5, 7), 16)
  };
}
function rgbToHex(r, g, b) {
  const channel = (n) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, "0");
  return `#${channel(r)}${channel(g)}${channel(b)}`.toUpperCase();
}
function mixHex(a, b, t) {
  const ca = hexToRgb(a);
  const cb = hexToRgb(b);
  const amount = clamp(t, 0, 1);
  return rgbToHex(ca.r + (cb.r - ca.r) * amount, ca.g + (cb.g - ca.g) * amount, ca.b + (cb.b - ca.b) * amount);
}
function relativeLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const linear = (channel) => {
    const c = channel / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
}
function contrastRatio(a, b) {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}
var DARK_INK = "#111318";
var LIGHT_INK = "#F7F8FA";
function readableInk(bg) {
  return contrastRatio(bg, "#000000") >= contrastRatio(bg, "#FFFFFF") ? DARK_INK : LIGHT_INK;
}
function ensureContrast(color, bg, minimum = 4.5) {
  let next = normalizeHex(color) ?? bg;
  const target = readableInk(bg) === DARK_INK ? "#000000" : "#FFFFFF";
  for (let step = 0; step < 48 && contrastRatio(next, bg) < minimum; step += 1) {
    next = mixHex(next, target, 0.16);
  }
  if (contrastRatio(next, bg) < minimum && contrastRatio(target, bg) >= minimum) next = target;
  return next;
}
function ensureContrastAll(color, backgrounds, minimum = 4.5) {
  const surfaces = (backgrounds ?? []).filter((bg) => normalizeHex(bg) !== null);
  if (surfaces.length === 0) return normalizeHex(color) ?? "#000000";
  const start = normalizeHex(color) ?? surfaces[0];
  const scoreOf = (candidate) => Math.min(...surfaces.map((bg) => contrastRatio(candidate, bg)));
  let best = start;
  let bestScore = scoreOf(start);
  for (const target of ["#000000", "#FFFFFF"]) {
    let candidate = start;
    for (let step = 0; step <= 48; step += 1) {
      const score = scoreOf(candidate);
      if (score > bestScore) {
        best = candidate;
        bestScore = score;
      }
      if (score >= minimum) break;
      if (step < 48) candidate = mixHex(candidate, target, 0.16);
    }
  }
  return best;
}
var CUSTOM_LIGHT_ACCENTS = ["#25579B", "#0F6650", "#8A3F12", "#5B3AA8", "#9B2C4E"];
var CUSTOM_DARK_ACCENTS = ["#8AB8FF", "#75D6B4", "#FFB98A", "#C4A8FF", "#FF9FBE"];
function accentForCustom(bg, isDark) {
  const candidates = isDark ? CUSTOM_DARK_ACCENTS : CUSTOM_LIGHT_ACCENTS;
  return candidates.find((candidate) => contrastRatio(candidate, bg) >= 4.5) ?? ensureContrast(readableInk(bg), bg, 4.5);
}
function customPalette(bgInput) {
  const bg = normalizeHex(bgInput) ?? DEFAULT_SETTINGS.customBg;
  const isDark = readableInk(bg) === LIGHT_INK;
  const fg = ensureContrast(isDark ? LIGHT_INK : DARK_INK, bg, 7);
  const secondary = ensureContrast(mixHex(bg, fg, 0.7), bg, 4.5);
  const tertiary = ensureContrast(mixHex(bg, fg, 0.6), bg, 4.5);
  const accent = accentForCustom(bg, isDark);
  const accentSoft = mixHex(bg, accent, isDark ? 0.24 : 0.12);
  const away = isDark ? "#000000" : "#FFFFFF";
  const border = mixHex(bg, fg, isDark ? 0.18 : 0.15);
  const borderStrong = mixHex(bg, fg, isDark ? 0.3 : 0.25);
  return {
    id: "custom",
    labelKey: "theme.custom",
    tone: isDark ? "dark" : "light",
    bg,
    fg,
    secondary,
    tertiary,
    border,
    borderStrong,
    accent,
    accentContrast: ensureContrast(readableInk(accent), accent, 4.5),
    accentSoft,
    accentSoftInk: ensureContrast(accent, accentSoft, 4.5),
    link: ensureContrast(accent, bg, 4.5),
    codeBg: isDark ? mixHex(bg, "#000000", 0.28) : mixHex(bg, "#000000", 0.045),
    codeBanner: isDark ? mixHex(bg, "#FFFFFF", 0.07) : mixHex(bg, "#000000", 0.085),
    inlineCode: isDark ? mixHex(bg, "#FFFFFF", 0.08) : mixHex(bg, "#000000", 0.065),
    // Custom surfaces stay on the chosen background so their text guarantees
    // are the same as the reading canvas; hover nudges away from the ink.
    panelBg: bg,
    hoverBg: mixHex(bg, away, 0.08),
    selectionBg: isDark ? mixHex(bg, accent, 0.34) : mixHex(bg, accent, 0.22)
  };
}
function paletteFor(settings) {
  if (settings.theme === "custom") return customPalette(settings.customBg);
  const preset = READING_THEMES.find((theme) => theme.id === settings.theme) ?? READING_THEMES[0];
  return { ...preset };
}
function buildCssVars(palette, settings) {
  const fills = HIGHLIGHT_FILLS[palette.tone] ?? HIGHLIGHT_FILLS.light;
  const accentContrast = ensureContrast(palette.accentContrast ?? readableInk(palette.accent), palette.accent, 4.5);
  const accentSoftInk = palette.accentSoftInk ?? ensureContrast(palette.accent, palette.accentSoft, 4.5);
  const dangerBase = palette.danger ?? (palette.tone === "dark" ? "#FF9389" : "#B42318");
  const danger = ensureContrastAll(dangerBase, [palette.bg, palette.panelBg], 4.5);
  const vars = {
    "--bmr-bg": palette.bg,
    "--bmr-fg": palette.fg,
    "--bmr-fg-secondary": palette.secondary,
    "--bmr-fg-tertiary": palette.tertiary,
    "--bmr-border": palette.border,
    "--bmr-border-strong": palette.borderStrong,
    "--bmr-accent": palette.accent,
    "--bmr-accent-contrast": accentContrast,
    "--bmr-accent-soft": palette.accentSoft,
    "--bmr-accent-soft-ink": accentSoftInk,
    "--bmr-link": palette.link ?? palette.accent,
    "--bmr-code-bg": palette.codeBg,
    "--bmr-code-banner": palette.codeBanner,
    "--bmr-inline-code": palette.inlineCode,
    "--bmr-panel-bg": palette.panelBg,
    "--bmr-hover-bg": palette.hoverBg,
    "--bmr-selection-bg": palette.selectionBg,
    "--bmr-font": fontStackFor(settings),
    "--bmr-code-font": CODE_FONT_STACK,
    "--bmr-font-size": `${settings.fontSize}px`,
    "--bmr-line-height": String(settings.lineHeight),
    "--bmr-para-gap": `${settings.paragraphGap}px`,
    "--bmr-content-width": `${settings.contentWidth}px`,
    "--bmr-danger": danger,
    "--bmr-panel-shadow": palette.tone === "dark" ? "0 18px 48px rgba(0, 0, 0, .55), 0 2px 8px rgba(0, 0, 0, .38)" : "0 18px 46px rgba(43, 32, 16, .18), 0 2px 8px rgba(43, 32, 16, .09)"
  };
  for (const color of HIGHLIGHT_COLORS) {
    vars[`--bmr-hl-${color}`] = fills[color];
    vars[`--bmr-pin-${color}`] = PIN_COLORS[color];
  }
  return vars;
}
function getDocKey(absolutePath, resourceAddress) {
  return absolutePath || resourceAddress || "unknown-document";
}
function fileNameOf(input) {
  if (typeof input !== "string" || input.trim() === "") return "";
  let path = input.trim().split(/[?#]/)[0].replace(/\\/g, "/");
  const trailingSlash = path.endsWith("/");
  if (trailingSlash) path = path.replace(/\/+$/, "");
  let name2 = path.slice(path.lastIndexOf("/") + 1);
  try {
    name2 = decodeURIComponent(name2);
  } catch {
  }
  return name2;
}
function createAnnotationId() {
  const uuid = globalThis.crypto?.randomUUID?.();
  if (typeof uuid === "string") return `bmr-${uuid}`;
  return `bmr-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
function resolveAnnotationMigration({
  previousKey,
  previousResourceAddress,
  nextKey,
  nextResourceAddress,
  currentList,
  loadedList
}) {
  if (previousKey === nextKey) return { list: loadedList, migrated: false };
  const sameResource = typeof nextResourceAddress === "string" && nextResourceAddress !== "" && nextResourceAddress === previousResourceAddress;
  if (sameResource && loadedList.length === 0 && currentList.length > 0) {
    return { list: currentList, migrated: true };
  }
  return { list: loadedList, migrated: false };
}
function sanitizeAnnotation(raw) {
  if (!isObject(raw)) return null;
  const quote = typeof raw.quote === "string" ? raw.quote.slice(0, MAX_QUOTE_LENGTH) : "";
  if (quote.trim() === "") return null;
  const start = Number.isFinite(raw.start) ? Math.max(0, Math.trunc(raw.start)) : 0;
  const fallbackEnd = start + quote.length;
  const end = Number.isFinite(raw.end) ? Math.max(start, Math.trunc(raw.end)) : fallbackEnd;
  const color = HIGHLIGHT_COLORS.includes(raw.color) ? raw.color : "yellow";
  const note = typeof raw.note === "string" ? raw.note.slice(0, MAX_NOTE_LENGTH) : "";
  const createdAt = Number.isFinite(raw.createdAt) ? raw.createdAt : Date.now();
  const updatedAt = Number.isFinite(raw.updatedAt) ? raw.updatedAt : createdAt;
  return {
    id: typeof raw.id === "string" && raw.id.trim() !== "" ? raw.id.slice(0, 100) : createAnnotationId(),
    start,
    end,
    docLength: Number.isFinite(raw.docLength) ? Math.max(0, Math.trunc(raw.docLength)) : void 0,
    quote,
    prefix: typeof raw.prefix === "string" ? raw.prefix.slice(-64) : "",
    suffix: typeof raw.suffix === "string" ? raw.suffix.slice(0, 64) : "",
    heading: typeof raw.heading === "string" ? raw.heading.slice(0, 240) : "",
    color,
    note,
    createdAt,
    updatedAt
  };
}
function loadAnnotations(docKey, storage = globalThis.localStorage) {
  try {
    const raw = storage?.getItem(`${ANNOTATION_KEY_PREFIX}${docKey}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    const source = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.annotations) ? parsed.annotations : [];
    const seen = /* @__PURE__ */ new Set();
    const annotations = [];
    for (const item of source) {
      const clean = sanitizeAnnotation(item);
      if (clean === null || seen.has(clean.id)) continue;
      seen.add(clean.id);
      annotations.push(clean);
      if (annotations.length >= MAX_ANNOTATIONS) break;
    }
    return annotations;
  } catch {
    return [];
  }
}
function saveAnnotations(docKey, annotations, storage = globalThis.localStorage) {
  try {
    storage?.setItem(`${ANNOTATION_KEY_PREFIX}${docKey}`, JSON.stringify({
      version: STORAGE_VERSION,
      updatedAt: Date.now(),
      annotations
    }));
    return true;
  } catch {
    return false;
  }
}
function annotationsToMarkdown(annotations, fileName, t) {
  const sorted = [...annotations].sort((a, b) => a.start - b.start || a.createdAt - b.createdAt);
  const lines = [`# ${t("export.title", { file: fileName || t("doc.untitled") })}`, ""];
  sorted.forEach((annotation, index) => {
    if (index > 0) lines.push("---", "");
    if (annotation.heading) lines.push(`**${annotation.heading}**`, "");
    const quoteLines = annotation.quote.replace(/\r\n?/g, "\n").split("\n").map((line) => `> ${line}`);
    lines.push(...quoteLines, "");
    if (annotation.note.trim() !== "") {
      const note = annotation.note.trim().replace(/\n/g, "\n  ");
      lines.push(`**${t("export.noteLabel")}** ${note}`, "");
    } else {
      lines.push(`*${t("export.noNote")}*`, "");
    }
  });
  return `${lines.join("\n").trimEnd()}
`;
}

// src/client/markdown-dom.js
var FRONTMATTER = /^\uFEFF?---[ \t]*\r?\n(?:([\s\S]*?)\r?\n)??(?:---|\.\.\.)[ \t]*(?:\r?\n|$)/u;
function splitFrontmatter(text) {
  if (typeof text !== "string" || text === "") return void 0;
  const match = FRONTMATTER.exec(text);
  if (match === null) return void 0;
  return { source: match[1] ?? "", body: text.slice(match[0].length) };
}
function parseFrontmatterRows(source) {
  if (typeof source !== "string" || source.trim() === "") return [];
  const rows = [];
  for (const rawLine of source.replace(/\r\n?/g, "\n").split("\n")) {
    if (rawLine.trim() === "" || /^\s/.test(rawLine) || rawLine.trim().startsWith("#")) continue;
    const match = /^([^:#][^:]*?)\s*:\s*(.*)$/.exec(rawLine);
    if (match === null) continue;
    let value = match[2].trim();
    if (value.length >= 2 && (value.startsWith('"') && value.endsWith('"') || value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (value.length > 280) value = `${value.slice(0, 277)}\u2026`;
    rows.push({ key: match[1].trim().slice(0, 80), value });
    if (rows.length >= 16) break;
  }
  return rows;
}
var ASCII_CLASS = new Uint8Array(128);
for (let code = 48; code <= 57; code += 1) ASCII_CLASS[code] = 1;
for (let code = 65; code <= 90; code += 1) ASCII_CLASS[code] = 1;
for (let code = 97; code <= 122; code += 1) ASCII_CLASS[code] = 1;
ASCII_CLASS[39] = 2;
ASCII_CLASS[60] = 3;
function countVisibleUnits(text) {
  let cjk = 0;
  let words = 0;
  let state = 0;
  const length = text.length;
  for (let index = 0; index < length; index += 1) {
    const code = text.charCodeAt(index);
    if (code < 128) {
      const kind = ASCII_CLASS[code];
      if (kind === 1) {
        if (state === 0) words += 1;
        state = 1;
      } else if (kind === 2) {
        state = state === 1 ? 2 : 0;
      } else if (kind === 3) {
        const close = text.indexOf(">", index + 1);
        if (close > index + 1) index = close;
        state = 0;
      } else {
        state = 0;
      }
    } else if (code >= 13312 && code <= 40959 || code >= 63744 && code <= 64255) {
      cjk += 1;
      state = 0;
    } else if (code === 8217) {
      state = state === 1 ? 2 : 0;
    } else {
      state = 0;
    }
  }
  return { cjk, words };
}
function countReadingStats(text) {
  if (typeof text !== "string" || text.trim() === "") return { units: 0, minutes: 0, cjk: 0, words: 0 };
  const visible = text.replace(/```[\s\S]*?```/g, " ").replace(/\$\$[\s\S]*?\$\$/g, " ").replace(/\\\([\s\S]*?\\\)/g, " ").replace(/\\\[[\s\S]*?\\\]/g, " ").replace(/\$(?!\s)[^$\n]+?\$/g, " ").replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");
  const { cjk, words } = countVisibleUnits(visible);
  const units = cjk + words;
  if (units === 0) return { units: 0, minutes: 0, cjk: 0, words: 0 };
  const minutes = Math.max(1, Math.ceil(cjk / 350 + words / 220));
  return { units, minutes, cjk, words };
}
function findTextMatches(text, query, limit = MAX_SEARCH_MATCHES) {
  if (typeof text !== "string" || text === "") return [];
  const needle = typeof query === "string" ? query.trim() : "";
  if (needle === "") return [];
  const safeLimit = Number.isFinite(limit) ? Math.max(1, Math.min(MAX_SEARCH_MATCHES + 1, Math.trunc(limit))) : MAX_SEARCH_MATCHES;
  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(escaped, "giu");
  const matches = [];
  let match;
  while ((match = pattern.exec(text)) !== null) {
    if (match[0].length === 0) {
      pattern.lastIndex += 1;
      continue;
    }
    matches.push({ start: match.index, end: match.index + match[0].length });
    if (matches.length >= safeLimit) break;
  }
  return matches;
}
var SKIP_TEXT_SELECTOR = ".katex-mathml, [data-text-interaction-exclude], button, svg, script, style, noscript, template, input, textarea, select, [hidden]";
var SHOW_ELEMENT_AND_TEXT = 1 | 4;
var FILTER_ACCEPT = 1;
var FILTER_REJECT = 2;
var FILTER_SKIP = 3;
function countTextLength(text) {
  return text.length;
}
function buildTextIndex(root) {
  const entries = [];
  const byNode = /* @__PURE__ */ new Map();
  if (!root) return { text: "", entries, byNode };
  const doc = root.ownerDocument;
  if (typeof root.matches === "function" && root.matches(SKIP_TEXT_SELECTOR)) return { text: "", entries, byNode };
  const walker = doc.createTreeWalker(root, SHOW_ELEMENT_AND_TEXT, {
    acceptNode(node) {
      if (node.nodeType === 1) return node.matches(SKIP_TEXT_SELECTOR) ? FILTER_REJECT : FILTER_SKIP;
      return node.nodeValue ? FILTER_ACCEPT : FILTER_SKIP;
    }
  });
  let offset = 0;
  const parts = [];
  for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
    const value = node.nodeValue ?? "";
    const entry = { node, start: offset, end: offset + value.length, text: value };
    entries.push(entry);
    byNode.set(node, entry);
    parts.push(value);
    offset += countTextLength(value);
  }
  return { text: parts.join(""), entries, byNode };
}
function clampNumber(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
function linearIntersectionBoundary(index, range, edge) {
  let first = null;
  let last = null;
  for (const entry of index.entries) {
    let intersects = false;
    try {
      intersects = range.intersectsNode(entry.node);
    } catch {
      intersects = false;
    }
    if (!intersects) continue;
    if (first === null) first = entry;
    last = entry;
  }
  if (first === null || last === null) return null;
  return edge === "start" ? first.start : last.end;
}
function boundaryOffset(index, range, edge) {
  const container = edge === "start" ? range.startContainer : range.endContainer;
  const offset = edge === "start" ? range.startOffset : range.endOffset;
  if (container.nodeType === 3) {
    const entry = index.byNode.get(container);
    if (entry !== void 0) {
      const local = clampNumber(offset, 0, entry.text.length);
      return entry.start + local;
    }
  }
  if (range.collapsed || index.entries.length === 0) return null;
  const entries = index.entries;
  const count = entries.length;
  try {
    if (typeof range.comparePoint === "function") {
      if (edge === "start") {
        let low2 = 0;
        let high2 = count;
        while (low2 < high2) {
          const middle = low2 + high2 >> 1;
          if (range.comparePoint(entries[middle].node, 0) < 0) low2 = middle + 1;
          else high2 = middle;
        }
        if (low2 >= count || range.comparePoint(entries[low2].node, 0) !== 0) return null;
        return entries[low2].start;
      }
      let low = 0;
      let high = count;
      while (low < high) {
        const middle = low + high >> 1;
        if (range.comparePoint(entries[middle].node, 0) <= 0) low = middle + 1;
        else high = middle;
      }
      const last = low - 1;
      if (last < 0 || !range.intersectsNode(entries[last].node)) return null;
      return entries[last].end;
    }
  } catch {
  }
  return linearIntersectionBoundary(index, range, edge);
}
function selectionToAnchor(index, range) {
  const rawStart = boundaryOffset(index, range, "start");
  const rawEnd = boundaryOffset(index, range, "end");
  if (rawStart === null || rawEnd === null) return null;
  let start = clampNumber(Math.min(rawStart, rawEnd), 0, index.text.length);
  let end = clampNumber(Math.max(rawStart, rawEnd), 0, index.text.length);
  if (end <= start) return null;
  const raw = index.text.slice(start, end);
  const leading = raw.length - raw.trimStart().length;
  const trailing = raw.length - raw.trimEnd().length;
  start += leading;
  end -= trailing;
  if (end <= start) return null;
  const quote = index.text.slice(start, end);
  return {
    start,
    end,
    quote,
    docLength: index.text.length,
    prefix: index.text.slice(Math.max(0, start - 64), start),
    suffix: index.text.slice(end, Math.min(index.text.length, end + 64))
  };
}
function createRangeForOffsets(index, start, end) {
  if (!index || end <= start || index.entries.length === 0) return null;
  const doc = index.entries[0].node.ownerDocument;
  const entries = index.entries;
  let low = 0;
  let high = entries.length - 1;
  let firstIndex = -1;
  while (low <= high) {
    const middle = low + high >> 1;
    if (entries[middle].end > start) {
      firstIndex = middle;
      high = middle - 1;
    } else low = middle + 1;
  }
  if (firstIndex < 0 || entries[firstIndex].start >= end) return null;
  low = firstIndex;
  high = entries.length - 1;
  let lastIndex = firstIndex;
  while (low <= high) {
    const middle = low + high >> 1;
    if (entries[middle].start < end) {
      lastIndex = middle;
      low = middle + 1;
    } else high = middle - 1;
  }
  const first = entries[firstIndex];
  const last = entries[lastIndex];
  const range = doc.createRange();
  range.setStart(first.node, clampNumber(start - first.start, 0, first.text.length));
  range.setEnd(last.node, clampNumber(end - last.start, 0, last.text.length));
  if (range.collapsed) return null;
  return range;
}
function resolveAnnotation(index, annotation) {
  if (!index || typeof annotation?.quote !== "string" || annotation.quote === "") return null;
  const { quote, prefix = "", suffix = "" } = annotation;
  const text = index.text;
  if (quote.length > text.length) return null;
  const expectedStart = Number.isFinite(annotation.start) ? Math.max(0, Math.trunc(annotation.start)) : -1;
  if (expectedStart >= 0 && expectedStart + quote.length <= text.length && text.slice(expectedStart, expectedStart + quote.length) === quote) {
    return { start: expectedStart, end: expectedStart + quote.length };
  }
  const maxScore = prefix.length + suffix.length;
  let left = expectedStart >= 0 ? text.lastIndexOf(quote, Math.min(expectedStart, text.length)) : -1;
  let right = -1;
  let rightKnown = false;
  let best = null;
  let bestScore = -1;
  let bestDistance = Number.POSITIVE_INFINITY;
  let inspected = 0;
  while (inspected < 6e3) {
    let at;
    let takeLeft = false;
    if (expectedStart < 0) {
      if (!rightKnown) {
        right = text.indexOf(quote, 0);
        rightKnown = true;
      }
      if (right < 0) break;
      at = right;
    } else if (left < 0) {
      if (!rightKnown) {
        right = text.indexOf(quote, expectedStart);
        rightKnown = true;
      }
      if (right < 0) break;
      at = right;
    } else {
      const leftDistance = expectedStart - left;
      if (!rightKnown) {
        const windowLength = leftDistance - 1 + quote.length;
        if (windowLength > 0 && expectedStart < text.length) {
          const offset = text.slice(expectedStart, Math.min(text.length, expectedStart + windowLength)).indexOf(quote);
          if (offset >= 0 && offset < leftDistance) {
            right = expectedStart + offset;
            rightKnown = true;
          }
        }
      }
      if (rightKnown && right >= 0 && right - expectedStart < leftDistance) {
        at = right;
      } else {
        at = left;
        takeLeft = true;
      }
    }
    inspected += 1;
    const end = at + quote.length;
    let prefixMatch = 0;
    while (prefixMatch < prefix.length && at - prefixMatch - 1 >= 0 && text[at - prefixMatch - 1] === prefix[prefix.length - prefixMatch - 1]) prefixMatch += 1;
    let suffixMatch = 0;
    while (suffixMatch < suffix.length && end + suffixMatch < text.length && text[end + suffixMatch] === suffix[suffixMatch]) suffixMatch += 1;
    const score = prefixMatch + suffixMatch;
    const distance = expectedStart >= 0 ? Math.abs(at - expectedStart) : at;
    if (score > bestScore || score === bestScore && distance < bestDistance) {
      best = { start: at, end };
      bestScore = score;
      bestDistance = distance;
    }
    if (score === maxScore) break;
    if (takeLeft) left = left > 0 ? text.lastIndexOf(quote, left - 1) : -1;
    else {
      right = text.indexOf(quote, at + 1);
      rightKnown = true;
    }
  }
  return best;
}
function mergeClientRects(input) {
  const valid = [];
  for (const rect of Array.from(input ?? [])) {
    if (!rect || rect.width <= 0.2 || rect.height <= 0.2) continue;
    valid.push({ left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom, width: rect.width, height: rect.height });
  }
  valid.sort((a, b) => a.top - b.top || a.left - b.left);
  const lines = [];
  for (const rect of valid) {
    const reach = Math.max(2, rect.height * 0.42);
    let low = 0;
    let high = lines.length;
    while (low < high) {
      const middle = low + high >> 1;
      if (lines[middle].top < rect.top - reach) low = middle + 1;
      else high = middle;
    }
    let line;
    for (let index = low; index < lines.length; index += 1) {
      const candidate = lines[index];
      if (Math.abs(candidate.top - rect.top) <= Math.max(2, Math.min(candidate.height, rect.height) * 0.42)) {
        line = candidate;
        break;
      }
    }
    if (line === void 0) {
      lines.push({ top: rect.top, bottom: rect.bottom, height: rect.height, items: [rect] });
    } else {
      line.items.push(rect);
      line.top = Math.min(line.top, rect.top);
      line.bottom = Math.max(line.bottom, rect.bottom);
      line.height = line.bottom - line.top;
    }
  }
  const merged = [];
  for (const line of lines) {
    line.items.sort((a, b) => a.left - b.left);
    let current = null;
    const flush = () => {
      if (current === null) return;
      merged.push({
        left: current.left,
        top: current.top,
        right: current.right,
        bottom: current.bottom,
        width: current.right - current.left,
        height: current.bottom - current.top
      });
    };
    for (const item of line.items) {
      if (current === null) {
        current = { left: item.left, top: line.top, right: item.right, bottom: line.bottom };
      } else if (item.left <= current.right + 4) {
        current.right = Math.max(current.right, item.right);
      } else {
        flush();
        current = { left: item.left, top: line.top, right: item.right, bottom: line.bottom };
      }
    }
    flush();
  }
  return merged;
}
function clearDocumentSelection(doc = globalThis.document) {
  try {
    doc?.getSelection?.()?.removeAllRanges();
  } catch {
  }
}
function prefersReducedMotion() {
  try {
    return globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches === true;
  } catch {
    return false;
  }
}
function isAbsoluteWorkspacePath(path) {
  return typeof path === "string" && (/^\//.test(path) || /^[a-zA-Z]:[\\/]/.test(path));
}
function documentDirectory(path) {
  const cut = Math.max(path.lastIndexOf("/"), path.lastIndexOf("\\")) + 1;
  return cut <= 0 ? "" : path.slice(0, cut);
}
function fileMediaUrl(base, path) {
  if (typeof base !== "string" || typeof path !== "string") return void 0;
  const baseAllowed = /^https?:/i.test(base) || base.startsWith("dsh-app://app/");
  if (!baseAllowed || !isAbsoluteWorkspacePath(path) || /^[/\\]{2}/.test(path) || /[\u0000-\u001f\u007f]/.test(path)) return void 0;
  try {
    return new URL(`api/file?path=${encodeURIComponent(path)}`, base).href;
  } catch {
    return void 0;
  }
}
function markdownImageUrl(base, documentPath, destination) {
  if (typeof destination !== "string" || destination === "") return void 0;
  const suffix = destination.search(/[?#]/);
  let path;
  try {
    path = decodeURIComponent(suffix === -1 ? destination : destination.slice(0, suffix));
  } catch {
    return void 0;
  }
  if (path === "") return void 0;
  const windowsDrive = /^[a-z]:[/\\]/i.test(path);
  if (!windowsDrive && /^[a-z][a-z\d+.-]*:/i.test(path)) return void 0;
  if (!isAbsoluteWorkspacePath(path)) {
    if (typeof documentPath !== "string" || documentPath === "") return void 0;
    path = documentDirectory(documentPath) + path;
  }
  return fileMediaUrl(base, path);
}

// src/client/heading-model.js
var HEADING_SELECTOR = "h1, h2, h3, h4, h5, h6";
var TEX_ANNOTATION_ENCODING = "application/x-tex";
var MATH_DISPLAY_CLASS = "katex-display";
var MATH_ROOT_CLASS = "katex";
var MATH_HTML_CLASS = "katex-html";
var MATH_ML_CLASS = "katex-mathml";
var MATH_ERROR_CLASS = "katex-error";
var STRIPPED_MATH_ATTRIBUTES = /* @__PURE__ */ new Set(["id", "href", "xlink:href", "tabindex"]);
var extractionCache = /* @__PURE__ */ new WeakMap();
var mathHtmlCache = /* @__PURE__ */ new WeakMap();
var modelModes = /* @__PURE__ */ new WeakMap();
function normalizeHeadingText(value) {
  return String(value ?? "").replace(/\s+/g, " ").trim();
}
function headingMathLabel(tex, display = false) {
  const source = normalizeHeadingText(tex);
  if (source === "") return "";
  const delimiter = display === true ? "$$" : "$";
  return `${delimiter}${source}${delimiter}`;
}
function joinHeadingSegments(segments) {
  let raw = "";
  for (const segment of segments ?? []) {
    if (!segment || typeof segment !== "object") continue;
    if (segment.type === "math") raw += headingMathLabel(segment.tex, segment.display === true);
    else raw += String(segment.value ?? "");
  }
  return normalizeHeadingText(raw);
}
function childNodesOf(node) {
  return Array.from(node?.childNodes ?? []);
}
function tagNameOf(element) {
  return String(element?.tagName ?? element?.nodeName ?? "").toUpperCase();
}
function attributeOf(element, name2) {
  return typeof element?.getAttribute === "function" ? element.getAttribute(name2) : null;
}
function hasClass(element, name2) {
  if (!element || element.nodeType !== 1) return false;
  const list = element.classList;
  if (list && typeof list.contains === "function") return list.contains(name2);
  return String(attributeOf(element, "class") ?? "").split(/\s+/).includes(name2);
}
function findTexAnnotation(node) {
  for (const child of childNodesOf(node)) {
    if (child.nodeType !== 1) continue;
    if (tagNameOf(child) === "ANNOTATION" && attributeOf(child, "encoding") === TEX_ANNOTATION_ENCODING) return child;
    const nested = findTexAnnotation(child);
    if (nested !== null) return nested;
  }
  return null;
}
function isDisplayMath(element) {
  for (let node = element; node; node = node.parentElement ?? node.parentNode ?? null) {
    if (hasClass(node, MATH_DISPLAY_CLASS)) return true;
  }
  return false;
}
function findVisualMathText(node) {
  for (const child of childNodesOf(node)) {
    if (child.nodeType !== 1) continue;
    if (hasClass(child, MATH_HTML_CLASS)) return child.textContent ?? "";
    if (hasClass(child, MATH_ML_CLASS)) continue;
    const nested = findVisualMathText(child);
    if (nested !== "") return nested;
  }
  return "";
}
function removeHiddenMathMl(node) {
  for (const child of childNodesOf(node)) {
    if (child.nodeType !== 1) continue;
    if (hasClass(child, MATH_ML_CLASS)) {
      child.parentNode?.removeChild(child);
      continue;
    }
    removeHiddenMathMl(child);
  }
}
function scrubMathAttributes(node) {
  for (const child of childNodesOf(node)) {
    if (child.nodeType !== 1) continue;
    if (typeof child.getAttributeNames === "function") {
      for (const name2 of child.getAttributeNames()) {
        if (STRIPPED_MATH_ATTRIBUTES.has(name2) || /^on/i.test(name2)) child.removeAttribute?.(name2);
      }
    }
    scrubMathAttributes(child);
  }
}
function serializeHeadingMath(element) {
  try {
    if (typeof element.cloneNode !== "function") return "";
    const clone = element.cloneNode(true);
    removeHiddenMathMl(clone);
    scrubMathAttributes(clone);
    return typeof clone.outerHTML === "string" ? clone.outerHTML : "";
  } catch {
    return "";
  }
}
function createCollector(includeHtml, keepMathElement = false) {
  const segments = [];
  const pushText = (value) => {
    const text = String(value ?? "");
    if (text === "") return;
    const last = segments[segments.length - 1];
    if (last?.type === "text") last.value += text;
    else segments.push({ type: "text", value: text });
  };
  const pushMath = (element, display) => {
    const annotation = findTexAnnotation(element);
    const tex = normalizeHeadingText(annotation?.textContent ?? "");
    if (tex === "") return false;
    const segment = { type: "math", tex, display: display === true, html: "" };
    if (includeHtml) segment.html = serializeHeadingMath(element);
    else if (keepMathElement) segment.mathEl = element;
    segments.push(segment);
    return true;
  };
  const visit = (node) => {
    if (!node) return;
    if (node.nodeType === 3) {
      pushText(node.nodeValue);
      return;
    }
    if (node.nodeType !== 1) return;
    if (hasClass(node, MATH_ROOT_CLASS)) {
      if (pushMath(node, isDisplayMath(node))) return;
      pushText(findVisualMathText(node));
      return;
    }
    if (hasClass(node, MATH_ERROR_CLASS)) {
      pushText(node.textContent);
      return;
    }
    for (const child of childNodesOf(node)) visit(child);
  };
  return { segments, visit };
}
function extractHeadingContent(element, options = {}) {
  if (!element) return { text: "", segments: [] };
  const collector = createCollector(options.includeHtml !== false, options.keepMathElement === true);
  for (const child of childNodesOf(element)) collector.visit(child);
  const text = joinHeadingSegments(collector.segments);
  return text === "" ? { text: "", segments: [] } : { text, segments: collector.segments };
}
function headingMathHtml(segment) {
  if (!segment || segment.type !== "math") return "";
  if (typeof segment.html === "string" && segment.html !== "") return segment.html;
  const source = segment.mathEl;
  if (!source || typeof source !== "object") return "";
  let html = mathHtmlCache.get(segment);
  if (html === void 0) {
    html = serializeHeadingMath(source);
    mathHtmlCache.set(segment, html);
  }
  if (html !== "") segment.html = html;
  return html;
}
function plainTextFromHeading(element) {
  return extractHeadingContent(element, { includeHtml: false }).text;
}
function collectHeadingModels(root, previous = null, options = {}) {
  if (!root || typeof root.querySelectorAll !== "function") return [];
  const lazyMathHtml = options.lazyMathHtml === true;
  const priorByElement = /* @__PURE__ */ new Map();
  let sameAsPrevious = Array.isArray(previous);
  if (sameAsPrevious) {
    for (const model of previous) if (model?.el) priorByElement.set(model.el, model);
  }
  const models = [];
  const elements = [...root.querySelectorAll(HEADING_SELECTOR)];
  for (let index = 0; index < elements.length; index += 1) {
    const element = elements[index];
    const level = Number(String(element.tagName ?? "").slice(1));
    const katexCount = (name2) => typeof element.getElementsByClassName === "function" ? element.getElementsByClassName(name2).length : 0;
    const structure = `${katexCount("katex")}:${katexCount("katex-display")}:${katexCount("katex-error")}`;
    const signature = `${level}\0${structure}\0${element.textContent ?? ""}`;
    const cacheKey = `${signature}\0${lazyMathHtml ? "lazy" : "full"}`;
    let extraction = extractionCache.get(element);
    if (extraction === void 0 || extraction.key !== cacheKey) {
      extraction = {
        key: cacheKey,
        ...extractHeadingContent(element, lazyMathHtml ? { includeHtml: false, keepMathElement: true } : void 0)
      };
      extractionCache.set(element, extraction);
    }
    if (extraction.text === "") continue;
    const id = `heading-${index}`;
    const prior = priorByElement.get(element);
    const model = prior && prior.id === id && prior.level === level && prior.text === extraction.text && prior.segments === extraction.segments && modelModes.get(prior) === lazyMathHtml ? prior : { id, level, text: extraction.text, segments: extraction.segments, el: element };
    if (model !== prior) modelModes.set(model, lazyMathHtml);
    models.push(model);
    if (sameAsPrevious && previous[models.length - 1] !== model) sameAsPrevious = false;
  }
  if (sameAsPrevious && models.length === previous.length) return previous;
  return models;
}
function findHeadingPlainTextForRange(root, range, models = null) {
  if (!root || !range) return "";
  if (Array.isArray(models) && models.length > 0) {
    let heading2 = "";
    for (const model of models) {
      const element = model.el;
      if (!element) continue;
      if (element.contains(range.startContainer)) {
        heading2 = model.text;
        break;
      }
      const relation = element.compareDocumentPosition(range.startContainer);
      if ((relation & 4) !== 0) heading2 = model.text;
      else if ((relation & 2) !== 0) break;
    }
    return heading2;
  }
  if (typeof root.querySelectorAll !== "function") return "";
  let heading = "";
  for (const element of root.querySelectorAll(HEADING_SELECTOR)) {
    const text = plainTextFromHeading(element);
    if (text === "") continue;
    if (element.contains(range.startContainer)) {
      heading = text;
      break;
    }
    const relation = element.compareDocumentPosition(range.startContainer);
    if ((relation & 4) !== 0) heading = text;
    else if ((relation & 2) !== 0) break;
  }
  return heading;
}

// src/client/heading-view.jsx
var import_react = __toESM(require("react"), 1);
var import_jsx_runtime = require("react/jsx-runtime");
var cx = (...parts) => parts.filter(Boolean).join(" ");
function fallbackMath(segment) {
  const tex = String(segment.tex ?? "").replace(/\s+/g, " ").trim();
  if (tex === "") return null;
  const delimiter = segment.display === true ? "$$" : "$";
  return `${delimiter}${tex}${delimiter}`;
}
var HeadingContent = (0, import_react.memo)(function HeadingContent2({ heading, srOnly = false }) {
  if (!heading) return null;
  const segments = Array.isArray(heading.segments) && heading.segments.length > 0 ? heading.segments : [{ type: "text", value: heading.text ?? "" }];
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bmr-heading-content", "aria-hidden": "true", children: segments.map((segment, index) => {
      if (segment.type === "text") {
        return segment.value === "" ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.default.Fragment, { children: segment.value }, index);
      }
      const html = typeof segment.html === "string" && segment.html !== "" ? segment.html : headingMathHtml(segment);
      if (html !== "") {
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "span",
          {
            className: cx("bmr-heading-math", segment.display === true && "is-display"),
            "data-bmr-heading-math": "",
            dangerouslySetInnerHTML: { __html: html }
          },
          index
        );
      }
      const fallback = fallbackMath(segment);
      return fallback === null ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bmr-heading-math is-fallback", children: fallback }, index);
    }) }),
    srOnly && heading.text ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bmr-sr-only", children: heading.text }) : null
  ] });
});

// src/client/scroll-metrics.js
function scrollProgress(scrollTop, scrollHeight, clientHeight) {
  const maximum = Math.max(0, scrollHeight - clientHeight);
  if (!(maximum > 0) || !Number.isFinite(scrollTop)) return 0;
  return Math.min(1, Math.max(0, scrollTop / maximum));
}
function progressPercent(ratio) {
  if (!Number.isFinite(ratio)) return 0;
  return Math.round(Math.min(1, Math.max(0, ratio)) * 100);
}
function findActiveHeading(offsets, scrollTop, threshold = 74) {
  if (!Array.isArray(offsets) || offsets.length === 0) return -1;
  const line = scrollTop + threshold;
  let low = 0;
  let high = offsets.length - 1;
  let found = -1;
  while (low <= high) {
    const middle = low + high >> 1;
    if (offsets[middle] <= line) {
      found = middle;
      low = middle + 1;
    } else high = middle - 1;
  }
  return found;
}
function offsetsFromRects(rects, scrollerTop, scrollTop) {
  const offsets = [];
  for (const rect of rects) offsets.push(rect.top - scrollerTop + scrollTop);
  return offsets;
}

// src/client/ui.jsx
var import_react3 = __toESM(require("react"), 1);
var import_react_dom = require("react-dom");

// src/client/icons.jsx
var import_react2 = __toESM(require("react"), 1);
var import_jsx_runtime2 = require("react/jsx-runtime");
function Svg({ size = 16, strokeWidth = 1.75, children, fill = "none", ...rest }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill,
      stroke: "currentColor",
      strokeWidth,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      focusable: "false",
      ...rest,
      children
    }
  );
}
function IconList(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Svg, { ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M8.5 6.5h11M8.5 12h11M8.5 17.5h11" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "4.2", cy: "6.5", r: "1", fill: "currentColor", stroke: "none" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "4.2", cy: "12", r: "1", fill: "currentColor", stroke: "none" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "4.2", cy: "17.5", r: "1", fill: "currentColor", stroke: "none" })
  ] });
}
function IconMinus(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Svg, { ...props, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M5 12h14" }) });
}
function IconPlus(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Svg, { ...props, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M12 5v14M5 12h14" }) });
}
function IconChevronDown(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Svg, { ...props, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M6 9l6 6 6-6" }) });
}
function IconChevronUp(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Svg, { ...props, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M6 15l6-6 6 6" }) });
}
function IconSearch(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Svg, { ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "10.8", cy: "10.8", r: "6.3" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M15.5 15.5L20.5 20.5" })
  ] });
}
function IconHighlighter(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Svg, { ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M4 20l4.4-.9L19 8.5a2.05 2.05 0 0 0-2.9-2.9L5.5 16.2 4 20z" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M13.9 7.8l3.3 3.3M11 20h9" })
  ] });
}
function IconNote(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Svg, { ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M5 4.5h14a1.5 1.5 0 0 1 1.5 1.5v9.5L16 20H5a1.5 1.5 0 0 1-1.5-1.5V6A1.5 1.5 0 0 1 5 4.5z" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M15.5 20v-3.5a1 1 0 0 1 1-1H20M8 9h8M8 13h5" })
  ] });
}
function IconSparkles(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Svg, { ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M12 3.5l1.45 4.05L17.5 9l-4.05 1.45L12 14.5l-1.45-4.05L6.5 9l4.05-1.45L12 3.5z" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M18.5 14.5l.72 2.03 2.03.72-2.03.72-.72 2.03-.72-2.03-2.03-.72 2.03-.72.72-2.03zM5 15.5l.5 1.4 1.4.5-1.4.5L5 19.3l-.5-1.4-1.4-.5 1.4-.5.5-1.4z" })
  ] });
}
function IconClose(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Svg, { ...props, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M6 6l12 12M18 6L6 18" }) });
}
function IconCheck(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Svg, { ...props, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M5 12.6l4.2 4.2L19 7" }) });
}
function IconAlert(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Svg, { ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M12 4.2l9 15.3H3L12 4.2z" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M12 9.5v4.2M12 16.6h.01" })
  ] });
}
function IconTrash(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Svg, { ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M4.5 7h15M9.5 7V4.8h5V7M7 7l.9 12.2h8.2L17 7" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M10.2 10.8v5M13.8 10.8v5" })
  ] });
}
function IconSend(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Svg, { ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M20.5 3.8L3.8 10.6l6.5 2.4 2.4 6.5 7.8-15.7z" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M10.3 13l4.4-4.4" })
  ] });
}
function IconRotateCcw(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Svg, { ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M4.5 11.5a7.7 7.7 0 1 1 2.1 5.6" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M4.2 5.8v5.7h5.6" })
  ] });
}
function IconExport(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Svg, { ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M12 15.5V4.5M8 8l4-4 4 4" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M5 13.5v4A1.5 1.5 0 0 0 6.5 19h11a1.5 1.5 0 0 0 1.5-1.5v-4" })
  ] });
}

// src/client/ui.jsx
var import_jsx_runtime3 = require("react/jsx-runtime");
var cx2 = (...parts) => parts.filter(Boolean).join(" ");
var clamp2 = (value, min, max) => Math.min(max, Math.max(min, value));
function useAnchoredPosition(panelRef, anchor, { width = 340, align = "start", gap = 10, prefer = "below" } = {}) {
  const [position, setPosition] = (0, import_react3.useState)(null);
  (0, import_react3.useLayoutEffect)(() => {
    const element = panelRef.current;
    if (!element || !anchor) return void 0;
    let frame = 0;
    let timer = 0;
    const place = () => {
      const rect = element.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const margin = 12;
      const maxLeft = Math.max(margin, viewportWidth - rect.width - margin);
      let left;
      if (align === "end") left = anchor.right - rect.width;
      else if (align === "center") left = (anchor.left + anchor.right - rect.width) / 2;
      else left = anchor.left;
      left = clamp2(left, margin, maxLeft);
      const maxTop = Math.max(margin, viewportHeight - rect.height - margin);
      let top;
      if (prefer === "above") {
        top = anchor.top - gap - rect.height;
        if (top < margin) top = anchor.bottom + gap;
      } else {
        top = anchor.bottom + gap;
        if (top + rect.height > viewportHeight - margin) {
          const above = anchor.top - gap - rect.height;
          if (above >= margin) top = above;
        }
      }
      top = clamp2(top, margin, maxTop);
      setPosition((previous) => previous && Math.abs(previous.left - left) < 0.5 && Math.abs(previous.top - top) < 0.5 ? previous : { left, top });
    };
    place();
    frame = window.requestAnimationFrame(place);
    timer = window.setTimeout(place, 80);
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(place) : null;
    observer?.observe(element);
    window.addEventListener("resize", place);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      observer?.disconnect();
      window.removeEventListener("resize", place);
    };
  }, [anchor?.left, anchor?.top, anchor?.right, anchor?.bottom, width, align, gap, prefer]);
  return position;
}
function FloatingPanel({ anchor, width = 340, align = "start", gap = 10, prefer = "below", vars, onClose, ariaLabel, className = "", children }) {
  const panelRef = (0, import_react3.useRef)(null);
  const previousFocusRef = (0, import_react3.useRef)(null);
  const position = useAnchoredPosition(panelRef, anchor, { width, align, gap, prefer });
  (0, import_react3.useLayoutEffect)(() => {
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const element = panelRef.current;
    if (!element) return void 0;
    const frame = window.requestAnimationFrame(() => {
      const target = element.querySelector("[data-autofocus]") ?? element;
      if (target && typeof target.focus === "function") {
        try {
          target.focus({ preventScroll: true });
        } catch {
        }
      }
    });
    return () => {
      window.cancelAnimationFrame(frame);
      const previous = previousFocusRef.current;
      if (previous && previous.isConnected && typeof previous.focus === "function") {
        try {
          previous.focus({ preventScroll: true });
        } catch {
        }
      }
    };
  }, []);
  const handleKeyDown = (0, import_react3.useCallback)((event) => {
    if (event.key !== "Tab") return;
    const element = panelRef.current;
    if (!element) return;
    const focusable = [...element.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter((node) => node.getClientRects().length > 0);
    if (focusable.length === 0) {
      event.preventDefault();
      element.focus();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === element)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }, []);
  if (typeof document === "undefined") return null;
  return (0, import_react_dom.createPortal)(
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      "section",
      {
        ref: panelRef,
        className: cx2("bmr-popover", className),
        role: "dialog",
        "aria-modal": "false",
        "aria-label": ariaLabel,
        tabIndex: -1,
        style: {
          ...vars,
          position: "fixed",
          left: position ? position.left : -9999,
          top: position ? position.top : -9999,
          width: `min(${width}px, calc(100vw - 24px))`,
          maxHeight: "calc(100vh - 24px)",
          visibility: position ? "visible" : "hidden",
          zIndex: 1300
        },
        onKeyDown: handleKeyDown,
        children
      }
    ),
    document.body
  );
}
function PanelHeader({ icon, title, meta, onClose, closeLabel, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("header", { className: "bmr-panel-head", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bmr-panel-heading", children: [
      icon ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "bmr-panel-icon", "aria-hidden": "true", children: icon }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h2", { className: "bmr-panel-title", children: title }),
      meta !== void 0 && meta !== null ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "bmr-panel-meta", children: meta }) : null
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bmr-panel-actions", children: [
      children,
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "bmr-iconbtn", "aria-label": closeLabel, title: closeLabel, onClick: onClose, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconClose, { size: 16 }) })
    ] })
  ] });
}
function RangeRow({ id, label, valueText, min, max, step, value, onChange, hint, autofocus }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bmr-field bmr-range-field", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bmr-field-top", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("label", { htmlFor: id, className: "bmr-field-label", children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("output", { htmlFor: id, className: "bmr-field-value", children: valueText })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      "input",
      {
        id,
        type: "range",
        className: "bmr-range",
        min,
        max,
        step,
        value,
        "data-autofocus": autofocus ? "" : void 0,
        "aria-describedby": hint ? `${id}-hint` : void 0,
        onChange: (event) => onChange(Number(event.target.value))
      }
    ),
    hint ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { id: `${id}-hint`, className: "bmr-field-hint", children: hint }) : null
  ] });
}
function ColorSwatches({ value, onSelect, label, large = false, getColorLabel }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: cx2("bmr-swatches", large && "bmr-swatches-large"), role: "group", "aria-label": label, children: HIGHLIGHT_COLORS.map((color) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
    "button",
    {
      type: "button",
      className: cx2("bmr-swatch-btn", large && "bmr-swatch-btn-lg", value === color && "is-active"),
      style: { "--swatch-color": SWATCH_COLORS[color] },
      "aria-label": getColorLabel ? getColorLabel(color) : label ? `${label}: ${color}` : color,
      "aria-pressed": value === color,
      title: getColorLabel ? getColorLabel(color) : color,
      onClick: () => onSelect(color),
      children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "bmr-swatch-dot", "aria-hidden": "true" })
    },
    color
  )) });
}
function SettingsPanel({ settings, onChange, onReset, onClose, t }) {
  const baseId = (0, import_react3.useId)();
  const [hexDraft, setHexDraft] = (0, import_react3.useState)(settings.customBg);
  (0, import_react3.useEffect)(() => {
    setHexDraft(settings.customBg);
  }, [settings.customBg]);
  const previewStack = fontStackFor(settings);
  const commitHex = (0, import_react3.useCallback)((raw) => {
    const normalized = normalizeHex(raw) ?? normalizeHex(settings.customBg) ?? "#F6F1E8";
    setHexDraft(normalized);
    onChange({ theme: "custom", customBg: normalized });
  }, [onChange, settings.customBg]);
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(PanelHeader, { title: t("settings.title"), icon: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "bmr-aa bmr-aa-head", "aria-hidden": "true", children: "Aa" }), onClose, closeLabel: t("close") }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bmr-panel-body bmr-settings-body", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: "bmr-section", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h3", { className: "bmr-section-title", children: t("settings.sectionTypography") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bmr-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("label", { htmlFor: `${baseId}-font`, className: "bmr-field-label", children: t("font.family") }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bmr-select-wrap", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("select", { id: `${baseId}-font`, className: "bmr-select", value: settings.fontFamily, onChange: (event) => onChange({ fontFamily: event.target.value }), children: FONT_OPTIONS.map((option) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: option.id, children: t(option.labelKey) }, option.id)) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconChevronDown, { size: 14 })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "bmr-font-preview", style: { fontFamily: previewStack }, "aria-hidden": "true", children: t("font.preview") }),
          settings.fontFamily === "custom" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bmr-custom-font", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("label", { htmlFor: `${baseId}-customfont`, className: "bmr-field-label", children: t("font.customLabel") }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                id: `${baseId}-customfont`,
                type: "text",
                className: "bmr-text-input",
                value: settings.customFont,
                placeholder: t("font.customPlaceholder"),
                maxLength: 120,
                spellCheck: false,
                autoComplete: "off",
                onChange: (event) => onChange({ customFont: event.target.value })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "bmr-field-hint", children: t("font.customHint") })
          ] }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          RangeRow,
          {
            id: `${baseId}-size`,
            label: t("settings.fontSize"),
            valueText: `${settings.fontSize} ${t("settings.pxUnit")}`,
            min: FONT_SIZE.min,
            max: FONT_SIZE.max,
            step: FONT_SIZE.step,
            value: settings.fontSize,
            autofocus: true,
            onChange: (value) => onChange({ fontSize: value })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          RangeRow,
          {
            id: `${baseId}-line`,
            label: t("settings.lineHeight"),
            valueText: `${settings.lineHeight.toFixed(2)} ${t("settings.timesUnit")}`,
            min: LINE_HEIGHT.min,
            max: LINE_HEIGHT.max,
            step: LINE_HEIGHT.step,
            value: settings.lineHeight,
            onChange: (value) => onChange({ lineHeight: value })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          RangeRow,
          {
            id: `${baseId}-gap`,
            label: t("settings.paragraphGap"),
            valueText: `${settings.paragraphGap} ${t("settings.pxUnit")}`,
            min: PARAGRAPH_GAP.min,
            max: PARAGRAPH_GAP.max,
            step: PARAGRAPH_GAP.step,
            value: settings.paragraphGap,
            onChange: (value) => onChange({ paragraphGap: value })
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: "bmr-section", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h3", { className: "bmr-section-title", children: t("settings.sectionColor") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "bmr-theme-grid", role: "group", "aria-label": t("settings.sectionColor"), children: READING_THEMES.map((theme) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
          "button",
          {
            type: "button",
            className: cx2("bmr-theme-btn", settings.theme === theme.id && "is-active"),
            "aria-pressed": settings.theme === theme.id,
            onClick: () => onChange({ theme: theme.id }),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "bmr-theme-swatch", style: { background: theme.bg, color: theme.fg, borderColor: theme.border }, "aria-hidden": "true", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { style: { background: theme.accent } }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("i", { style: { background: theme.secondary } })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t(theme.labelKey) })
            ]
          },
          theme.id
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: cx2("bmr-custom-color", settings.theme === "custom" && "is-active"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("label", { htmlFor: `${baseId}-color`, className: "bmr-field-label", children: t("theme.customLabel") }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bmr-color-controls", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                id: `${baseId}-color`,
                type: "color",
                className: "bmr-color-input",
                value: normalizeHex(hexDraft) ?? normalizeHex(settings.customBg) ?? "#F6F1E8",
                "aria-label": t("theme.customLabel"),
                onChange: (event) => {
                  const value = normalizeHex(event.target.value) ?? event.target.value.toUpperCase();
                  setHexDraft(value);
                  onChange({ theme: "custom", customBg: value });
                }
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: "bmr-text-input bmr-hex-input",
                value: hexDraft,
                maxLength: 7,
                spellCheck: false,
                "aria-label": t("theme.customLabel"),
                onChange: (event) => {
                  const value = event.target.value;
                  setHexDraft(value);
                  if (/^#[0-9a-fA-F]{6}$/.test(value.trim())) onChange({ theme: "custom", customBg: value.trim().toUpperCase() });
                },
                onBlur: () => commitHex(hexDraft),
                onKeyDown: (event) => {
                  if (event.key === "Enter") {
                    event.currentTarget.blur();
                  }
                }
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: cx2("bmr-chip-btn", settings.theme === "custom" && "is-active"), "aria-pressed": settings.theme === "custom", onClick: () => onChange({ theme: "custom" }), children: t("theme.custom") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "bmr-field-hint", children: t("settings.autoContrast") })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: "bmr-section", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h3", { className: "bmr-section-title", children: t("settings.sectionLayout") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          RangeRow,
          {
            id: `${baseId}-width`,
            label: t("settings.contentWidth"),
            valueText: `${settings.contentWidth} ${t("settings.pxUnit")}`,
            min: CONTENT_WIDTH.min,
            max: CONTENT_WIDTH.max,
            step: CONTENT_WIDTH.step,
            value: settings.contentWidth,
            hint: t("settings.widthHint"),
            onChange: (value) => onChange({ contentWidth: value })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("footer", { className: "bmr-settings-foot", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { type: "button", className: "bmr-btn bmr-btn-ghost", onClick: onReset, children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconRotateCcw, { size: 14 }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t("settings.reset") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "bmr-btn bmr-btn-primary", onClick: onClose, children: t("done") })
    ] })
  ] });
}
function SelectionToolbar({ anchor, vars, t, canAsk, onAnnotate, onAsk }) {
  const barRef = (0, import_react3.useRef)(null);
  const position = useAnchoredPosition(barRef, anchor, { width: 360, align: "center", gap: 10, prefer: "above" });
  if (typeof document === "undefined") return null;
  return (0, import_react_dom.createPortal)(
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
      "div",
      {
        ref: barRef,
        className: "bmr-selbar",
        role: "toolbar",
        "aria-label": t("selection.toolbar"),
        style: {
          ...vars,
          position: "fixed",
          left: position ? position.left : -9999,
          top: position ? position.top : -9999,
          visibility: position ? "visible" : "hidden",
          zIndex: 1400
        },
        onPointerDown: (event) => {
          event.preventDefault();
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            ColorSwatches,
            {
              label: t("ann.colorLabel"),
              getColorLabel: (color) => t("selection.color", { color: t(`color.${color}`) }),
              onSelect: (color) => onAnnotate(color, false)
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "bmr-vr", "aria-hidden": "true" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { type: "button", className: "bmr-selbtn", title: t("selection.note"), onClick: () => onAnnotate("yellow", true), children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconNote, { size: 15 }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t("selection.note") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { type: "button", className: "bmr-selbtn bmr-selbtn-ask", disabled: !canAsk, title: canAsk ? t("selection.ask") : t("ask.unavailable"), onClick: onAsk, children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconSparkles, { size: 15 }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t("selection.ask") })
          ] })
        ]
      }
    ),
    document.body
  );
}
var OutlineItem = (0, import_react3.memo)(function OutlineItem2({ heading, current, autoFocus, onJump }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
    "button",
    {
      type: "button",
      className: cx2("bmr-outline-item", current && "is-current", `bmr-outline-level-${heading.level}`),
      style: { paddingLeft: `${12 + Math.max(0, heading.level - 1) * 13}px` },
      "aria-current": current ? "location" : void 0,
      "data-autofocus": autoFocus ? "" : void 0,
      title: heading.text,
      "aria-label": heading.text,
      onClick: () => onJump(heading),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "bmr-outline-dot", "aria-hidden": "true" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "bmr-outline-text", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(HeadingContent, { heading }) })
      ]
    }
  );
});
var OutlinePanel = (0, import_react3.memo)(function OutlinePanel2({ headings, currentId, onJump, onClose, t }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(PanelHeader, { title: t("outline.label"), meta: headings.length, icon: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconList, { size: 16 }), onClose, closeLabel: t("close") }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "bmr-panel-body bmr-outline-body", children: headings.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bmr-empty", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "bmr-empty-icon", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconList, { size: 24 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "bmr-empty-title", children: t("outline.empty") })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("nav", { className: "bmr-outline", "aria-label": t("outline.aria"), children: headings.map((heading, index) => {
      const current = heading.id === currentId;
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        OutlineItem,
        {
          heading,
          current,
          autoFocus: current || !currentId && index === 0,
          onJump
        },
        heading.id
      );
    }) }) })
  ] });
});
function SearchPanel({ query, count, index, capped, onChange, onNext, onPrev, onClose, t }) {
  const trimmed = query.trim();
  const empty = trimmed === "";
  const hasMatches = count > 0;
  const status = empty ? "" : hasMatches ? `${index + 1} / ${count}${capped ? "+" : ""}` : t("search.none");
  const onKeyDown = (event) => {
    if (event.nativeEvent?.isComposing || event.keyCode === 229) return;
    if (event.key !== "Enter") return;
    event.preventDefault();
    if (!hasMatches) return;
    if (event.shiftKey) onPrev();
    else onNext();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bmr-findbar", role: "search", "aria-label": t("search.label"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "bmr-find-icon", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconSearch, { size: 16 }) }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      "input",
      {
        type: "text",
        className: "bmr-find-input",
        value: query,
        "data-autofocus": "",
        placeholder: t("search.placeholder"),
        "aria-label": t("search.placeholder"),
        maxLength: 120,
        spellCheck: false,
        autoComplete: "off",
        enterKeyHint: "search",
        onChange: (event) => onChange(event.target.value),
        onKeyDown
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: cx2("bmr-find-count", !empty && !hasMatches && "is-empty"), role: "status", "aria-live": "polite", children: status }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bmr-find-nav", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "bmr-iconbtn", "aria-label": t("search.prev"), title: t("search.prev"), disabled: !hasMatches, onClick: onPrev, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconChevronUp, { size: 16 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "bmr-iconbtn", "aria-label": t("search.next"), title: t("search.next"), disabled: !hasMatches, onClick: onNext, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconChevronDown, { size: 16 }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "bmr-iconbtn bmr-find-close", "aria-label": t("search.close"), title: t("search.close"), onClick: onClose, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconClose, { size: 16 }) })
  ] });
}
var NotesPanel = (0, import_react3.memo)(function NotesPanel2({ annotations, resolvedMap, onJump, onDelete, onCopyAll, onClose, t }) {
  const sorted = (0, import_react3.useMemo)(() => [...annotations].sort((a, b) => {
    const aStart = resolvedMap[a.id]?.start ?? Number.MAX_SAFE_INTEGER;
    const bStart = resolvedMap[b.id]?.start ?? Number.MAX_SAFE_INTEGER;
    return aStart - bStart || a.createdAt - b.createdAt;
  }), [annotations, resolvedMap]);
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      PanelHeader,
      {
        title: t("notes.title"),
        meta: annotations.length,
        icon: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconHighlighter, { size: 16 }),
        onClose,
        closeLabel: t("close")
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "bmr-panel-body bmr-notes-body", children: annotations.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bmr-empty", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "bmr-empty-icon", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconNote, { size: 26 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "bmr-empty-title", children: t("notes.emptyTitle") }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "bmr-empty-hint", children: t("notes.emptyHint") })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "bmr-notes-list", children: sorted.map((annotation, index) => {
      const located = Boolean(resolvedMap[annotation.id]);
      const hasNote = annotation.note.trim() !== "";
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bmr-note-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
          "button",
          {
            type: "button",
            className: "bmr-note-main",
            disabled: !located,
            title: located ? void 0 : t("notes.unresolvedHint"),
            "data-autofocus": index === 0 ? "" : void 0,
            onClick: () => onJump(annotation.id),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "bmr-note-stripe", style: { background: PIN_COLORS[annotation.color] }, "aria-hidden": "true" }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "bmr-note-content", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: cx2("bmr-note-quote", !hasNote && "is-single"), children: `\u201C${annotation.quote.trim()}\u201D` }),
                hasNote ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "bmr-note-text", children: annotation.note.trim() }) : null,
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "bmr-note-meta", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: annotation.heading || t("notes.noHeading") }),
                  !located ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "bmr-note-missing", children: t("notes.unresolved") }) : null
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "button",
          {
            type: "button",
            className: "bmr-iconbtn bmr-note-delete",
            "aria-label": t("notes.delete"),
            title: t("notes.delete"),
            onClick: () => onDelete(annotation.id),
            children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconTrash, { size: 14 })
          }
        )
      ] }, annotation.id);
    }) }) }),
    annotations.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("footer", { className: "bmr-panel-foot", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { type: "button", className: "bmr-btn bmr-btn-ghost", onClick: onCopyAll, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconExport, { size: 14 }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t("notes.copyAll") })
    ] }) }) : null
  ] });
});
function AnnotationCard({ annotation, canAsk, saveState = "saved", onChange, onClose, onAsk, onDelete, t }) {
  const inputId = (0, import_react3.useId)();
  const saveFailed = saveState === "failed";
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      PanelHeader,
      {
        title: t("ann.title"),
        icon: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "bmr-title-dot", style: { background: PIN_COLORS[annotation.color] }, "aria-hidden": "true" }),
        onClose,
        closeLabel: t("close")
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bmr-panel-body bmr-ann-body", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bmr-ann-quote-wrap", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "bmr-mini-label", children: t("ann.quoteLabel") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("blockquote", { className: "bmr-ann-quote", children: annotation.quote })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bmr-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "bmr-field-label", children: t("ann.colorLabel") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ColorSwatches, { large: true, label: t("ann.colorLabel"), getColorLabel: (color) => t(`color.${color}`), value: annotation.color, onSelect: (color) => onChange({ color }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("label", { htmlFor: inputId, className: "bmr-sr-only", children: t("ann.title") }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "textarea",
        {
          id: inputId,
          className: "bmr-textarea",
          rows: 4,
          maxLength: MAX_NOTE_LENGTH,
          value: annotation.note,
          placeholder: t("ann.notePlaceholder"),
          "data-autofocus": "",
          onChange: (event) => onChange({ note: event.target.value }),
          onKeyDown: (event) => {
            if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
              event.preventDefault();
              onClose();
            }
          }
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("footer", { className: "bmr-ann-foot", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { type: "button", className: "bmr-btn bmr-btn-danger", onClick: () => onDelete(annotation.id), children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconTrash, { size: 14 }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t("ann.delete") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bmr-ann-foot-end", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: cx2("bmr-autosave", saveFailed && "is-error"), role: "status", "aria-live": "polite", children: [
          saveFailed ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconAlert, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconCheck, { size: 12 }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: saveFailed ? t("ann.saveFailed") : t("ann.saved") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { type: "button", className: "bmr-btn bmr-btn-ghost", disabled: !canAsk, title: canAsk ? void 0 : t("ask.unavailable"), onClick: () => onAsk(annotation), children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconSparkles, { size: 14 }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t("ann.ask") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "bmr-btn bmr-btn-primary", onClick: onClose, children: t("done") })
      ] })
    ] })
  ] });
}
function AskPanel({ payload, draft, hasAttachments = false, canAsk, onSubmit, onClose, t }) {
  const [question, setQuestion] = (0, import_react3.useState)(payload.defaultQuestion ?? t("ask.defaultQuestion"));
  const [touched, setTouched] = (0, import_react3.useState)(false);
  const textareaRef = (0, import_react3.useRef)(null);
  const hasText = typeof draft === "string" && draft.trim() !== "";
  const hasDraft = hasText || hasAttachments;
  const empty = question.trim() === "";
  const submit = (0, import_react3.useCallback)(() => {
    setTouched(true);
    if (empty || !canAsk) return;
    onSubmit(question.trim(), { hasExistingText: hasText, hasContent: hasDraft });
  }, [canAsk, empty, hasDraft, hasText, onSubmit, question]);
  const onKeyDown = (0, import_react3.useCallback)((event) => {
    if (event.key !== "Enter" || event.shiftKey) return;
    if (event.nativeEvent?.isComposing || event.keyCode === 229) return;
    event.preventDefault();
    submit();
  }, [submit]);
  const choosePrompt = (0, import_react3.useCallback)((prompt) => {
    setQuestion(prompt);
    setTouched(false);
    window.requestAnimationFrame(() => {
      const area = textareaRef.current;
      if (area) {
        area.focus();
        area.setSelectionRange(prompt.length, prompt.length);
      }
    });
  }, []);
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(PanelHeader, { title: t("ask.title"), icon: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconSparkles, { size: 16 }), onClose, closeLabel: t("close") }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bmr-panel-body bmr-ask-body", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bmr-ask-excerpt", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bmr-ask-excerpt-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "bmr-mini-label", children: t("ask.excerptLabel") }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "bmr-ask-context", title: payload.heading || payload.fileName, children: payload.heading || payload.fileName })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("blockquote", { className: "bmr-ask-quote", children: payload.quote }),
        payload.note && payload.note.trim() !== "" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "bmr-ask-note", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t("ask.notePrefix") }),
          payload.note.trim()
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "bmr-ask-chips", role: "group", "aria-label": t("ask.questionLabel"), children: QUICK_PROMPTS.map((item) => {
        const prompt = t(item.promptKey);
        const active = question === prompt;
        return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "button",
          {
            type: "button",
            className: cx2("bmr-chip-btn", active && "is-active"),
            "aria-pressed": active,
            onClick: () => choosePrompt(prompt),
            children: t(item.labelKey)
          },
          item.id
        );
      }) }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("label", { htmlFor: "bmr-ask-question", className: "bmr-sr-only", children: t("ask.questionLabel") }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "textarea",
        {
          id: "bmr-ask-question",
          ref: textareaRef,
          className: "bmr-textarea bmr-ask-input",
          rows: 4,
          maxLength: 2e3,
          value: question,
          placeholder: t("ask.placeholder"),
          "data-autofocus": "",
          onChange: (event) => {
            setQuestion(event.target.value);
            setTouched(false);
          },
          onKeyDown
        }
      ),
      !canAsk ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "bmr-callout bmr-callout-warn", role: "status", children: t("ask.unavailable") }) : null,
      canAsk && hasDraft ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bmr-callout", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("strong", { children: hasText ? t("ask.draftPresent") : t("ask.attachmentPresent") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t("ask.draftHint") })
      ] }) : null
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("footer", { className: "bmr-ask-foot", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: cx2("bmr-ask-hint", touched && empty && "is-error"), children: touched && empty ? t("ask.emptyQuestion") : hasDraft ? t("ask.hintAppend") : t("ask.hintSend") }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bmr-ask-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "bmr-btn bmr-btn-ghost", onClick: onClose, children: t("cancel") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { type: "button", className: "bmr-btn bmr-btn-primary", disabled: empty || !canAsk, onClick: submit, children: [
          hasDraft ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconPlus, { size: 14 }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconSend, { size: 14 }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: hasDraft ? t("ask.append") : t("ask.send") })
        ] })
      ] })
    ] })
  ] });
}
function Toast({ toast, vars }) {
  if (typeof document === "undefined" || !toast) return null;
  return (0, import_react_dom.createPortal)(
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bmr-toast", role: "status", "aria-live": "polite", style: { ...vars, zIndex: 1600 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "bmr-toast-dot", "aria-hidden": "true" }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "bmr-toast-text", children: toast.text }),
      toast.action ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "bmr-toast-action", onClick: () => {
        toast.action.onClick();
      }, children: toast.action.label }) : null
    ] }),
    document.body
  );
}

// src/client/reader.jsx
var import_jsx_runtime4 = require("react/jsx-runtime");
var cx3 = (...parts) => parts.filter(Boolean).join(" ");
var cssHighlightsSupported = typeof CSS !== "undefined" && Boolean(CSS.highlights) && typeof Highlight === "function";
var STREAMING_REFRESH_MS = 200;
var DOM_SETTLE_MS = 120;
var STATS_STREAMING_DELAY_MS = 320;
var CONTENT_BURST_WINDOW_MS = 500;
var SCROLL_IDLE_COMMIT_MS = 140;
var EXCLUDED_MUTATION_SELECTOR = ".katex-mathml, [data-text-interaction-exclude], button, svg, script, style, noscript, template, [hidden]";
var EMPTY_STATS = Object.freeze({ units: 0, minutes: 0, cjk: 0, words: 0 });
function makeHighlight(ranges, priority) {
  const highlight = new Highlight(...ranges);
  try {
    highlight.priority = priority;
  } catch {
  }
  return highlight;
}
function rectSnapshot(rect) {
  return { left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom, width: rect.width, height: rect.height };
}
function sameGeometry(previous, next) {
  const previousKeys = Object.keys(previous);
  const nextKeys = Object.keys(next);
  if (previousKeys.length !== nextKeys.length) return false;
  for (const key of nextKeys) {
    const a = previous[key];
    const b = next[key];
    if (!a || !b || a.start !== b.start || a.end !== b.end || a.rects.length !== b.rects.length) return false;
    for (let index = 0; index < a.rects.length; index += 1) {
      const ra = a.rects[index];
      const rb = b.rects[index];
      if (Math.abs(ra.x - rb.x) > 0.6 || Math.abs(ra.y - rb.y) > 0.6 || Math.abs(ra.w - rb.w) > 0.6 || Math.abs(ra.h - rb.h) > 0.6) return false;
    }
  }
  return true;
}
function AskPanelWithInput({ useInput, ...props }) {
  const draft = useInput((state) => state.draft);
  const attachmentCount = useInput((state) => state.attachmentIds?.length ?? 0);
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(AskPanel, { ...props, draft, hasAttachments: attachmentCount > 0 });
}
function AskPanelLive(props) {
  if (typeof props.useInput === "function") return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(AskPanelWithInput, { ...props });
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(AskPanel, { ...props, draft: "", hasAttachments: false });
}
var READER_PROP_KEYS = ["content", "resourceAddress", "t", "useResource", "useInput", "inputActions", "useSession"];
function readerPropsEqual(previous, next) {
  for (const key of READER_PROP_KEYS) {
    if (!Object.is(previous[key], next[key])) return false;
  }
  return true;
}
function BetterMarkdownReaderView(props) {
  const { content, resourceAddress, t, useResource, useInput, inputActions, useSession } = props;
  const resource = typeof useResource === "function" ? useResource(resourceAddress) : void 0;
  const absolutePath = resource?.value?.absolutePath;
  const docKey = getDocKey(absolutePath, resourceAddress);
  const fileName = fileNameOf(absolutePath ?? resourceAddress ?? "") || t("doc.untitled");
  const [settings, setSettings] = (0, import_react4.useState)(loadSettings);
  const settingsRef = (0, import_react4.useRef)(settings);
  settingsRef.current = settings;
  const [toast, setToast] = (0, import_react4.useState)(null);
  const toastTimer = (0, import_react4.useRef)(0);
  const toastSeq = (0, import_react4.useRef)(0);
  const overlaySeq = (0, import_react4.useRef)(0);
  const jumpTimer = (0, import_react4.useRef)(0);
  const instanceId = (0, import_react4.useId)();
  const highlightPrefix = (0, import_react4.useMemo)(() => `bmr-hl-${instanceId.replace(/[^a-zA-Z0-9_-]/g, "")}`, [instanceId]);
  const showToast = (0, import_react4.useCallback)((text2, action) => {
    window.clearTimeout(toastTimer.current);
    const id = ++toastSeq.current;
    setToast({ id, text: text2, action });
    toastTimer.current = window.setTimeout(() => {
      setToast((current) => current && current.id === id ? null : current);
    }, action ? 6e3 : 3200);
  }, []);
  (0, import_react4.useEffect)(() => () => {
    window.clearTimeout(toastTimer.current);
    window.clearTimeout(jumpTimer.current);
    window.clearTimeout(headingTimerRef.current);
    window.clearTimeout(derivedTimerRef.current);
    window.clearTimeout(burstSettleTimerRef.current);
    if (derivedRafRef.current) window.cancelAnimationFrame(derivedRafRef.current);
  }, []);
  const updateSettings = (0, import_react4.useCallback)((patch) => {
    const next = normalizeSettings({ ...settingsRef.current, ...patch });
    settingsRef.current = next;
    setSettings(next);
    if (!saveSettings(next)) showToast(t("settings.saveFailed"));
  }, [showToast, t]);
  const resetSettings = (0, import_react4.useCallback)(() => {
    const next = defaultSettings();
    settingsRef.current = next;
    setSettings(next);
    showToast(saveSettings(next) ? t("settings.resetDone") : t("settings.saveFailed"));
  }, [showToast, t]);
  const palette = (0, import_react4.useMemo)(() => paletteFor(settings), [settings.theme, settings.customBg]);
  const cssVars = (0, import_react4.useMemo)(() => buildCssVars(palette, settings), [palette, settings]);
  const inputPlain = typeof useInput === "function" ? useInput((state) => state.phase === void 0 || state.phase === "plain") : true;
  const sessionWritable = typeof useSession === "function" ? useSession((state) => !state.removed && (state.subagent === null || state.subagent.address?.mode === "continuable")) : false;
  const inputActionsReady = inputActions !== void 0 && inputActions !== null && typeof inputActions.insertText === "function" && typeof inputActions.captureInsertion === "function" && typeof inputActions.submit === "function";
  const canAsk = sessionWritable && inputActionsReady && inputPlain;
  const inputActionsRef = (0, import_react4.useRef)(inputActions);
  inputActionsRef.current = inputActions;
  const rootRef = (0, import_react4.useRef)(null);
  const articleRef = (0, import_react4.useRef)(null);
  const markdownRef = (0, import_react4.useRef)(null);
  const scrollerRef = (0, import_react4.useRef)(null);
  const searchButtonRef = (0, import_react4.useRef)(null);
  const readerActiveRef = (0, import_react4.useRef)(false);
  const previousDocRef = (0, import_react4.useRef)({ key: docKey, address: resourceAddress });
  const progressRef = (0, import_react4.useRef)(null);
  const progressFillRef = (0, import_react4.useRef)(null);
  const progressRatioRef = (0, import_react4.useRef)(0);
  const progressPercentRef = (0, import_react4.useRef)(0);
  const textIndexRef = (0, import_react4.useRef)(null);
  const bodyTextRef = (0, import_react4.useRef)("");
  const streamingRef = (0, import_react4.useRef)(false);
  const renderedTextRef = (0, import_react4.useRef)("");
  const searchOpenRef = (0, import_react4.useRef)(false);
  const headingOffsetsRef = (0, import_react4.useRef)(null);
  const headingOffsetElementsRef = (0, import_react4.useRef)(null);
  const headingScrollerRef = (0, import_react4.useRef)(null);
  const headingLayoutDirtyRef = (0, import_react4.useRef)(true);
  const headingTimerRef = (0, import_react4.useRef)(0);
  const headingLastRunRef = (0, import_react4.useRef)(0);
  const derivedRafRef = (0, import_react4.useRef)(0);
  const derivedTimerRef = (0, import_react4.useRef)(0);
  const derivedLastRunRef = (0, import_react4.useRef)(0);
  const observedWidthsRef = (0, import_react4.useRef)({});
  const currentHeadingIdRef = (0, import_react4.useRef)(null);
  const pendingHeadingIdRef = (0, import_react4.useRef)(void 0);
  const scrollActiveRef = (0, import_react4.useRef)(false);
  const scrollLastAtRef = (0, import_react4.useRef)(0);
  const scrollIdleTimerRef = (0, import_react4.useRef)(0);
  const layoutRefreshRef = (0, import_react4.useRef)(null);
  const burstSettleTimerRef = (0, import_react4.useRef)(0);
  const contentRapidRef = (0, import_react4.useRef)(false);
  const layoutReadyRef = (0, import_react4.useRef)(false);
  const statsLayoutReadyRef = (0, import_react4.useRef)(false);
  const lastBodyTextRef = (0, import_react4.useRef)("");
  const lastBodyDocRef = (0, import_react4.useRef)("");
  const lastBodyChangeAtRef = (0, import_react4.useRef)(0);
  const [annotationState, setAnnotationState] = (0, import_react4.useState)(() => ({ key: docKey, list: loadAnnotations(docKey) }));
  const annotations = annotationState.key === docKey ? annotationState.list : [];
  const annotationsRef = (0, import_react4.useRef)(annotations);
  annotationsRef.current = annotations;
  const annotationsDirtyRef = (0, import_react4.useRef)(false);
  const [geometry, setGeometry] = (0, import_react4.useState)({});
  const geometryRef = (0, import_react4.useRef)({});
  const [selection, setSelection] = (0, import_react4.useState)(null);
  const selectionRef = (0, import_react4.useRef)(selection);
  selectionRef.current = selection;
  const [overlay, setOverlay] = (0, import_react4.useState)(null);
  const searchOpen = overlay?.type === "search";
  const [headings, setHeadings] = (0, import_react4.useState)([]);
  const headingsRef = (0, import_react4.useRef)([]);
  headingsRef.current = headings;
  const [currentHeadingId, setCurrentHeadingId] = (0, import_react4.useState)(null);
  const [annotationSaveState, setAnnotationSaveState] = (0, import_react4.useState)("saved");
  const [renderedText, setRenderedText] = (0, import_react4.useState)("");
  const [textEpoch, setTextEpoch] = (0, import_react4.useState)(0);
  const [statsState, setStatsState] = (0, import_react4.useState)({ source: "", value: EMPTY_STATS });
  const [searchQuery, setSearchQuery] = (0, import_react4.useState)("");
  const [searchIndex, setSearchIndex] = (0, import_react4.useState)(0);
  (0, import_react4.useEffect)(() => {
    const previous = previousDocRef.current;
    previousDocRef.current = { key: docKey, address: resourceAddress };
    if (previous.key === docKey) return;
    const loaded = loadAnnotations(docKey);
    const resolved = resolveAnnotationMigration({
      previousKey: previous.key,
      previousResourceAddress: previous.address,
      nextKey: docKey,
      nextResourceAddress: resourceAddress,
      currentList: annotationsRef.current,
      loadedList: loaded
    });
    annotationsDirtyRef.current = resolved.migrated;
    setAnnotationSaveState("saved");
    setAnnotationState((current) => current.key === docKey ? current : { key: docKey, list: resolved.list });
  }, [docKey, resourceAddress]);
  (0, import_react4.useEffect)(() => {
    if (annotationState.key !== docKey || !annotationsDirtyRef.current) return;
    const saved = saveAnnotations(docKey, annotationState.list);
    annotationsDirtyRef.current = false;
    setAnnotationSaveState(saved ? "saved" : "failed");
  }, [annotationState, docKey]);
  (0, import_react4.useLayoutEffect)(() => {
    setOverlay(null);
    setSelection(null);
    setCurrentHeadingId(null);
    currentHeadingIdRef.current = null;
    setSearchQuery("");
    setSearchIndex(0);
    setRenderedText("");
    renderedTextRef.current = "";
    searchOpenRef.current = false;
    textIndexRef.current = null;
    geometryRef.current = {};
    setGeometry((previous) => Object.keys(previous).length === 0 ? previous : {});
    headingsRef.current = [];
    setHeadings((previous) => previous.length === 0 ? previous : []);
    headingOffsetsRef.current = null;
    headingOffsetElementsRef.current = null;
    headingScrollerRef.current = null;
    headingLayoutDirtyRef.current = true;
    observedWidthsRef.current = {};
    window.clearTimeout(headingTimerRef.current);
    headingTimerRef.current = 0;
    window.clearTimeout(derivedTimerRef.current);
    derivedTimerRef.current = 0;
    window.clearTimeout(burstSettleTimerRef.current);
    burstSettleTimerRef.current = 0;
    window.clearTimeout(scrollIdleTimerRef.current);
    scrollIdleTimerRef.current = 0;
    scrollActiveRef.current = false;
    scrollLastAtRef.current = 0;
    pendingHeadingIdRef.current = void 0;
    if (derivedRafRef.current) window.cancelAnimationFrame(derivedRafRef.current);
    derivedRafRef.current = 0;
    progressRatioRef.current = 0;
    progressPercentRef.current = 0;
    layoutReadyRef.current = false;
    statsLayoutReadyRef.current = false;
    if (progressFillRef.current) progressFillRef.current.style.transform = "scaleX(0)";
    progressRef.current?.setAttribute("aria-valuenow", "0");
    window.clearTimeout(jumpTimer.current);
  }, [resourceAddress]);
  const commitAnnotations = (0, import_react4.useCallback)((updater) => {
    annotationsDirtyRef.current = true;
    setAnnotationState((previous) => {
      if (previous.key !== docKey) return previous;
      const list = typeof updater === "function" ? updater(previous.list) : updater;
      return { key: previous.key, list };
    });
  }, [docKey]);
  const updateAnnotation = (0, import_react4.useCallback)((id, patch) => {
    commitAnnotations((list) => list.map((annotation) => annotation.id === id ? { ...annotation, ...patch, updatedAt: Date.now() } : annotation));
  }, [commitAnnotations]);
  const deleteAnnotation = (0, import_react4.useCallback)((id) => {
    const current = annotationsRef.current;
    const index = current.findIndex((annotation) => annotation.id === id);
    if (index < 0) return;
    const removed = current[index];
    const next = [...current.slice(0, index), ...current.slice(index + 1)];
    commitAnnotations(next);
    setOverlay((previous) => previous?.type === "annotation" && previous.annotationId === id ? null : previous);
    showToast(t("notes.deleted"), {
      label: t("undo"),
      onClick: () => {
        const latest = annotationsRef.current;
        if (latest.some((annotation) => annotation.id === removed.id)) return;
        const restored = [...latest];
        restored.splice(Math.min(index, restored.length), 0, removed);
        commitAnnotations(restored);
        showToast(t("notes.restored"));
      }
    });
  }, [commitAnnotations, showToast, t]);
  const text = content?.kind === "text" ? content.text : "";
  const streaming = content?.kind === "text" ? !content.eof : false;
  const split = (0, import_react4.useMemo)(() => splitFrontmatter(text), [text]);
  const frontmatterRows = (0, import_react4.useMemo)(() => split ? parseFrontmatterRows(split.source) : [], [split]);
  const bodyText = split ? split.body : text;
  const settledBodyText = streaming ? null : bodyText;
  bodyTextRef.current = bodyText;
  streamingRef.current = streaming;
  const stats = statsState.source === bodyText ? statsState.value : EMPTY_STATS;
  const statsPending = statsState.source !== bodyText && bodyText.trim() !== "";
  const showDocMeta = stats.units > 0 || annotations.length > 0 || statsPending;
  const pathImages = (0, import_react4.useMemo)(() => ({
    resolve: (value) => markdownImageUrl(document.baseURI, absolutePath, value)
  }), [absolutePath]);
  const labels = (0, import_react4.useMemo)(() => ({
    code: {
      copyLabel: t("md.copy"),
      copiedLabel: t("md.copied"),
      toolbarLabels: { codeLabel: t("md.codeTitle"), wrapLabel: t("md.wrap"), unwrapLabel: t("md.unwrap") }
    },
    footnotes: t("md.footnotes")
  }), [t]);
  (0, import_react4.useEffect)(() => {
    if (!contentRapidRef.current || bodyText.trim() === "") return void 0;
    const timer = window.setTimeout(() => {
      const value = countReadingStats(bodyText);
      setStatsState((previous) => previous.source === bodyText && previous.value.units === value.units && previous.value.minutes === value.minutes && previous.value.cjk === value.cjk && previous.value.words === value.words ? previous : { source: bodyText, value });
    }, STATS_STREAMING_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [bodyText, streaming]);
  const getTextIndex = (0, import_react4.useCallback)(() => {
    const root = markdownRef.current;
    if (!root) return null;
    const cached = textIndexRef.current;
    const text2 = bodyTextRef.current;
    if (cached && cached.root === root && cached.text === text2) return cached.index;
    const index = buildTextIndex(root);
    textIndexRef.current = { root, text: text2, index };
    return index;
  }, []);
  const commitHeading = (0, import_react4.useCallback)((next) => {
    window.clearTimeout(scrollIdleTimerRef.current);
    scrollIdleTimerRef.current = 0;
    pendingHeadingIdRef.current = void 0;
    if (currentHeadingIdRef.current === next) return;
    currentHeadingIdRef.current = next;
    setCurrentHeadingId(next);
  }, []);
  const applyActiveHeading = (0, import_react4.useCallback)((next) => {
    if (scrollActiveRef.current) {
      const now = typeof performance !== "undefined" ? performance.now() : Date.now();
      if (now - scrollLastAtRef.current < SCROLL_IDLE_COMMIT_MS) {
        pendingHeadingIdRef.current = next === currentHeadingIdRef.current ? void 0 : next;
        return;
      }
    }
    commitHeading(next);
  }, [commitHeading]);
  const recomputeScrollState = (0, import_react4.useCallback)(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const ratio = scrollProgress(scroller.scrollTop, scroller.scrollHeight, scroller.clientHeight);
    if (progressFillRef.current && progressRatioRef.current !== ratio) {
      progressRatioRef.current = ratio;
      progressFillRef.current.style.transform = `scaleX(${ratio})`;
    }
    const percent = progressPercent(ratio);
    if (progressRef.current && progressPercentRef.current !== percent) {
      progressPercentRef.current = percent;
      progressRef.current.setAttribute("aria-valuenow", String(percent));
    }
    const list = headingsRef.current;
    if (list.length === 0) {
      applyActiveHeading(null);
      return;
    }
    let offsets = headingOffsetsRef.current;
    let elements = headingOffsetElementsRef.current;
    let needsMeasure = true;
    if (offsets && elements && !headingLayoutDirtyRef.current && headingScrollerRef.current === scroller) {
      const prefix = Math.min(elements.length, list.length);
      let samePrefix = true;
      for (let index = 0; index < prefix; index += 1) {
        if (elements[index] !== list[index].el) {
          samePrefix = false;
          break;
        }
      }
      if (samePrefix && elements.length === list.length) {
        needsMeasure = false;
      } else if (samePrefix && elements.length < list.length) {
        const measured = elements.length;
        const nextOffsets = offsets.slice();
        const nextElements = elements.slice();
        const scrollerRect = scroller.getBoundingClientRect();
        for (let index = measured; index < list.length; index += 1) {
          const headingRect = list[index].el.getBoundingClientRect();
          nextOffsets.push(headingRect.top - scrollerRect.top + scroller.scrollTop);
          nextElements.push(list[index].el);
        }
        offsets = nextOffsets;
        elements = nextElements;
        headingOffsetsRef.current = offsets;
        headingOffsetElementsRef.current = elements;
        headingScrollerRef.current = scroller;
        headingLayoutDirtyRef.current = false;
        needsMeasure = false;
      }
    }
    if (needsMeasure) {
      const scrollerRect = scroller.getBoundingClientRect();
      const headingElements = list.map((heading) => heading.el);
      const headingRects = headingElements.map((element) => element.getBoundingClientRect());
      offsets = offsetsFromRects(headingRects, scrollerRect.top, scroller.scrollTop);
      headingOffsetsRef.current = offsets;
      headingOffsetElementsRef.current = headingElements;
      headingScrollerRef.current = scroller;
      headingLayoutDirtyRef.current = false;
    }
    const found = findActiveHeading(offsets, scroller.scrollTop, 74);
    applyActiveHeading(found < 0 ? list[0].id : list[found].id);
  }, [applyActiveHeading]);
  const flushHeadings = (0, import_react4.useCallback)(() => {
    window.clearTimeout(headingTimerRef.current);
    headingTimerRef.current = 0;
    headingLastRunRef.current = typeof performance !== "undefined" ? performance.now() : Date.now();
    const root = markdownRef.current;
    if (!root) return;
    const previous = headingsRef.current;
    const next = collectHeadingModels(root, previous, { lazyMathHtml: true });
    if (next === previous) return;
    if (streamingRef.current || contentRapidRef.current) {
      const shared = Math.min(previous.length, next.length);
      for (let index = 0; index < shared; index += 1) {
        if (previous[index] !== next[index] && index < next.length - 1) {
          headingLayoutDirtyRef.current = true;
          break;
        }
      }
      if (previous.length > next.length) headingLayoutDirtyRef.current = true;
    }
    headingsRef.current = next;
    setHeadings(next);
  }, []);
  const scheduleHeadingCollection = (0, import_react4.useCallback)((immediate) => {
    if (headingTimerRef.current) {
      if (!immediate) return;
      window.clearTimeout(headingTimerRef.current);
      headingTimerRef.current = 0;
    }
    const now = typeof performance !== "undefined" ? performance.now() : Date.now();
    const delay = immediate ? 0 : Math.max(0, STREAMING_REFRESH_MS - (now - headingLastRunRef.current));
    headingTimerRef.current = window.setTimeout(flushHeadings, delay);
  }, [flushHeadings]);
  (0, import_react4.useLayoutEffect)(() => {
    const now = typeof performance !== "undefined" ? performance.now() : Date.now();
    const doc = resourceAddress ?? "";
    const docChanged = lastBodyDocRef.current !== doc;
    const textChanged = lastBodyTextRef.current !== bodyText;
    const rapid = streaming || !docChanged && textChanged && lastBodyChangeAtRef.current > 0 && now - lastBodyChangeAtRef.current < CONTENT_BURST_WINDOW_MS;
    if (docChanged || textChanged) {
      lastBodyDocRef.current = doc;
      lastBodyTextRef.current = bodyText;
      lastBodyChangeAtRef.current = now;
    }
    contentRapidRef.current = rapid;
    if (!rapid) {
      window.clearTimeout(burstSettleTimerRef.current);
      burstSettleTimerRef.current = 0;
      flushHeadings();
      if (bodyText.trim() === "") {
        setStatsState((previous) => previous.source === bodyText ? previous : { source: bodyText, value: EMPTY_STATS });
      } else {
        const value = countReadingStats(bodyText);
        setStatsState((previous) => previous.source === bodyText && previous.value.units === value.units && previous.value.minutes === value.minutes && previous.value.cjk === value.cjk && previous.value.words === value.words ? previous : { source: bodyText, value });
      }
    } else {
      window.clearTimeout(burstSettleTimerRef.current);
      burstSettleTimerRef.current = window.setTimeout(() => {
        burstSettleTimerRef.current = 0;
        contentRapidRef.current = false;
        headingLayoutDirtyRef.current = true;
        recomputeScrollState();
      }, CONTENT_BURST_WINDOW_MS);
    }
  }, [bodyText, streaming, resourceAddress, flushHeadings, recomputeScrollState]);
  (0, import_react4.useEffect)(() => {
    if (contentRapidRef.current) scheduleHeadingCollection(false);
  }, [bodyText, streaming, resourceAddress, scheduleHeadingCollection]);
  (0, import_react4.useEffect)(() => {
    const root = rootRef.current;
    if (!root) return void 0;
    const scroller = root.closest("[data-textpreview-body]") ?? root;
    const markdown = markdownRef.current;
    scrollerRef.current = scroller;
    let raf = 0;
    let disposed = false;
    let firstResize = true;
    const run = () => {
      raf = 0;
      recomputeScrollState();
    };
    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(run);
    };
    const finishScroll = () => {
      window.clearTimeout(scrollIdleTimerRef.current);
      scrollIdleTimerRef.current = 0;
      if (!scrollActiveRef.current) return;
      scrollActiveRef.current = false;
      recomputeScrollState();
    };
    const onScroll = () => {
      if (selectionRef.current !== null) setSelection(null);
      scrollLastAtRef.current = typeof performance !== "undefined" ? performance.now() : Date.now();
      scrollActiveRef.current = true;
      window.clearTimeout(scrollIdleTimerRef.current);
      scrollIdleTimerRef.current = window.setTimeout(finishScroll, SCROLL_IDLE_COMMIT_MS);
      schedule();
    };
    const invalidateLayout = () => {
      headingLayoutDirtyRef.current = true;
      layoutRefreshRef.current?.();
      schedule();
    };
    const onResize = (entries) => {
      let dirty = false;
      let sawKnownWidth = true;
      for (const entry of entries) {
        const width = entry.contentRect?.width ?? 0;
        const key = entry.target === markdown ? "markdown" : "scroller";
        const previousWidth = observedWidthsRef.current[key];
        if (previousWidth === void 0) {
          observedWidthsRef.current[key] = width;
          sawKnownWidth = false;
        } else if (Math.abs(previousWidth - width) > 0.5) {
          observedWidthsRef.current[key] = width;
          dirty = true;
        }
      }
      if (!dirty && !firstResize && sawKnownWidth && !(streamingRef.current || contentRapidRef.current)) dirty = true;
      firstResize = false;
      if (dirty) {
        headingLayoutDirtyRef.current = true;
        layoutRefreshRef.current?.();
      }
      schedule();
    };
    const onMediaLoad = (event) => {
      if (event.target?.tagName === "IMG") invalidateLayout();
    };
    scroller.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", invalidateLayout);
    if (markdown) markdown.addEventListener("load", onMediaLoad, true);
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(onResize) : null;
    observer?.observe(scroller);
    if (markdown) observer?.observe(markdown);
    if (document.fonts?.ready && document.fonts.status !== "loaded") {
      document.fonts.ready.then(() => {
        if (!disposed) invalidateLayout();
      }).catch(() => {
      });
    }
    recomputeScrollState();
    return () => {
      disposed = true;
      scroller.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", invalidateLayout);
      if (markdown) markdown.removeEventListener("load", onMediaLoad, true);
      observer?.disconnect();
      if (raf) window.cancelAnimationFrame(raf);
      window.clearTimeout(scrollIdleTimerRef.current);
      scrollIdleTimerRef.current = 0;
      scrollActiveRef.current = false;
      scrollLastAtRef.current = 0;
      pendingHeadingIdRef.current = void 0;
    };
  }, [recomputeScrollState, resourceAddress, commitHeading]);
  (0, import_react4.useEffect)(() => {
    recomputeScrollState();
  }, [headings, recomputeScrollState]);
  (0, import_react4.useEffect)(() => {
    if (!statsLayoutReadyRef.current) {
      statsLayoutReadyRef.current = true;
      return;
    }
    headingLayoutDirtyRef.current = true;
    recomputeScrollState();
  }, [
    stats.units,
    stats.minutes,
    annotations.length,
    settings.fontSize,
    settings.lineHeight,
    settings.paragraphGap,
    settings.fontFamily,
    settings.customFont,
    settings.contentWidth,
    recomputeScrollState
  ]);
  (0, import_react4.useEffect)(() => {
    if (contentRapidRef.current) {
      layoutReadyRef.current = true;
      return;
    }
    if (!layoutReadyRef.current) {
      layoutReadyRef.current = true;
      return;
    }
    headingLayoutDirtyRef.current = true;
    recomputeScrollState();
  }, [settledBodyText, streaming, recomputeScrollState]);
  const anchorKey = (0, import_react4.useMemo)(() => annotations.map((annotation) => [annotation.id, annotation.start, annotation.end, annotation.quote, annotation.prefix, annotation.suffix].join("")).join(""), [annotations]);
  searchOpenRef.current = searchOpen;
  renderedTextRef.current = renderedText;
  const measureGeometry = (0, import_react4.useCallback)((index) => {
    const article = articleRef.current;
    if (!article || !index) return;
    const base = article.getBoundingClientRect();
    const next = {};
    for (const annotation of annotationsRef.current) {
      const span = resolveAnnotation(index, annotation);
      if (!span) continue;
      const range = createRangeForOffsets(index, span.start, span.end);
      if (!range) continue;
      const rects = mergeClientRects(range.getClientRects());
      if (rects.length === 0) continue;
      next[annotation.id] = {
        start: span.start,
        end: span.end,
        rects: rects.map((rect) => ({ x: rect.left - base.left, y: rect.top - base.top, w: rect.width, h: rect.height }))
      };
    }
    geometryRef.current = next;
    setGeometry((previous) => sameGeometry(previous, next) ? previous : next);
  }, []);
  const runDerivedRefresh = (0, import_react4.useCallback)(() => {
    derivedRafRef.current = 0;
    window.clearTimeout(derivedTimerRef.current);
    derivedTimerRef.current = 0;
    derivedLastRunRef.current = typeof performance !== "undefined" ? performance.now() : Date.now();
    const wantsGeometry = annotationsRef.current.length > 0;
    const wantsSearch = searchOpenRef.current;
    if (!wantsGeometry && !wantsSearch) return;
    const index = getTextIndex();
    if (!index) return;
    if (wantsGeometry) measureGeometry(index);
    if (wantsSearch && renderedTextRef.current !== index.text) {
      renderedTextRef.current = index.text;
      setRenderedText(index.text);
    }
    setTextEpoch((epoch) => epoch + 1);
  }, [getTextIndex, measureGeometry]);
  const scheduleDerivedRefresh = (0, import_react4.useCallback)((mode) => {
    if (annotationsRef.current.length === 0 && !searchOpenRef.current) return;
    const now = typeof performance !== "undefined" ? performance.now() : Date.now();
    const startFrame = () => {
      if (!derivedRafRef.current) derivedRafRef.current = window.requestAnimationFrame(runDerivedRefresh);
    };
    if (mode === "immediate") {
      window.clearTimeout(derivedTimerRef.current);
      derivedTimerRef.current = 0;
      startFrame();
      return;
    }
    if (derivedRafRef.current) return;
    if (mode === "stream") {
      if (derivedTimerRef.current) return;
      const delay = Math.max(0, STREAMING_REFRESH_MS - (now - derivedLastRunRef.current));
      if (delay <= 0) {
        startFrame();
        return;
      }
      derivedTimerRef.current = window.setTimeout(() => {
        derivedTimerRef.current = 0;
        startFrame();
      }, delay);
      return;
    }
    window.clearTimeout(derivedTimerRef.current);
    derivedTimerRef.current = window.setTimeout(() => {
      derivedTimerRef.current = 0;
      startFrame();
    }, DOM_SETTLE_MS);
  }, [runDerivedRefresh]);
  layoutRefreshRef.current = () => scheduleDerivedRefresh("immediate");
  (0, import_react4.useLayoutEffect)(() => {
    if (!searchOpen) return;
    const index = getTextIndex();
    if (!index) return;
    renderedTextRef.current = index.text;
    setRenderedText(index.text);
  }, [searchOpen, getTextIndex]);
  const rawSearchMatches = (0, import_react4.useMemo)(() => searchOpen ? findTextMatches(renderedText, searchQuery, MAX_SEARCH_MATCHES + 1) : [], [searchOpen, renderedText, searchQuery]);
  const searchTruncated = rawSearchMatches.length > MAX_SEARCH_MATCHES;
  const searchMatches = (0, import_react4.useMemo)(() => searchTruncated ? rawSearchMatches.slice(0, MAX_SEARCH_MATCHES) : rawSearchMatches, [rawSearchMatches, searchTruncated]);
  const activeSearchIndex = searchMatches.length > 0 ? Math.min(Math.max(0, searchIndex), searchMatches.length - 1) : 0;
  const highlightCss = (0, import_react4.useMemo)(() => {
    if (!cssHighlightsSupported) return "";
    const fills = HIGHLIGHT_FILLS[palette.tone] ?? HIGHLIGHT_FILLS.light;
    const searchFills = SEARCH_FILLS[palette.tone] ?? SEARCH_FILLS.light;
    return [
      ...HIGHLIGHT_COLORS.map((color) => `::highlight(${highlightPrefix}-${color}) { background-color: ${fills[color]}; }`),
      `::highlight(${highlightPrefix}-search) { background-color: ${searchFills.match}; }`,
      `::highlight(${highlightPrefix}-search-current) { background-color: ${searchFills.current}; }`
    ].join("\n");
  }, [palette.tone, highlightPrefix]);
  (0, import_react4.useEffect)(() => {
    if (!articleRef.current || !markdownRef.current || annotationsRef.current.length === 0) {
      geometryRef.current = {};
      setGeometry((previous) => Object.keys(previous).length === 0 ? previous : {});
      return;
    }
    scheduleDerivedRefresh("immediate");
  }, [
    anchorKey,
    settings.fontSize,
    settings.lineHeight,
    settings.paragraphGap,
    settings.fontFamily,
    settings.customFont,
    settings.contentWidth,
    absolutePath,
    resourceAddress,
    scheduleDerivedRefresh
  ]);
  (0, import_react4.useEffect)(() => {
    if (!markdownRef.current) return;
    if (annotationsRef.current.length === 0 && !searchOpenRef.current) return;
    scheduleDerivedRefresh(contentRapidRef.current ? "stream" : "immediate");
  }, [bodyText, streaming, resourceAddress, scheduleDerivedRefresh]);
  (0, import_react4.useEffect)(() => {
    const markdown = markdownRef.current;
    if (!markdown || typeof MutationObserver !== "function") return void 0;
    const observer = new MutationObserver((records) => {
      let relevant = false;
      for (const record of records) {
        const target = record.target;
        const element = target?.nodeType === 1 ? target : target?.parentElement;
        if (element && typeof element.closest === "function" && element.closest(EXCLUDED_MUTATION_SELECTOR) !== null) continue;
        relevant = true;
        break;
      }
      if (!relevant) return;
      textIndexRef.current = null;
      const now = typeof performance !== "undefined" ? performance.now() : Date.now();
      const rapid = streamingRef.current || lastBodyChangeAtRef.current > 0 && now - lastBodyChangeAtRef.current < CONTENT_BURST_WINDOW_MS;
      scheduleDerivedRefresh(rapid ? "stream" : "settle");
    });
    observer.observe(markdown, { subtree: true, childList: true, characterData: true });
    return () => observer.disconnect();
  }, [resourceAddress, content?.kind, scheduleDerivedRefresh]);
  const highlightKey = (0, import_react4.useMemo)(() => annotations.map((annotation) => `${annotation.id}${annotation.color}`).join(""), [annotations]);
  (0, import_react4.useEffect)(() => {
    if (!cssHighlightsSupported) return void 0;
    if (annotationsRef.current.length === 0) return void 0;
    const index = getTextIndex();
    const names = HIGHLIGHT_COLORS.map((color) => `${highlightPrefix}-${color}`);
    if (index) {
      for (const color of HIGHLIGHT_COLORS) {
        const ranges = [];
        for (const annotation of annotationsRef.current) {
          if (annotation.color !== color) continue;
          const entry = geometry[annotation.id];
          if (!entry) continue;
          const range = createRangeForOffsets(index, entry.start, entry.end);
          if (range) ranges.push(range);
        }
        CSS.highlights.set(`${highlightPrefix}-${color}`, makeHighlight(ranges, 0));
      }
    }
    return () => {
      for (const name2 of names) CSS.highlights.delete(name2);
    };
  }, [highlightKey, geometry, textEpoch, getTextIndex, highlightPrefix]);
  const searchRangesRef = (0, import_react4.useRef)([]);
  (0, import_react4.useEffect)(() => {
    if (!cssHighlightsSupported || !searchOpen || searchMatches.length === 0) {
      searchRangesRef.current = [];
      return void 0;
    }
    const index = getTextIndex();
    if (!index) {
      searchRangesRef.current = [];
      return void 0;
    }
    const ranges = new Array(searchMatches.length).fill(null);
    searchMatches.forEach((match, position) => {
      ranges[position] = createRangeForOffsets(index, match.start, match.end);
    });
    searchRangesRef.current = ranges;
    const name2 = `${highlightPrefix}-search`;
    CSS.highlights.set(name2, makeHighlight(ranges.filter(Boolean), 1));
    return () => {
      CSS.highlights.delete(name2);
    };
  }, [searchOpen, searchMatches, renderedText, textEpoch, highlightPrefix, getTextIndex]);
  (0, import_react4.useEffect)(() => {
    if (!cssHighlightsSupported) return void 0;
    const name2 = `${highlightPrefix}-search-current`;
    const range = searchOpen ? searchRangesRef.current[activeSearchIndex] : null;
    if (range) CSS.highlights.set(name2, makeHighlight([range], 2));
    else CSS.highlights.delete(name2);
    return () => {
      CSS.highlights.delete(name2);
    };
  }, [searchOpen, activeSearchIndex, searchMatches, textEpoch, highlightPrefix]);
  (0, import_react4.useEffect)(() => {
    if (!searchOpen || searchMatches.length === 0) return void 0;
    const frame = window.requestAnimationFrame(() => {
      const markdown = markdownRef.current;
      const scroller = scrollerRef.current;
      const match = searchMatches[activeSearchIndex];
      if (!markdown || !scroller || !match) return;
      let range = searchRangesRef.current[activeSearchIndex];
      if (!range) {
        const index = getTextIndex();
        if (!index) return;
        range = createRangeForOffsets(index, match.start, match.end);
      }
      if (!range) return;
      const rect = range.getBoundingClientRect();
      if (rect.width <= 0 && rect.height <= 0) return;
      const scrollerRect = scroller.getBoundingClientRect();
      const top = Math.max(0, scroller.scrollTop + (rect.top - scrollerRect.top) - Math.max(84, Math.round(scroller.clientHeight * 0.32)));
      scroller.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [searchOpen, searchMatches, activeSearchIndex, getTextIndex]);
  const openOverlay = (0, import_react4.useCallback)((next) => {
    window.clearTimeout(jumpTimer.current);
    setOverlay(next);
  }, []);
  const closeOverlay = (0, import_react4.useCallback)(() => {
    setOverlay(null);
  }, []);
  (0, import_react4.useEffect)(() => {
    const onPointerDown = (event) => {
      readerActiveRef.current = event.target instanceof Node && Boolean(rootRef.current?.contains(event.target));
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    return () => document.removeEventListener("pointerdown", onPointerDown, true);
  }, []);
  (0, import_react4.useEffect)(() => {
    const onFindKey = (event) => {
      if (event.defaultPrevented || event.isComposing || event.altKey || event.shiftKey) return;
      if (!(event.ctrlKey || event.metaKey) || String(event.key).toLowerCase() !== "f") return;
      const target = event.target;
      if (target instanceof Element && target.closest('input, textarea, select, [contenteditable="true"], .bmr-popover')) return;
      const root = rootRef.current;
      if (!root) return;
      const active = document.activeElement;
      const activeInside = active instanceof Node && root.contains(active);
      if (!activeInside && !readerActiveRef.current) return;
      event.preventDefault();
      event.stopPropagation();
      setSelection(null);
      const button = searchButtonRef.current;
      const anchor = button ? rectSnapshot(button.getBoundingClientRect()) : rectSnapshot(root.getBoundingClientRect());
      openOverlay({ type: "search", anchor, align: "start", seq: ++overlaySeq.current });
    };
    window.addEventListener("keydown", onFindKey, true);
    return () => window.removeEventListener("keydown", onFindKey, true);
  }, [openOverlay]);
  const togglePanel = (0, import_react4.useCallback)((type, event) => {
    if (typeof event?.preventDefault === "function") event.preventDefault();
    const button = event?.currentTarget;
    if (!button) return;
    setSelection(null);
    const anchor = rectSnapshot(button.getBoundingClientRect());
    setOverlay((previous) => {
      if (previous?.type === type) return null;
      window.clearTimeout(jumpTimer.current);
      return {
        type,
        anchor,
        align: type === "outline" || type === "search" ? "start" : "end",
        seq: ++overlaySeq.current
      };
    });
  }, []);
  const captureSelection = (0, import_react4.useCallback)(() => {
    const markdown = markdownRef.current;
    const native = window.getSelection();
    if (!markdown || !native || native.rangeCount === 0 || native.isCollapsed) {
      setSelection(null);
      return;
    }
    const range = native.getRangeAt(0);
    if (!markdown.contains(range.commonAncestorContainer)) {
      setSelection(null);
      return;
    }
    const index = getTextIndex();
    if (!index) {
      setSelection(null);
      return;
    }
    const anchor = selectionToAnchor(index, range);
    if (!anchor) {
      setSelection(null);
      return;
    }
    if (anchor.quote.length > MAX_QUOTE_LENGTH) {
      setSelection(null);
      showToast(t("selection.tooLong", { max: MAX_QUOTE_LENGTH }));
      return;
    }
    const rect = range.getBoundingClientRect();
    if (rect.width <= 0 && rect.height <= 0) {
      setSelection(null);
      return;
    }
    setOverlay(null);
    if (headingTimerRef.current) flushHeadings();
    setSelection({
      ...anchor,
      heading: findHeadingPlainTextForRange(markdown, range, headingsRef.current),
      rect: rectSnapshot(rect)
    });
  }, [showToast, t, getTextIndex, flushHeadings]);
  (0, import_react4.useEffect)(() => {
    const onMouseUp = (event) => {
      if (event.button !== 0) return;
      const target = event.target;
      if (target instanceof Element && target.closest(".bmr-popover, .bmr-selbar, .bmr-toast")) return;
      if (!(target instanceof Node) || !markdownRef.current?.contains(target)) return;
      window.requestAnimationFrame(captureSelection);
    };
    const onKeyUp = (event) => {
      if (!event.shiftKey) return;
      if (!(event.key.startsWith("Arrow") || event.key === "Home" || event.key === "End")) return;
      const native = window.getSelection();
      if (!native || !markdownRef.current?.contains(native.anchorNode)) return;
      window.requestAnimationFrame(captureSelection);
    };
    document.addEventListener("mouseup", onMouseUp);
    document.addEventListener("keyup", onKeyUp);
    return () => {
      document.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("keyup", onKeyUp);
    };
  }, [captureSelection]);
  (0, import_react4.useEffect)(() => {
    const onSelectionChange = () => {
      if (selectionRef.current === null) return;
      const native = window.getSelection();
      if (!native || native.rangeCount === 0 || native.isCollapsed || !markdownRef.current?.contains(native.anchorNode)) {
        setSelection(null);
      }
    };
    document.addEventListener("selectionchange", onSelectionChange);
    return () => document.removeEventListener("selectionchange", onSelectionChange);
  }, []);
  (0, import_react4.useEffect)(() => {
    if (!overlay) return void 0;
    const onPointerDown = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest(".bmr-popover, [data-bmr-panel-trigger], .bmr-note-pin, .bmr-selbar, .bmr-toast")) return;
      setOverlay(null);
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    return () => document.removeEventListener("pointerdown", onPointerDown, true);
  }, [overlay]);
  (0, import_react4.useEffect)(() => {
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      if (event.isComposing || event.keyCode === 229) return;
      if (overlay) {
        event.preventDefault();
        event.stopPropagation();
        setOverlay(null);
        return;
      }
      if (selection) {
        event.preventDefault();
        event.stopPropagation();
        setSelection(null);
        clearDocumentSelection(document);
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [overlay, selection]);
  const handleAnnotate = (0, import_react4.useCallback)((color, withNote) => {
    const current = selection;
    if (!current) return;
    if (annotationsRef.current.length >= MAX_ANNOTATIONS) {
      showToast(t("notes.limit", { max: MAX_ANNOTATIONS }));
      return;
    }
    const now = Date.now();
    const annotation = {
      id: createAnnotationId(),
      start: current.start,
      end: current.end,
      docLength: current.docLength,
      quote: current.quote,
      prefix: current.prefix,
      suffix: current.suffix,
      heading: current.heading,
      color,
      note: "",
      createdAt: now,
      updatedAt: now
    };
    commitAnnotations((list) => [...list, annotation]);
    clearDocumentSelection(document);
    setSelection(null);
    if (withNote) {
      openOverlay({ type: "annotation", annotationId: annotation.id, anchor: current.rect, align: "center", seq: ++overlaySeq.current });
    }
  }, [commitAnnotations, openOverlay, selection, showToast, t]);
  const openAskFromSelection = (0, import_react4.useCallback)(() => {
    const current = selection;
    if (!current) return;
    if (!canAsk) {
      showToast(t("ask.unavailable"));
      return;
    }
    setSelection(null);
    openOverlay({
      type: "ask",
      anchor: current.rect,
      align: "start",
      seq: ++overlaySeq.current,
      ask: {
        quote: current.quote,
        heading: current.heading,
        fileName,
        note: "",
        defaultQuestion: t("ask.defaultQuestion")
      }
    });
  }, [canAsk, fileName, openOverlay, selection, showToast, t]);
  const openAskFromAnnotation = (0, import_react4.useCallback)((annotation) => {
    if (!canAsk) {
      showToast(t("ask.unavailable"));
      return;
    }
    const currentOverlay = overlay;
    let anchor = currentOverlay?.anchor;
    const entry = geometryRef.current[annotation.id];
    const article = articleRef.current;
    if (entry?.rects?.length && article) {
      const base = article.getBoundingClientRect();
      const rect = entry.rects[0];
      anchor = { left: base.left + rect.x, top: base.top + rect.y, right: base.left + rect.x + rect.w, bottom: base.top + rect.y + rect.h, width: rect.w, height: rect.h };
    }
    if (!anchor) {
      anchor = { left: window.innerWidth / 2, top: window.innerHeight / 2, right: window.innerWidth / 2, bottom: window.innerHeight / 2, width: 0, height: 0 };
    }
    openOverlay({
      type: "ask",
      anchor,
      align: "center",
      seq: ++overlaySeq.current,
      ask: {
        quote: annotation.quote,
        heading: annotation.heading,
        fileName,
        note: annotation.note ?? "",
        defaultQuestion: t("ask.defaultQuestion")
      }
    });
  }, [canAsk, fileName, openOverlay, overlay, showToast, t]);
  const submitAsk = (0, import_react4.useCallback)((question, composer = {}) => {
    const currentOverlay = overlay;
    if (!currentOverlay || currentOverlay.type !== "ask") return;
    const payload = currentOverlay.ask;
    const trimmed = question.trim();
    if (!payload || trimmed === "" || !canAsk) return;
    const actions = inputActionsRef.current;
    if (!actions) {
      showToast(t("ask.unavailable"));
      return;
    }
    const quoted = payload.quote.replace(/\r\n?/g, "\n").split("\n").map((line) => `> ${line}`).join("\n");
    const headingLine = payload.heading ? t("ask.messageHeadWithSection", { file: payload.fileName, section: payload.heading }) : t("ask.messageHead", { file: payload.fileName });
    let message = `${headingLine}

${quoted}`;
    if (payload.note && payload.note.trim() !== "") message += `

${t("ask.myNote", { note: payload.note.trim() })}`;
    message += `

${trimmed}`;
    const hasExistingText = composer.hasExistingText === true;
    const hasContent = composer.hasContent === true;
    let inserted = false;
    try {
      const text2 = `${hasExistingText ? "\n\n" : ""}${message}`;
      const captured = actions.captureInsertion();
      const insertion = captured.end > captured.start ? { start: captured.end, end: captured.end, draftRev: captured.draftRev } : captured;
      inserted = actions.insertText(text2, insertion);
    } catch {
      inserted = false;
    }
    if (!inserted) {
      showToast(t("ask.appendFailed"));
      return;
    }
    if (hasContent) {
      showToast(t("ask.appended"));
    } else {
      window.setTimeout(() => {
        try {
          actions.submit();
        } catch {
        }
      }, 0);
      showToast(t("ask.sent"));
    }
    clearDocumentSelection(document);
    setOverlay(null);
  }, [canAsk, overlay, showToast, t]);
  const jumpToHeading = (0, import_react4.useCallback)((heading) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const scrollerRect = scroller.getBoundingClientRect();
    const headingRect = heading.el.getBoundingClientRect();
    const top = Math.max(0, scroller.scrollTop + (headingRect.top - scrollerRect.top) - 68);
    commitHeading(heading.id);
    scroller.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    setOverlay(null);
  }, [commitHeading]);
  const markHeadingLayoutDirty = (0, import_react4.useCallback)(() => {
    headingLayoutDirtyRef.current = true;
    recomputeScrollState();
  }, [recomputeScrollState]);
  const changeSearchQuery = (0, import_react4.useCallback)((value) => {
    setSearchQuery(value);
    setSearchIndex(0);
  }, []);
  const stepSearch = (0, import_react4.useCallback)((direction) => {
    const count = searchMatches.length;
    if (count === 0) return;
    setSearchIndex((previous) => {
      const current = Math.min(Math.max(0, previous), count - 1);
      return (current + direction + count) % count;
    });
  }, [searchMatches.length]);
  const jumpToAnnotation = (0, import_react4.useCallback)((id) => {
    const scroller = scrollerRef.current;
    const entry = geometryRef.current[id];
    const article = articleRef.current;
    setOverlay(null);
    if (!scroller || !entry?.rects?.length || !article) return;
    const scrollerRect = scroller.getBoundingClientRect();
    const articleRect = article.getBoundingClientRect();
    const rect = entry.rects[0];
    const top = Math.max(0, scroller.scrollTop + (articleRect.top - scrollerRect.top) + rect.y - Math.max(96, Math.round(scroller.clientHeight * 0.24)));
    const reduced = prefersReducedMotion();
    scroller.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
    window.clearTimeout(jumpTimer.current);
    const openCard = () => {
      const liveArticle = articleRef.current;
      const liveEntry = geometryRef.current[id];
      if (!liveArticle || !liveEntry?.rects?.length) return;
      const base = liveArticle.getBoundingClientRect();
      const line = liveEntry.rects[0];
      openOverlay({
        type: "annotation",
        annotationId: id,
        align: "center",
        seq: ++overlaySeq.current,
        anchor: { left: base.left + line.x, top: base.top + line.y, right: base.left + line.x + line.w, bottom: base.top + line.y + line.h, width: line.w, height: line.h }
      });
    };
    if (reduced) window.requestAnimationFrame(openCard);
    else jumpTimer.current = window.setTimeout(openCard, 300);
  }, [openOverlay]);
  const copyAllAnnotations = (0, import_react4.useCallback)(async () => {
    const list = annotationsRef.current;
    if (list.length === 0) return;
    const markdown = annotationsToMarkdown(list, fileName, t);
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(markdown);
        copied = true;
      }
    } catch {
      copied = false;
    }
    if (!copied) {
      try {
        const area = document.createElement("textarea");
        area.value = markdown;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        copied = document.execCommand("copy");
        area.remove();
      } catch {
        copied = false;
      }
    }
    showToast(copied ? t("notes.copied", { count: list.length }) : t("notes.copyFailed"));
  }, [fileName, showToast, t]);
  const handleArticleClick = (0, import_react4.useCallback)((event) => {
    if (event.defaultPrevented || event.button !== 0 || event.detail > 1) return;
    const target = event.target;
    if (target instanceof Element && target.closest("a, button, input, textarea, select, summary, .bmr-note-pin")) return;
    const native = window.getSelection();
    if (native && !native.isCollapsed) return;
    const article = articleRef.current;
    if (!article || annotationsRef.current.length === 0 || Object.keys(geometryRef.current).length === 0) return;
    const base = article.getBoundingClientRect();
    const x = event.clientX - base.left;
    const y = event.clientY - base.top;
    const entries = Object.entries(geometryRef.current);
    for (let index = entries.length - 1; index >= 0; index -= 1) {
      const [id, entry] = entries[index];
      const hit = entry.rects.some((rect) => x >= rect.x - 2 && x <= rect.x + rect.w + 2 && y >= rect.y - 1 && y <= rect.y + rect.h + 1);
      if (!hit) continue;
      const annotation = annotationsRef.current.find((item) => item.id === id);
      if (annotation) {
        setSelection(null);
        openOverlay({
          type: "annotation",
          annotationId: id,
          align: "center",
          seq: ++overlaySeq.current,
          anchor: { left: event.clientX, top: event.clientY, right: event.clientX, bottom: event.clientY, width: 0, height: 0 }
        });
      }
      return;
    }
  }, [openOverlay]);
  if (content?.kind !== "text") return null;
  const currentHeading = headings.find((heading) => heading.id === currentHeadingId) ?? null;
  const annotationOverlay = overlay?.type === "annotation" ? annotations.find((annotation) => annotation.id === overlay.annotationId) ?? null : null;
  let overlayContent = null;
  if (overlay?.type === "search") {
    overlayContent = /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(FloatingPanel, { anchor: overlay.anchor, width: 394, align: overlay.align, vars: cssVars, onClose: closeOverlay, ariaLabel: t("search.label"), className: "bmr-search-pop", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      SearchPanel,
      {
        query: searchQuery,
        count: searchMatches.length,
        index: activeSearchIndex,
        capped: searchTruncated,
        onChange: changeSearchQuery,
        onNext: () => stepSearch(1),
        onPrev: () => stepSearch(-1),
        onClose: closeOverlay,
        t
      }
    ) }, `search-${overlay.seq}`);
  } else if (overlay?.type === "settings") {
    overlayContent = /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(FloatingPanel, { anchor: overlay.anchor, width: 344, align: overlay.align, vars: cssVars, onClose: closeOverlay, ariaLabel: t("settings.title"), className: "bmr-settings-pop", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(SettingsPanel, { settings, onChange: updateSettings, onReset: resetSettings, onClose: closeOverlay, t }) }, `settings-${overlay.seq}`);
  } else if (overlay?.type === "outline") {
    overlayContent = /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(FloatingPanel, { anchor: overlay.anchor, width: 306, align: overlay.align, vars: cssVars, onClose: closeOverlay, ariaLabel: t("outline.aria"), className: "bmr-outline-pop", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(OutlinePanel, { headings, currentId: currentHeadingId, onJump: jumpToHeading, onClose: closeOverlay, t }) }, `outline-${overlay.seq}`);
  } else if (overlay?.type === "notes") {
    overlayContent = /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(FloatingPanel, { anchor: overlay.anchor, width: 372, align: overlay.align, vars: cssVars, onClose: closeOverlay, ariaLabel: t("notes.title"), className: "bmr-notes-pop", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(NotesPanel, { annotations, resolvedMap: geometry, onJump: jumpToAnnotation, onDelete: deleteAnnotation, onCopyAll: copyAllAnnotations, onClose: closeOverlay, t }) }, `notes-${overlay.seq}`);
  } else if (overlay?.type === "annotation" && annotationOverlay) {
    overlayContent = /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(FloatingPanel, { anchor: overlay.anchor, width: 368, align: overlay.align, vars: cssVars, onClose: closeOverlay, ariaLabel: t("ann.title"), className: "bmr-ann-pop", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      AnnotationCard,
      {
        annotation: annotationOverlay,
        canAsk,
        saveState: annotationSaveState,
        onChange: (patch) => updateAnnotation(annotationOverlay.id, patch),
        onClose: closeOverlay,
        onAsk: (annotation) => openAskFromAnnotation(annotation),
        onDelete: (id) => deleteAnnotation(id),
        t
      }
    ) }, `annotation-${overlay.seq}-${annotationOverlay.id}`);
  } else if (overlay?.type === "ask" && overlay.ask) {
    overlayContent = /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(FloatingPanel, { anchor: overlay.anchor, width: 408, align: overlay.align, vars: cssVars, onClose: closeOverlay, ariaLabel: t("ask.title"), className: "bmr-ask-pop", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      AskPanelLive,
      {
        useInput,
        payload: overlay.ask,
        canAsk,
        onSubmit: submitAsk,
        onClose: closeOverlay,
        t
      }
    ) }, `ask-${overlay.seq}`);
  }
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
    "div",
    {
      ref: rootRef,
      className: "bmr-reader",
      "data-bmr-reader": "",
      "data-bmr-theme": settings.theme,
      "data-bmr-tone": palette.tone,
      style: cssVars,
      children: [
        highlightCss ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("style", { "data-bmr-highlight-style": "", children: highlightCss }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "bmr-toolbar", role: "toolbar", "aria-label": t("toolbar.label"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "bmr-toolbar-side bmr-toolbar-left", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
              "button",
              {
                type: "button",
                className: cx3("bmr-tbtn", overlay?.type === "outline" && "is-open"),
                "data-bmr-panel-trigger": "outline",
                "aria-label": t("outline.open"),
                "aria-haspopup": "dialog",
                "aria-expanded": overlay?.type === "outline",
                title: headings.length > 0 ? t("outline.open") : t("outline.empty"),
                disabled: headings.length === 0,
                onClick: (event) => togglePanel("outline", event),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(IconList, { size: 16 }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "bmr-tbtn-label", children: t("outline.label") })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
              "button",
              {
                ref: searchButtonRef,
                type: "button",
                className: cx3("bmr-tbtn", overlay?.type === "search" && "is-open"),
                "data-bmr-panel-trigger": "search",
                "aria-label": t("search.open"),
                "aria-haspopup": "dialog",
                "aria-expanded": overlay?.type === "search",
                title: t("search.openHint"),
                onClick: (event) => togglePanel("search", event),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(IconSearch, { size: 16 }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "bmr-tbtn-label", children: t("search.label") })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "span",
              {
                className: "bmr-current-section",
                title: currentHeading?.text ?? "",
                "aria-label": currentHeading?.text ?? t("reader.ready"),
                children: currentHeading ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(HeadingContent, { heading: currentHeading, srOnly: true }) : t("reader.ready")
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "bmr-toolbar-side bmr-toolbar-right", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "bmr-font-quick", role: "group", "aria-label": t("font.size"), children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "bmr-tbtn bmr-tbtn-square", "aria-label": t("font.decrease"), title: t("font.decrease"), disabled: settings.fontSize <= FONT_SIZE.min, onClick: () => updateSettings({ fontSize: settings.fontSize - 1 }), children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(IconMinus, { size: 15 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "bmr-size-readout", "aria-live": "polite", title: t("font.size"), children: [
                settings.fontSize,
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { children: "px" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "bmr-tbtn bmr-tbtn-square", "aria-label": t("font.increase"), title: t("font.increase"), disabled: settings.fontSize >= FONT_SIZE.max, onClick: () => updateSettings({ fontSize: settings.fontSize + 1 }), children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(IconPlus, { size: 15 }) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "bmr-toolbar-divider", "aria-hidden": "true" }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
              "button",
              {
                type: "button",
                className: cx3("bmr-tbtn", overlay?.type === "settings" && "is-open"),
                "data-bmr-panel-trigger": "settings",
                "aria-label": t("settings.open"),
                "aria-haspopup": "dialog",
                "aria-expanded": overlay?.type === "settings",
                title: t("settings.open"),
                onClick: (event) => togglePanel("settings", event),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "bmr-aa", "aria-hidden": "true", children: "Aa" }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "bmr-tbtn-label", children: t("settings.label") })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
              "button",
              {
                type: "button",
                className: cx3("bmr-tbtn", annotations.length > 0 && "has-notes", overlay?.type === "notes" && "is-open"),
                "data-bmr-panel-trigger": "notes",
                "aria-label": t("notes.open"),
                "aria-haspopup": "dialog",
                "aria-expanded": overlay?.type === "notes",
                title: t("notes.open"),
                onClick: (event) => togglePanel("notes", event),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(IconHighlighter, { size: 16 }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "bmr-tbtn-label", children: t("notes.label") }),
                  annotations.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "bmr-count", "aria-hidden": "true", children: annotations.length > 99 ? "99+" : annotations.length }) : null
                ]
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { ref: progressRef, className: "bmr-progress", role: "progressbar", "aria-label": t("progress.label"), "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": 0, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { ref: progressFillRef, className: "bmr-progress-fill" }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("main", { className: "bmr-main", children: [
          showDocMeta ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "bmr-docmeta", "aria-busy": statsPending || void 0, children: [
            stats.units > 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: t("stats.summary", { units: stats.units.toLocaleString(), minutes: stats.minutes }) }) : null,
            annotations.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: t("stats.annotations", { count: annotations.length }) }) : null,
            statsPending && annotations.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "bmr-docmeta-placeholder", "aria-hidden": "true", children: "\xA0" }) : null
          ] }) : null,
          split && split.source.trim() !== "" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("details", { className: "bmr-frontmatter", onToggle: markHeadingLayoutDirty, children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("summary", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(IconChevronDown, { size: 13 }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: t("frontmatter.title") })
            ] }),
            frontmatterRows.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("dl", { className: "bmr-frontmatter-grid", children: frontmatterRows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "bmr-frontmatter-row", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("dt", { children: row.key }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("dd", { children: row.value })
            ] }, `${row.key}-${index}`)) }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("pre", { className: "bmr-frontmatter-raw", children: split.source.trim() })
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "bmr-article", ref: articleRef, onClick: handleArticleClick, children: [
            !cssHighlightsSupported ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "bmr-highlights", "aria-hidden": "true", children: annotations.map((annotation) => {
              const item = geometry[annotation.id];
              if (!item) return null;
              return item.rects.map((rect, index) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                "span",
                {
                  className: cx3("bmr-hl", `bmr-hl-${annotation.color}`),
                  style: { left: rect.x, top: rect.y, width: rect.w, height: rect.h }
                },
                `${annotation.id}-${index}`
              ));
            }) }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "bmr-markdown", ref: markdownRef, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_client.MarkdownText, { text: bodyText, streaming, labels, pathImages, variant: "body" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "bmr-markers", children: annotations.map((annotation) => {
              const item = geometry[annotation.id];
              if (!item || annotation.note.trim() === "") return null;
              const rect = item.rects[item.rects.length - 1];
              const excerpt = annotation.quote.replace(/\s+/g, " ").trim();
              const pinLabel = t("ann.openPinLabel", { quote: excerpt.length > 24 ? `${excerpt.slice(0, 24)}\u2026` : excerpt });
              return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                "button",
                {
                  type: "button",
                  className: cx3("bmr-note-pin", `bmr-pin-${annotation.color}`),
                  style: { left: rect.x + rect.w, top: rect.y },
                  "aria-label": pinLabel,
                  title: t("ann.openPin"),
                  onPointerDown: (event) => event.stopPropagation(),
                  onClick: (event) => {
                    event.stopPropagation();
                    setSelection(null);
                    openOverlay({
                      type: "annotation",
                      annotationId: annotation.id,
                      anchor: rectSnapshot(event.currentTarget.getBoundingClientRect()),
                      align: "start",
                      seq: ++overlaySeq.current
                    });
                  },
                  children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(IconNote, { size: 12 })
                },
                annotation.id
              );
            }) })
          ] }),
          !streaming && bodyText.trim() !== "" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("footer", { className: "bmr-end", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: t("footer.end") }) }) : null
        ] }),
        selection ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          SelectionToolbar,
          {
            anchor: selection.rect,
            vars: cssVars,
            t,
            canAsk,
            onAnnotate: handleAnnotate,
            onAsk: openAskFromSelection
          }
        ) : null,
        overlayContent,
        toast ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Toast, { toast, vars: cssVars }) : null
      ]
    }
  );
}
var BetterMarkdownReader = (0, import_react4.memo)(BetterMarkdownReaderView, readerPropsEqual);

// src/client/index.jsx
var name = "better-markdown-reading";
var inject = ["slots", "locale", "documentPreviews"];
function apply(ctx) {
  ctx.effect(() => ctx.locale.register(LOCALE_NS, { zh, en }), "better-markdown-reading: copy");
  const t = ctx.locale.bind(LOCALE_NS);
  ctx.effect(() => ctx.documentPreviews.register({
    id: READER_ID,
    extensions: ["md", "markdown"],
    priority: "extension",
    title: () => t("viewer.label"),
    loading: "text-pages",
    wrap: false
  }), "better-markdown-reading: preview metadata");
  ctx.effect(() => ctx.slots.inject("sidebar.right.tab.document", () => ctx.slots.register({
    name: "sidebar.right.tab.document",
    key: READER_ID,
    locale: LOCALE_NS
  }, BetterMarkdownReader)), "better-markdown-reading: reader body");
}

    return module.exports;
  },
  meta: () => ({
    stylesheets: {
      "src/client/styles.css": {
        text: () => "/* Better Markdown Reading — scoped by bmr- prefixes; theme tokens are injected inline. */\n\n.bmr-reader {\n  --bmr-bg: #fbfaf6; --bmr-fg: #26231e; --bmr-fg-secondary: #655e53; --bmr-fg-tertiary: #8a8276;\n  --bmr-border: #e5dfd3; --bmr-border-strong: #d5cebf; --bmr-accent: #a4491f; --bmr-accent-contrast: #ffffff;\n  --bmr-accent-soft: #f4e5db; --bmr-link: #95411a; --bmr-code-bg: #f2eee5; --bmr-code-banner: #eae4d8;\n  --bmr-inline-code: #efeade; --bmr-panel-bg: #fffefb; --bmr-hover-bg: #f0ece3; --bmr-selection-bg: #e9dfd0;\n  --bmr-font: var(--dsw-font-family, \"Segoe UI\", \"Microsoft YaHei\", sans-serif);\n  --bmr-code-font: ui-monospace, \"Cascadia Code\", Consolas, monospace;\n  --bmr-font-size: 17px; --bmr-line-height: 1.85; --bmr-para-gap: 18px; --bmr-content-width: 780px;\n  --bmr-danger: #b42318; --bmr-hl-blend: multiply;\n  position: relative;\n  box-sizing: border-box;\n  width: 100%;\n  min-width: 0;\n  min-height: 100%;\n  background: var(--bmr-bg);\n  color: var(--bmr-fg);\n  font-family: var(--dsw-font-family, \"Segoe UI\", \"Microsoft YaHei\", sans-serif);\n  font-size: 13px;\n  line-height: 1.5;\n  text-align: left;\n  white-space: normal;\n  container-type: inline-size;\n  -webkit-font-smoothing: antialiased;\n  /* Local overrides of DSH design tokens used inside primitive Markdown and code blocks. */\n  --dsw-alias-label-primary: var(--bmr-fg);\n  --dsw-alias-label-secondary: var(--bmr-fg-secondary);\n  --dsw-alias-label-tertiary: var(--bmr-fg-tertiary);\n  --dsw-alias-label-caption: var(--bmr-fg-tertiary);\n  --dsw-alias-border-l1: var(--bmr-border);\n  --dsw-alias-border-l2: var(--bmr-border);\n  --dsw-alias-border-l3: var(--bmr-border-strong);\n  --dsw-alias-bg-base: var(--bmr-bg);\n  --dsw-alias-bg-layer-1: var(--bmr-panel-bg);\n  --dsw-alias-bg-layer-2: var(--bmr-panel-bg);\n  --dsw-alias-bg-layer-3: var(--bmr-hover-bg);\n  --dsw-alias-markdown-code-block: var(--bmr-code-bg);\n  --dsw-alias-markdown-code-block-banner: var(--bmr-code-banner);\n  --dsw-alias-markdown-inline-code: var(--bmr-inline-code);\n  --dsw-alias-link: var(--bmr-link);\n  --dsw-alias-state-business-primary: var(--bmr-accent);\n  --dsw-alias-interactive-bg-hover: var(--bmr-hover-bg);\n  --dsw-alias-interactive-bg-hover-accent: var(--bmr-accent-soft);\n  --dsw-focus-ring-color: var(--bmr-accent);\n  --ds-font-family-code: var(--bmr-code-font);\n  --shiki-background: var(--bmr-code-bg);\n  --shiki-foreground: var(--bmr-fg);\n}\n.bmr-reader[data-bmr-tone=\"light\"] {\n  --shiki-token-constant: #0550ae; --shiki-token-string: #0a3069; --shiki-token-comment: #6e7781;\n  --shiki-token-keyword: #cf222e; --shiki-token-parameter: #953800; --shiki-token-function: #8250df;\n  --shiki-token-string-expression: #0a3069; --shiki-token-punctuation: #57606a; --shiki-token-link: #0969da;\n}\n.bmr-reader[data-bmr-tone=\"dark\"] {\n  --shiki-token-constant: #79c0ff; --shiki-token-string: #a5d6ff; --shiki-token-comment: #8b949e;\n  --shiki-token-keyword: #ff7b72; --shiki-token-parameter: #ffa657; --shiki-token-function: #d2a8ff;\n  --shiki-token-string-expression: #a5d6ff; --shiki-token-punctuation: #c9d1d9; --shiki-token-link: #79c0ff;\n}\n.bmr-reader *, .bmr-reader *::before, .bmr-reader *::after,\n.bmr-popover *, .bmr-popover *::before, .bmr-popover *::after,\n.bmr-selbar *, .bmr-selbar *::before, .bmr-selbar *::after,\n.bmr-toast *, .bmr-toast *::before, .bmr-toast *::after { box-sizing: border-box; }\n.bmr-reader ::selection { background: var(--bmr-selection-bg); color: var(--bmr-fg); }\n.bmr-reader :focus-visible { outline: 2px solid var(--bmr-accent); outline-offset: 2px; }\n.bmr-sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }\n\n/* ── Sticky reading toolbar ───────────────────────────────────────────── */\n.bmr-toolbar {\n  position: sticky; top: 0; z-index: 30;\n  display: flex; align-items: center; justify-content: space-between; gap: 8px;\n  min-height: 46px; padding: 7px 12px;\n  /* Keep the sticky bar opaque: a backdrop-filter over a long scrolling article\n     forces the compositor to re-blur the full pane on every scroll frame. */\n  background: var(--bmr-bg);\n  border-bottom: 1px solid var(--bmr-border);\n}\n.bmr-toolbar-side { display: flex; align-items: center; gap: 4px; min-width: 0; }\n.bmr-toolbar-left { flex: 1 1 auto; overflow: hidden; }\n.bmr-toolbar-right { flex: none; }\n.bmr-current-section { min-width: 0; margin-left: 4px; overflow: hidden; color: var(--bmr-fg-secondary); font-size: 12px; line-height: 1.4; text-overflow: ellipsis; white-space: nowrap; }\n.bmr-tbtn {\n  display: inline-flex; align-items: center; justify-content: center; gap: 6px; flex: none;\n  height: 32px; padding: 0 9px; border: 1px solid transparent; border-radius: 9px;\n  background: transparent; color: var(--bmr-fg-secondary); font: inherit; font-size: 12.5px; font-weight: 500;\n  line-height: 1; white-space: nowrap; cursor: pointer;\n  transition: background .14s ease, color .14s ease, border-color .14s ease;\n}\n.bmr-tbtn:hover:not(:disabled) { background: var(--bmr-hover-bg); color: var(--bmr-fg); }\n.bmr-tbtn:active:not(:disabled) { transform: translateY(.5px); }\n.bmr-tbtn:disabled { opacity: .36; cursor: default; }\n.bmr-tbtn.is-open { background: var(--bmr-accent-soft); color: var(--bmr-accent-soft-ink); }\n.bmr-tbtn-square { width: 28px; height: 28px; padding: 0; }\n.bmr-tbtn-label { display: inline; }\n.bmr-aa { font-family: Georgia, \"Times New Roman\", serif; font-size: 15px; font-weight: 700; line-height: 1; letter-spacing: -.04em; }\n.bmr-aa-head { color: var(--bmr-accent); }\n.bmr-size-readout { display: inline-flex; align-items: baseline; justify-content: center; gap: 1px; min-width: 32px; color: var(--bmr-fg-secondary); font-size: 12px; font-weight: 600; font-variant-numeric: tabular-nums; }\n.bmr-size-readout small { font-size: 9px; font-weight: 500; opacity: .65; }\n.bmr-font-quick { display: inline-flex; align-items: center; gap: 0; height: 32px; margin-right: 2px; padding: 1px; border: 1px solid var(--bmr-border); border-radius: 10px; background: color-mix(in srgb, var(--bmr-fg) 4%, transparent); }\n.bmr-toolbar-divider { width: 1px; height: 18px; margin: 0 2px; background: var(--bmr-border); flex: none; }\n.bmr-count { display: inline-flex; align-items: center; justify-content: center; min-width: 18px; height: 18px; margin-left: -1px; padding: 0 5px; border-radius: 999px; background: var(--bmr-accent); color: var(--bmr-accent-contrast); font-size: 10.5px; font-weight: 600; line-height: 1; }\n.bmr-progress { position: absolute; left: 0; right: 0; bottom: -1px; height: 2px; overflow: hidden; pointer-events: none; }\n.bmr-progress-fill { display: block; width: 100%; height: 100%; border-radius: 0 2px 2px 0; background: var(--bmr-accent); opacity: .86; transform: scaleX(0); transform-origin: left center; }\n\n@container (max-width: 560px) {\n  .bmr-toolbar { padding-inline: 9px; gap: 5px; }\n  .bmr-tbtn { padding-inline: 7px; gap: 5px; }\n  .bmr-current-section { display: none; }\n  .bmr-toolbar-right { gap: 2px; }\n}\n@container (max-width: 470px) {\n  .bmr-toolbar-divider { display: none; }\n  .bmr-tbtn-label { display: none; }\n  .bmr-font-quick { margin-right: 0; }\n  .bmr-size-readout { min-width: 28px; }\n}\n\n/* ── Reading canvas and document meta ─────────────────────────────────── */\n.bmr-main { box-sizing: content-box; width: auto; max-width: var(--bmr-content-width); margin: 0 auto; padding: 16px clamp(18px, 4.2cqw, 56px) 88px; }\n.bmr-docmeta { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 4px 0; min-height: 18px; padding: 0 0 8px; color: var(--bmr-fg-tertiary); font-size: 11.5px; letter-spacing: .01em; }\n.bmr-docmeta span + span { margin-left: 12px; padding-left: 12px; border-left: 1px solid var(--bmr-border-strong); }\n.bmr-frontmatter { margin: 0 0 16px; border: 1px solid var(--bmr-border); border-radius: 10px; background: var(--bmr-panel-bg); color: var(--bmr-fg-secondary); font-size: 12px; overflow: hidden; }\n.bmr-frontmatter > summary { display: flex; align-items: center; gap: 6px; padding: 8px 12px; color: var(--bmr-fg-secondary); font-weight: 500; list-style: none; cursor: pointer; user-select: none; }\n.bmr-frontmatter > summary::-webkit-details-marker { display: none; }\n.bmr-frontmatter > summary svg { opacity: .65; transition: transform .15s ease; transform: rotate(-90deg); }\n.bmr-frontmatter[open] > summary svg { transform: rotate(0deg); }\n.bmr-frontmatter[open] > summary { border-bottom: 1px solid var(--bmr-border); color: var(--bmr-fg); }\n.bmr-frontmatter-grid { display: grid; gap: 6px; margin: 0; padding: 10px 12px 12px; }\n.bmr-frontmatter-row { display: grid; grid-template-columns: minmax(72px, 128px) minmax(0, 1fr); gap: 10px; align-items: baseline; }\n.bmr-frontmatter-row dt { color: var(--bmr-fg-tertiary); font-family: var(--bmr-code-font); font-size: 11px; overflow-wrap: anywhere; }\n.bmr-frontmatter-row dd { margin: 0; color: var(--bmr-fg); font-size: 12.5px; line-height: 1.55; overflow-wrap: anywhere; }\n.bmr-frontmatter-raw { margin: 0; padding: 10px 12px 12px; color: var(--bmr-fg-secondary); font: 11.5px/1.6 var(--bmr-code-font); white-space: pre-wrap; overflow-wrap: anywhere; }\n.bmr-article { position: relative; isolation: isolate; min-width: 0; }\n.bmr-markdown { position: relative; z-index: 1; min-width: 0; }\n.bmr-highlights { position: absolute; inset: 0; z-index: 0; pointer-events: none; }\n.bmr-markers { position: absolute; inset: 0; z-index: 3; pointer-events: none; }\n.bmr-end { display: flex; align-items: center; justify-content: center; gap: 12px; margin-top: 54px; color: var(--bmr-fg-tertiary); font-size: 11px; letter-spacing: .06em; }\n\n/* ── Markdown typography overrides ────────────────────────────────────── */\n.bmr-markdown > div {\n  --dsw-font-markdown-base: 400 var(--bmr-font-size) / calc(var(--bmr-font-size) * var(--bmr-line-height)) var(--bmr-font);\n  --dsw-font-markdown-base-strong: 600 var(--bmr-font-size) / calc(var(--bmr-font-size) * var(--bmr-line-height)) var(--bmr-font);\n  --dsw-font-markdown-base-italic: italic 400 var(--bmr-font-size) / calc(var(--bmr-font-size) * var(--bmr-line-height)) var(--bmr-font);\n  --dsw-font-markdown-base-strong-italic: italic 600 var(--bmr-font-size) / calc(var(--bmr-font-size) * var(--bmr-line-height)) var(--bmr-font);\n  --dsw-font-markdown-h1: 700 calc(var(--bmr-font-size) * 1.72) / 1.3 var(--bmr-font);\n  --dsw-font-markdown-h2: 700 calc(var(--bmr-font-size) * 1.43) / 1.38 var(--bmr-font);\n  --dsw-font-markdown-h3: 600 calc(var(--bmr-font-size) * 1.22) / 1.42 var(--bmr-font);\n  --dsw-font-markdown-h4: 600 calc(var(--bmr-font-size) * 1.07) / 1.5 var(--bmr-font);\n  --dsw-font-markdown-table: 400 calc(var(--bmr-font-size) * .9) / 1.65 var(--bmr-font);\n  --dsw-font-markdown-table-head: 600 calc(var(--bmr-font-size) * .9) / 1.65 var(--bmr-font);\n  --dsw-font-markdown-code: calc(var(--bmr-font-size) * .86) / 1.6 var(--bmr-code-font);\n  --dsw-font-markdown-code-block: calc(var(--bmr-font-size) * .84) / 1.65 var(--bmr-code-font);\n  --dsw-font-markdown-code-block-small: calc(var(--bmr-font-size) * .78) / 1.55 var(--bmr-code-font);\n  --dsw-font-markdown-small: calc(var(--bmr-font-size) * .78) / 1.6 var(--bmr-font);\n  --dsl-markdown-paragraph-gap: var(--bmr-para-gap);\n  font: var(--dsw-font-markdown-base);\n  color: var(--bmr-fg);\n  letter-spacing: .004em;\n}\n.bmr-markdown > div h1 { margin: calc(var(--bmr-font-size) * 1.8) 0 calc(var(--bmr-font-size) * .72); font: var(--dsw-font-markdown-h1); font-weight: 700; letter-spacing: -.022em; color: var(--bmr-fg); }\n.bmr-markdown > div h2 { margin: calc(var(--bmr-font-size) * 1.72) 0 calc(var(--bmr-font-size) * .55); font: var(--dsw-font-markdown-h2); font-weight: 700; letter-spacing: -.016em; color: var(--bmr-fg); }\n.bmr-markdown > div h3 { margin: calc(var(--bmr-font-size) * 1.45) 0 calc(var(--bmr-font-size) * .42); font: var(--dsw-font-markdown-h3); font-weight: 600; letter-spacing: -.008em; color: var(--bmr-fg); }\n.bmr-markdown > div h4 { margin: calc(var(--bmr-font-size) * 1.15) 0 calc(var(--bmr-font-size) * .32); font: var(--dsw-font-markdown-h4); font-weight: 600; color: var(--bmr-fg); }\n.bmr-markdown > div :where(h5, h6) { margin: calc(var(--bmr-font-size) * .95) 0 calc(var(--bmr-font-size) * .25); font: var(--dsw-font-markdown-base-strong); color: var(--bmr-fg); }\n.bmr-markdown > div p { margin: var(--bmr-para-gap) 0; }\n.bmr-markdown > div strong { font-weight: 600; color: var(--bmr-fg); }\n.bmr-markdown > div a { color: var(--bmr-link); text-decoration-thickness: 1px; text-underline-offset: 3px; }\n.bmr-markdown > div :where(ul, ol) { margin: var(--bmr-para-gap) 0; padding-left: 1.5em; }\n.bmr-markdown > div li:not(:first-child) { margin-top: calc(var(--bmr-para-gap) * .36); }\n.bmr-markdown > div li > p { margin: calc(var(--bmr-para-gap) * .45) 0; }\n.bmr-markdown > div li::marker { color: var(--bmr-fg-tertiary); line-height: inherit; }\n.bmr-markdown > div blockquote { margin: calc(var(--bmr-para-gap) * 1.1) 0; padding: calc(var(--bmr-para-gap) * .48) 1em calc(var(--bmr-para-gap) * .48) 1.05em; border: none; border-left: 3px solid var(--bmr-accent); border-radius: 0 8px 8px 0; background: var(--bmr-accent-soft); color: var(--bmr-fg-secondary); }\n.bmr-markdown > div blockquote > :first-child { margin-top: 0; }\n.bmr-markdown > div blockquote > :last-child { margin-bottom: 0; }\n.bmr-markdown > div hr { height: 1px; margin: calc(var(--bmr-para-gap) * 1.8) 0; background: var(--bmr-border-strong); opacity: .75; }\n.bmr-markdown > div :not(pre) > code { border: 1px solid var(--bmr-border); border-radius: 5px; background: var(--bmr-inline-code); color: var(--bmr-fg); font-family: var(--bmr-code-font); padding: 1px 5px; }\n.bmr-markdown > div .md-code-block { border: 1px solid var(--bmr-border); box-shadow: 0 1px 2px rgba(30, 24, 14, .04); overflow: hidden; }\n.bmr-markdown > div .md-code-block [data-code-block-banner] { border-bottom: 1px solid var(--bmr-border); }\n.bmr-markdown > div .md-code-block [data-code-block-content] :where(pre) { color: var(--shiki-foreground); }\n.bmr-markdown > div .md-code-block :where(pre) { padding: 14px 16px; }\n.bmr-markdown > div table { font: var(--dsw-font-markdown-table); }\n.bmr-markdown > div :where(th, td) { border-bottom: 1px solid var(--bmr-border); }\n.bmr-markdown > div th { background: var(--bmr-accent-soft); color: var(--bmr-fg); font-weight: 600; }\n.bmr-markdown > div tbody tr:nth-child(even) td { background: color-mix(in srgb, var(--bmr-fg) 3%, transparent); }\n.bmr-markdown > div .katex-display { margin: calc(var(--bmr-para-gap) * 1.15) 0; }\n.bmr-markdown > div img { border-radius: 8px; }\n.bmr-markdown > div [data-text-interaction-exclude] { user-select: none; }\n\n/* ── Highlights and note pins ─────────────────────────────────────────── */\n.bmr-hl { position: absolute; border-radius: 3px; opacity: .92; pointer-events: none; }\n.bmr-hl-yellow { background: var(--bmr-hl-yellow); }\n.bmr-hl-green { background: var(--bmr-hl-green); }\n.bmr-hl-blue { background: var(--bmr-hl-blue); }\n.bmr-hl-pink { background: var(--bmr-hl-pink); }\n.bmr-hl-purple { background: var(--bmr-hl-purple); }\n.bmr-note-pin {\n  position: absolute; z-index: 4; display: inline-flex; align-items: center; justify-content: center;\n  width: 24px; height: 24px; padding: 0; border: 2px solid var(--bmr-bg); border-radius: 999px;\n  background: var(--bmr-pin-yellow); color: #fff; line-height: 1; cursor: pointer; pointer-events: auto;\n  box-shadow: 0 2px 6px rgba(0, 0, 0, .24); transform: translate(-18%, -34%);\n  transition: transform .12s ease, box-shadow .12s ease;\n}\n.bmr-note-pin:hover { transform: translate(-18%, -34%) scale(1.13); box-shadow: 0 4px 10px rgba(0, 0, 0, .28); }\n.bmr-pin-yellow { background: var(--bmr-pin-yellow); }\n.bmr-pin-green { background: var(--bmr-pin-green); }\n.bmr-pin-blue { background: var(--bmr-pin-blue); }\n.bmr-pin-pink { background: var(--bmr-pin-pink); }\n.bmr-pin-purple { background: var(--bmr-pin-purple); }\n.bmr-note-pin.bmr-pin-yellow { color: #241A00; }\n\n/* ── Portalled popover surfaces ───────────────────────────────────────── */\n.bmr-popover {\n  display: flex; flex-direction: column; max-height: calc(100vh - 24px); overflow: hidden;\n  border: 1px solid var(--bmr-border-strong); border-radius: 14px;\n  background: var(--bmr-panel-bg); color: var(--bmr-fg);\n  box-shadow: var(--bmr-panel-shadow);\n  font-family: var(--dsw-font-family, \"Segoe UI\", \"Microsoft YaHei\", sans-serif);\n  font-size: 12.5px; line-height: 1.5; text-align: left; white-space: normal;\n  animation: bmr-pop-in .14s ease-out; outline: none;\n}\n.bmr-panel-head { display: flex; flex: none; align-items: center; justify-content: space-between; gap: 12px; padding: 11px 10px 9px 16px; border-bottom: 1px solid var(--bmr-border); }\n.bmr-panel-heading { display: flex; align-items: center; gap: 8px; min-width: 0; }\n.bmr-panel-icon { display: inline-flex; align-items: center; color: var(--bmr-accent); flex: none; }\n.bmr-panel-title { margin: 0; overflow: hidden; color: var(--bmr-fg); font-size: 13px; font-weight: 600; letter-spacing: -.005em; text-overflow: ellipsis; white-space: nowrap; }\n.bmr-panel-meta { flex: none; padding: 1px 7px; border-radius: 999px; background: var(--bmr-hover-bg); color: var(--bmr-fg-secondary); font-size: 10.5px; font-weight: 500; font-variant-numeric: tabular-nums; }\n.bmr-panel-actions { display: flex; flex: none; align-items: center; gap: 4px; }\n.bmr-iconbtn { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 28px; height: 28px; padding: 0; border: none; border-radius: 8px; background: transparent; color: var(--bmr-fg-secondary); cursor: pointer; transition: background .12s ease, color .12s ease; }\n.bmr-iconbtn:hover:not(:disabled) { background: var(--bmr-hover-bg); color: var(--bmr-fg); }\n.bmr-iconbtn:disabled { opacity: .4; cursor: default; }\n.bmr-panel-body { flex: 1 1 auto; min-height: 0; overflow: auto; padding: 12px 16px 14px; overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: var(--bmr-border-strong) transparent; }\n.bmr-panel-foot { display: flex; flex: none; align-items: center; justify-content: space-between; gap: 8px; padding: 9px 14px; border-top: 1px solid var(--bmr-border); background: color-mix(in srgb, var(--bmr-panel-bg) 88%, var(--bmr-bg)); }\n.bmr-mini-label { margin: 0 0 4px; color: var(--bmr-fg-tertiary); font-size: 10.5px; font-weight: 600; letter-spacing: .045em; }\n.bmr-title-dot { display: inline-block; width: 9px; height: 9px; border-radius: 999px; box-shadow: 0 0 0 3px var(--bmr-accent-soft); }\n\n/* ── Settings ─────────────────────────────────────────────────────────── */\n.bmr-settings-body { padding-top: 13px; }\n.bmr-section + .bmr-section { margin-top: 15px; padding-top: 13px; border-top: 1px solid var(--bmr-border); }\n.bmr-section-title { margin: 0 0 10px; color: var(--bmr-fg-tertiary); font-size: 10.5px; font-weight: 600; letter-spacing: .05em; }\n.bmr-field { display: flex; flex-direction: column; gap: 6px; }\n.bmr-field + .bmr-field { margin-top: 12px; }\n.bmr-field-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; }\n.bmr-field-label { margin: 0; color: var(--bmr-fg); font-size: 12px; font-weight: 500; }\n.bmr-field-value { min-width: 46px; padding: 1px 6px; border-radius: 6px; background: var(--bmr-hover-bg); color: var(--bmr-fg-secondary); font-size: 11px; font-variant-numeric: tabular-nums; text-align: right; }\n.bmr-field-hint { margin: 0; color: var(--bmr-fg-secondary); font-size: 10.5px; line-height: 1.5; }\n.bmr-select-wrap { position: relative; display: flex; align-items: center; }\n.bmr-select-wrap > svg { position: absolute; right: 10px; color: var(--bmr-fg-secondary); pointer-events: none; }\n.bmr-select { width: 100%; height: 34px; padding: 0 30px 0 10px; border: 1px solid var(--bmr-border-strong); border-radius: 8px; outline: none; background: var(--bmr-bg); color: var(--bmr-fg); font: inherit; font-size: 12.5px; cursor: pointer; appearance: none; -webkit-appearance: none; }\n.bmr-text-input { width: 100%; height: 34px; padding: 0 10px; border: 1px solid var(--bmr-border-strong); border-radius: 8px; outline: none; background: var(--bmr-bg); color: var(--bmr-fg); font: inherit; font-size: 12.5px; }\n.bmr-text-input::placeholder, .bmr-textarea::placeholder { color: var(--bmr-fg-tertiary); opacity: 1; }\n.bmr-select:focus-visible, .bmr-text-input:focus-visible, .bmr-textarea:focus-visible { border-color: var(--bmr-accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--bmr-accent) 20%, transparent); }\n.bmr-font-preview { margin-top: 2px; padding: 9px 11px; overflow: hidden; border: 1px dashed var(--bmr-border-strong); border-radius: 8px; background: var(--bmr-bg); color: var(--bmr-fg); font-size: 15px; line-height: 1.6; text-overflow: ellipsis; white-space: nowrap; }\n.bmr-custom-font { display: flex; flex-direction: column; gap: 6px; margin-top: 2px; }\n.bmr-range-field { gap: 4px; }\n.bmr-range { -webkit-appearance: none; appearance: none; width: 100%; height: 20px; margin: 0; padding: 0; background: transparent; cursor: pointer; }\n.bmr-range::-webkit-slider-runnable-track { height: 4px; border-radius: 999px; background: var(--bmr-border-strong); }\n.bmr-range::-webkit-slider-thumb { -webkit-appearance: none; width: 16px; height: 16px; margin-top: -6px; border: 2px solid var(--bmr-panel-bg); border-radius: 999px; background: var(--bmr-accent); box-shadow: 0 1px 3px rgba(0, 0, 0, .24); }\n.bmr-range::-moz-range-track { height: 4px; border-radius: 999px; background: var(--bmr-border-strong); }\n.bmr-range::-moz-range-thumb { width: 14px; height: 14px; border: 2px solid var(--bmr-panel-bg); border-radius: 999px; background: var(--bmr-accent); }\n.bmr-range:focus-visible { outline: none; }\n.bmr-range:focus-visible::-webkit-slider-thumb { box-shadow: 0 0 0 4px color-mix(in srgb, var(--bmr-accent) 28%, transparent); }\n.bmr-theme-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 5px; }\n.bmr-theme-btn { display: flex; flex-direction: column; align-items: center; gap: 5px; min-width: 0; padding: 6px 3px 5px; border: 1px solid transparent; border-radius: 9px; background: transparent; color: var(--bmr-fg-secondary); font: inherit; font-size: 10.5px; line-height: 1.25; cursor: pointer; transition: background .12s ease, border-color .12s ease, color .12s ease; }\n.bmr-theme-btn > span:last-child { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.bmr-theme-btn:hover { background: var(--bmr-hover-bg); color: var(--bmr-fg); }\n.bmr-theme-btn.is-active { border-color: var(--bmr-accent); background: var(--bmr-accent-soft); color: var(--bmr-fg); font-weight: 600; }\n.bmr-theme-swatch { display: flex; align-items: center; justify-content: flex-start; gap: 3px; width: 100%; max-width: 45px; height: 29px; padding: 5px; border: 1px solid; border-radius: 7px; box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .22); }\n.bmr-theme-swatch span { display: block; width: 8px; height: 8px; border-radius: 999px; }\n.bmr-theme-swatch i { display: block; width: 13px; height: 2px; border-radius: 2px; opacity: .72; }\n.bmr-theme-btn.is-active .bmr-theme-swatch { box-shadow: 0 0 0 2px var(--bmr-accent); }\n.bmr-custom-color { display: flex; flex-direction: column; gap: 6px; margin-top: 10px; padding: 9px 10px; border: 1px solid var(--bmr-border); border-radius: 9px; background: var(--bmr-bg); }\n.bmr-custom-color.is-active { border-color: var(--bmr-accent); background: var(--bmr-accent-soft); }\n.bmr-color-controls { display: flex; align-items: center; gap: 7px; }\n.bmr-color-input { width: 34px; height: 34px; flex: none; padding: 0; overflow: hidden; border: 1px solid var(--bmr-border-strong); border-radius: 8px; background: transparent; cursor: pointer; appearance: none; -webkit-appearance: none; }\n.bmr-color-input::-webkit-color-swatch-wrapper { padding: 2px; }\n.bmr-color-input::-webkit-color-swatch { border: none; border-radius: 5px; }\n.bmr-hex-input { width: 88px; flex: none; padding-inline: 8px; font-family: var(--bmr-code-font); font-size: 11.5px; text-transform: uppercase; }\n.bmr-color-controls .bmr-chip-btn { margin-left: auto; }\n.bmr-settings-foot { display: flex; flex: none; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 14px; border-top: 1px solid var(--bmr-border); background: color-mix(in srgb, var(--bmr-panel-bg) 88%, var(--bmr-bg)); }\n\n/* ── Shared buttons, chips and swatches ───────────────────────────────── */\n.bmr-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 32px; padding: 0 11px; border: 1px solid transparent; border-radius: 8px; background: transparent; color: var(--bmr-fg); font: inherit; font-size: 12px; font-weight: 500; line-height: 1; white-space: nowrap; cursor: pointer; transition: background .12s ease, color .12s ease, border-color .12s ease, filter .12s ease; }\n.bmr-btn:disabled { opacity: .42; cursor: default; }\n.bmr-btn-primary { border-color: var(--bmr-accent); background: var(--bmr-accent); color: var(--bmr-accent-contrast); font-weight: 600; }\n.bmr-btn-primary:hover:not(:disabled) { filter: brightness(1.07); }\n.bmr-btn-ghost { border-color: var(--bmr-border-strong); background: var(--bmr-panel-bg); color: var(--bmr-fg-secondary); }\n.bmr-btn-ghost:hover:not(:disabled) { background: var(--bmr-hover-bg); color: var(--bmr-fg); }\n.bmr-btn-danger { height: 30px; padding: 0 6px; color: var(--bmr-danger); }\n.bmr-btn-danger:hover:not(:disabled) { background: color-mix(in srgb, var(--bmr-danger) 10%, transparent); }\n.bmr-chip-btn { display: inline-flex; align-items: center; justify-content: center; height: 27px; padding: 0 10px; border: 1px solid var(--bmr-border-strong); border-radius: 999px; background: var(--bmr-panel-bg); color: var(--bmr-fg-secondary); font: inherit; font-size: 11.5px; line-height: 1; white-space: nowrap; cursor: pointer; transition: background .12s ease, color .12s ease, border-color .12s ease; }\n.bmr-chip-btn:hover { background: var(--bmr-hover-bg); color: var(--bmr-fg); }\n.bmr-chip-btn.is-active { border-color: var(--bmr-accent); background: var(--bmr-accent); color: var(--bmr-accent-contrast); font-weight: 600; }\n.bmr-swatches { display: inline-flex; align-items: center; gap: 2px; }\n.bmr-swatch-btn { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 28px; height: 28px; padding: 0; border: 1px solid transparent; border-radius: 8px; background: transparent; cursor: pointer; transition: background .12s ease, border-color .12s ease, transform .12s ease; }\n.bmr-swatch-btn:hover { background: var(--bmr-hover-bg); }\n.bmr-swatch-btn:active { transform: scale(.94); }\n.bmr-swatch-dot { display: block; width: 18px; height: 18px; border-radius: 999px; background: var(--swatch-color); box-shadow: inset 0 0 0 1px rgba(0, 0, 0, .12), 0 1px 2px rgba(0, 0, 0, .12); }\n.bmr-swatches-large { flex-wrap: wrap; gap: 6px; }\n.bmr-swatch-btn-lg { width: 32px; height: 32px; border-color: var(--bmr-border); background: var(--bmr-bg); }\n.bmr-swatch-btn-lg .bmr-swatch-dot { width: 20px; height: 20px; }\n.bmr-swatch-btn.is-active { border-color: var(--bmr-accent); background: var(--bmr-accent-soft); }\n.bmr-btn:focus-visible, .bmr-iconbtn:focus-visible, .bmr-tbtn:focus-visible, .bmr-swatch-btn:focus-visible, .bmr-chip-btn:focus-visible, .bmr-theme-btn:focus-visible, .bmr-selbtn:focus-visible, .bmr-outline-item:focus-visible, .bmr-note-main:focus-visible, .bmr-note-pin:focus-visible, .bmr-toast-action:focus-visible { outline: 2px solid var(--bmr-accent); outline-offset: 2px; }\n\n/* ── Selection toolbar ────────────────────────────────────────────────── */\n.bmr-selbar { display: flex; align-items: center; gap: 3px; max-width: calc(100vw - 16px); padding: 5px 6px; border: 1px solid var(--bmr-border-strong); border-radius: 12px; background: var(--bmr-panel-bg); color: var(--bmr-fg); box-shadow: var(--bmr-panel-shadow); font-family: var(--dsw-font-family, \"Segoe UI\", \"Microsoft YaHei\", sans-serif); font-size: 12px; white-space: nowrap; animation: bmr-pop-in .12s ease-out; }\n.bmr-vr { flex: none; width: 1px; height: 20px; margin: 0 2px; background: var(--bmr-border); }\n.bmr-selbtn { display: inline-flex; flex: none; align-items: center; gap: 5px; height: 30px; padding: 0 8px; border: none; border-radius: 8px; background: transparent; color: var(--bmr-fg); font: inherit; font-size: 12px; font-weight: 500; line-height: 1; white-space: nowrap; cursor: pointer; transition: background .12s ease, color .12s ease; }\n.bmr-selbtn:hover:not(:disabled) { background: var(--bmr-hover-bg); }\n.bmr-selbtn:disabled { opacity: .42; cursor: default; }\n.bmr-selbtn-ask { padding: 0 10px; background: var(--bmr-accent-soft); color: var(--bmr-accent-soft-ink); font-weight: 600; }\n.bmr-selbtn-ask:hover:not(:disabled) { background: var(--bmr-accent); color: var(--bmr-accent-contrast); }\n\n/* ── Find in document ─────────────────────────────────────────────────── */\n.bmr-search-pop { border-radius: 12px; }\n.bmr-findbar { display: flex; align-items: center; gap: 5px; width: 100%; min-width: 0; padding: 6px 6px 6px 11px; }\n.bmr-find-icon { display: inline-flex; flex: none; color: var(--bmr-fg-tertiary); }\n.bmr-find-input { flex: 1 1 120px; width: auto; min-width: 0; height: 32px; padding: 0 6px; border: 1px solid transparent; border-radius: 7px; outline: none; background: transparent; color: var(--bmr-fg); font: inherit; font-size: 12.5px; }\n.bmr-find-input:hover { background: var(--bmr-hover-bg); }\n.bmr-find-input:focus-visible { border-color: var(--bmr-accent); background: var(--bmr-bg); box-shadow: 0 0 0 3px color-mix(in srgb, var(--bmr-accent) 18%, transparent); }\n.bmr-find-input::placeholder { color: var(--bmr-fg-tertiary); opacity: 1; }\n.bmr-find-count { flex: none; min-width: 44px; padding: 0 2px; color: var(--bmr-fg-secondary); font-size: 11px; font-variant-numeric: tabular-nums; text-align: right; white-space: nowrap; }\n.bmr-find-count.is-empty { color: var(--bmr-danger); }\n.bmr-find-nav { display: flex; flex: none; align-items: center; gap: 1px; }\n.bmr-findbar .bmr-iconbtn { width: 28px; height: 28px; }\n.bmr-find-close { margin-left: 1px; }\n\n/* ── Outline ──────────────────────────────────────────────────────────── */\n.bmr-outline-body { padding: 8px 8px 10px; }\n.bmr-outline { display: flex; flex-direction: column; gap: 1px; }\n.bmr-outline-item { display: flex; align-items: flex-start; gap: 7px; width: 100%; padding: 7px 10px; border: none; border-radius: 7px; background: transparent; color: var(--bmr-fg-secondary); font: inherit; font-size: 12.5px; line-height: 1.45; text-align: left; cursor: pointer; transition: background .12s ease, color .12s ease; }\n.bmr-outline-item:hover { background: var(--bmr-hover-bg); color: var(--bmr-fg); }\n.bmr-outline-item.is-current { background: var(--bmr-accent-soft); color: var(--bmr-fg); }\n.bmr-outline-item.is-current .bmr-outline-text { color: inherit; }\n.bmr-outline-dot { flex: none; width: 4px; height: 4px; margin-top: .56em; border-radius: 999px; background: var(--bmr-fg-tertiary); opacity: .78; }\n.bmr-outline-item.is-current .bmr-outline-dot { width: 5px; height: 5px; background: var(--bmr-accent); opacity: 1; }\n.bmr-outline-text { display: -webkit-box; min-width: 0; overflow: hidden; overflow-wrap: anywhere; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }\n.bmr-outline-level-1 .bmr-outline-text { color: var(--bmr-fg); font-weight: 600; }\n.bmr-outline-level-2 .bmr-outline-text { font-weight: 500; }\n\n/* Typeset heading formulas in the outline and current-section label. The\n   clone is real KaTeX markup, so keep its baseline and scale to surrounding\n   12–12.5px UI text; wide formulas clip inside the existing clamp/overflow. */\n.bmr-heading-content { display: inline; }\n.bmr-heading-math { display: inline-block; max-width: 100%; vertical-align: baseline; white-space: nowrap; }\n.bmr-heading-math .katex { font-size: 1em; line-height: 1.2; }\n.bmr-heading-math.is-fallback { font-family: var(--bmr-code-font); font-size: .94em; }\n\n/* ── Empty states and annotation list ─────────────────────────────────── */\n.bmr-empty { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 28px 18px 24px; text-align: center; }\n.bmr-empty-icon { display: flex; align-items: center; justify-content: center; width: 48px; height: 48px; margin-bottom: 4px; border-radius: 14px; background: var(--bmr-accent-soft); color: var(--bmr-accent-soft-ink); }\n.bmr-empty-title { margin: 0; color: var(--bmr-fg); font-size: 13px; font-weight: 600; }\n.bmr-empty-hint { max-width: 256px; margin: 0; color: var(--bmr-fg-secondary); font-size: 12px; line-height: 1.6; }\n.bmr-notes-body { padding: 9px 10px 11px; }\n.bmr-notes-list { display: flex; flex-direction: column; gap: 4px; }\n.bmr-note-row { display: flex; align-items: flex-start; gap: 1px; border: 1px solid transparent; border-radius: 10px; transition: background .12s ease, border-color .12s ease; }\n.bmr-note-row:hover { border-color: var(--bmr-border); background: var(--bmr-hover-bg); }\n.bmr-note-main { display: flex; flex: 1 1 auto; align-items: stretch; gap: 9px; min-width: 0; padding: 9px 4px 9px 8px; border: none; border-radius: 10px; background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer; }\n.bmr-note-main:disabled { cursor: default; }\n.bmr-note-stripe { flex: none; width: 3px; min-height: 28px; border-radius: 3px; align-self: stretch; }\n.bmr-note-content { display: flex; flex-direction: column; gap: 4px; min-width: 0; }\n.bmr-note-quote { display: -webkit-box; overflow: hidden; color: var(--bmr-fg); font-size: 12px; font-weight: 500; line-height: 1.55; overflow-wrap: anywhere; white-space: pre-wrap; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }\n.bmr-note-quote.is-single { -webkit-line-clamp: 3; }\n.bmr-note-text { display: -webkit-box; overflow: hidden; color: var(--bmr-fg-secondary); font-size: 12px; line-height: 1.55; overflow-wrap: anywhere; white-space: pre-wrap; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }\n.bmr-note-meta { display: flex; align-items: center; gap: 8px; overflow: hidden; color: var(--bmr-fg-tertiary); font-size: 10.5px; text-overflow: ellipsis; white-space: nowrap; }\n.bmr-note-missing { flex: none; color: var(--bmr-danger); font-weight: 500; }\n.bmr-note-main:disabled .bmr-note-quote, .bmr-note-main:disabled .bmr-note-text { opacity: .7; }\n.bmr-note-delete { margin-top: 6px; opacity: .78; }\n.bmr-note-row:hover .bmr-note-delete, .bmr-note-delete:focus-visible { opacity: 1; }\n\n/* ── Annotation editor ────────────────────────────────────────────────── */\n.bmr-ann-body { display: flex; flex-direction: column; gap: 11px; padding: 12px 16px 14px; }\n.bmr-ann-quote-wrap { padding: 9px 11px; border: 1px solid var(--bmr-border); border-radius: 9px; background: var(--bmr-bg); }\n.bmr-ann-quote { max-height: 104px; margin: 0; padding: 0; overflow: auto; border: none; background: transparent; color: var(--bmr-fg); font-size: 12.5px; line-height: 1.65; overflow-wrap: anywhere; white-space: pre-wrap; scrollbar-width: thin; }\n.bmr-textarea { width: 100%; min-height: 96px; padding: 9px 11px; resize: vertical; border: 1px solid var(--bmr-border-strong); border-radius: 9px; outline: none; background: var(--bmr-bg); color: var(--bmr-fg); font: inherit; font-size: 12.5px; line-height: 1.65; }\n.bmr-ann-foot { display: flex; flex: none; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 10px; padding: 9px 12px 10px 14px; border-top: 1px solid var(--bmr-border); background: color-mix(in srgb, var(--bmr-panel-bg) 88%, var(--bmr-bg)); }\n.bmr-ann-foot-end { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 5px; margin-left: auto; }\n.bmr-autosave { display: inline-flex; align-items: center; gap: 4px; margin-right: 2px; color: var(--bmr-fg-tertiary); font-size: 10.5px; white-space: nowrap; }\n.bmr-autosave.is-error { color: var(--bmr-danger); font-weight: 600; }\n\n/* ── Ask Agent ────────────────────────────────────────────────────────── */\n.bmr-ask-body { display: flex; flex-direction: column; gap: 10px; padding: 12px 16px 13px; }\n.bmr-ask-excerpt { padding: 9px 12px 10px; border: 1px solid var(--bmr-border); border-radius: 10px; background: var(--bmr-bg); }\n.bmr-ask-excerpt-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 4px; }\n.bmr-ask-excerpt-head .bmr-mini-label { flex: none; margin: 0; }\n.bmr-ask-context { min-width: 0; overflow: hidden; color: var(--bmr-fg-secondary); font-size: 10.5px; text-overflow: ellipsis; white-space: nowrap; }\n.bmr-ask-quote { max-height: 116px; margin: 0; overflow: auto; color: var(--bmr-fg); font-size: 12.5px; line-height: 1.68; overflow-wrap: anywhere; white-space: pre-wrap; scrollbar-width: thin; }\n.bmr-ask-note { margin: 8px 0 0; padding-top: 8px; border-top: 1px solid var(--bmr-border); color: var(--bmr-fg-secondary); font-size: 12px; line-height: 1.55; overflow-wrap: anywhere; }\n.bmr-ask-note span { color: var(--bmr-fg); font-weight: 600; }\n.bmr-ask-chips { display: flex; flex-wrap: wrap; gap: 6px; }\n.bmr-ask-input { min-height: 90px; }\n.bmr-callout { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 8px 10px; border-radius: 8px; background: var(--bmr-accent-soft); color: var(--bmr-fg-secondary); font-size: 11.5px; line-height: 1.55; }\n.bmr-callout strong { color: var(--bmr-fg); font-weight: 600; }\n.bmr-callout-warn { background: color-mix(in srgb, var(--bmr-danger) 12%, var(--bmr-bg)); color: var(--bmr-danger); font-weight: 500; }\n.bmr-ask-foot { display: flex; flex: none; flex-direction: column; gap: 7px; padding: 9px 16px 12px; border-top: 1px solid var(--bmr-border); background: color-mix(in srgb, var(--bmr-panel-bg) 88%, var(--bmr-bg)); }\n.bmr-ask-hint { color: var(--bmr-fg-tertiary); font-size: 10.5px; line-height: 1.4; }\n.bmr-ask-hint.is-error { color: var(--bmr-danger); }\n.bmr-ask-actions { display: flex; align-items: center; justify-content: flex-end; gap: 7px; }\n\n/* ── Toast ────────────────────────────────────────────────────────────── */\n.bmr-toast { position: fixed; left: 50%; bottom: 26px; transform: translateX(-50%); display: flex; align-items: center; gap: 9px; max-width: min(540px, calc(100vw - 32px)); padding: 9px 12px 9px 13px; border: 1px solid color-mix(in srgb, var(--bmr-fg) 72%, var(--bmr-bg)); border-radius: 11px; background: var(--bmr-fg); color: var(--bmr-bg); box-shadow: 0 12px 32px rgba(0, 0, 0, .24); font-family: var(--dsw-font-family, \"Segoe UI\", \"Microsoft YaHei\", sans-serif); font-size: 12.5px; line-height: 1.4; white-space: normal; animation: bmr-toast-in .16s ease-out; }\n.bmr-toast-dot { flex: none; width: 6px; height: 6px; border-radius: 999px; background: var(--bmr-accent); }\n.bmr-toast-text { min-width: 0; overflow-wrap: anywhere; }\n.bmr-toast-action { flex: none; margin-left: 3px; padding: 4px 9px; border: none; border-radius: 7px; background: color-mix(in srgb, var(--bmr-bg) 18%, transparent); color: inherit; font: inherit; font-size: 12px; font-weight: 600; cursor: pointer; }\n.bmr-toast-action:hover { background: color-mix(in srgb, var(--bmr-bg) 28%, transparent); }\n\n@keyframes bmr-pop-in { from { opacity: 0; transform: translateY(-4px) scale(.985); } to { opacity: 1; transform: translateY(0) scale(1); } }\n@keyframes bmr-toast-in { from { opacity: 0; transform: translate(-50%, 8px); } to { opacity: 1; transform: translate(-50%, 0); } }\n\n@media (prefers-reduced-motion: reduce) {\n  .bmr-popover, .bmr-selbar, .bmr-toast { animation: none; }\n  .bmr-progress-fill, .bmr-note-pin, .bmr-tbtn, .bmr-btn, .bmr-chip-btn, .bmr-swatch-btn, .bmr-outline-item, .bmr-note-row, .bmr-frontmatter > summary svg { transition: none; }\n}\n"
      }
    }
  })
});
