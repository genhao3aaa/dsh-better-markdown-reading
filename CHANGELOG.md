# Changelog

All notable changes to Better Markdown Reading are recorded here. The project follows [Semantic Versioning](https://semver.org/).

## [1.0.0] — 2026-12-23

### Added

- Deep Read viewer for `.md` / `.markdown` file previews in DeepSeek Harness, selectable from the preview's viewer menu alongside the built-in Markdown renderer.
- Typography controls: font family and custom font, font size, line height, paragraph gap and content width; five reading themes plus a custom background with WCAG AA contrast derivation.
- Sticky toolbar, automatic table of contents, reading stats, collapsed frontmatter, and a progress bar.
- Outline and current-section labels now **typeset KaTeX formulas in headings** (inline and display math, including mixed bold/code/formula headings) while accessible names, tooltips and Agent prompts receive clean `$…$` TeX text.
- In-document find with all-match highlights, active-match stepping (Enter / Shift+Enter), and a 500-result probe.
- In-place five-colour highlights, annotation cards, note pins, annotation list, undoable delete and Markdown export; anchors relocate by offset and surrounding context.
- Selection-to-Agent flow with quick intents, safe composer insertion, revision guard and clear disabled states.
- Bilingual zh/en interface and metadata, keyboard/focus handling, reduced-motion support and a 36×36 vector icon.

### Changed — performance

- Shared, lazily built visible-text index cache replaces repeated full-document indexing during outline collection, annotation geometry, highlighting, searching and selection.
- No annotation geometry work, observers or text indexing when a document has no annotations; cached indexes and anchors are reused when typography or width changes.
- Scroll HUD no longer re-renders React per frame: progress is written through refs, heading offsets are cached and binary-searched, and active section only updates on change.
- Sticky toolbar uses an opaque theme background instead of a per-frame `backdrop-filter` blur.
- Mutation observation is narrowed to meaningful content changes and coalesced; excluded chrome (copy buttons, hidden MathML) does not trigger measurement.
- `buildTextIndex` rejects skipped subtrees without walking their text, joins text once, and `createRangeForOffsets` uses binary search.
- Annotation highlight repaint is keyed by id/colour plus geometry, so typing a note does not rebuild the index.

### Fixed

- Math in heading text is no longer duplicated/garbled in the outline, current-section label, selection heading or Ask prompt.
- Scroll progress state no longer causes a full reader render on each scroll frame.
- Selection state is only cleared on scroll when it is actually open.

### Verification

- `npm run check` covers manifest, contrast, pure helpers, heading model sanitisation, scroll math, hot-path guards and built bundle syntax.
- Component-level headless Chromium check over the real DSH MarkdownText/KaTeX primitives and reader code: 113 assertions for formula headings, outline interactions, clamping, current-section rendering, search, notes and progress.
- Built release archive verified for required files and absence of dependencies, scratch files and local credentials.
