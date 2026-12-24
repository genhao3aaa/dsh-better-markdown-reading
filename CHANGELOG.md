# Changelog

All notable changes to Better Markdown Reading are recorded here. The project follows [Semantic Versioning](https://semver.org/).

## [1.0.1] — 2026-12-24

### Changed — fast-scroll smoothness (third pass)

- Active-section label/title/aria and the outline current row now commit only after a scroll burst settles (140 ms trailing idle timer; Chromium `scrollend` is not used because it fires after each wheel tick). During the burst only a ref changes. Programmatic 5 s / 30,000 px probe: full-document layouts **25 → 5**, layout time **913.7 → 192.3 ms**, ≥40 ms layouts **3 → 1**, label text/title/aria mutations **94 → 6**, label resizes **14 → 4**, rAF p99 **50.1 → 4.4 ms**, long tasks **11 → 5**.
- Hardened the idle gate: a scroll timestamp lets a pending heading commit even if an outline jump cleared the timer, and the idle settle re-reads the final `scrollTop` instead of trusting the last rAF (one cached-offset binary search). Outline jumps still commit immediately. `npm run check` adds guards for both.
- **Native CDP `mouseWheel` pass** (real DSH Web UI, headless Edge 159, 436,764 B fixture; final D3395535 vs B9B5): continuous rapid up/down alternation (40 events / 90 ms apart) went from **31–33 layouts / 628–1,124 ms** to **3–4 / 60–91 ms**, rAF p99 **41.8–100 → 4.4–8.3 ms**, annotated long tasks **28–33 / 2,209–2,465 ms → 2 / 142–197 ms**, in-scroll label updates **140–148 → 0–4**. Bursty flicks with a 270 ms gap between alternating 3-tick bursts improved **34–36 layouts / 683–823 ms → 15 / 295–372 ms**, rAF p99 **42–58 → 37–50 ms**, in-scroll label updates **148 → 48**; the 140 ms timer still expires once per burst there. A tested optional 320 ms-idle variant collapses that pattern to **4 layouts / 90–142 ms, rAF p99 4.5–8.5 ms, 0 in-scroll commits**; kept under `team/optional-idle320/` and not deployed in this pass.
- Residual cost: the remaining full layouts are host `MarkdownText` lazy Shiki activations amplified by the sticky toolbar (33–53 ms each); the single post-stop label commit is ~34 ms. Version bumped to 1.0.1 and `dist/dsh-better-markdown-reading-1.0.1.tgz` rebuilt with the verified D3395535 bundle.

### Changed — reading performance (second pass)

- Memoised the exported reader against only the seven props it consumes, so the preview host's per-scroll store writes no longer re-render the reader tree (coverage: 503–721 reader renders per 8 s → 6–7 while active heading still changes six times; annotated scroll script 1090→588 ms, plain 887→571 ms).
- Heading models now cache/reuse per element and signature, return the previous array when unchanged, and hydrate sanitised KaTeX HTML lazily only for the current section and outline rows actually painted. Settled revisions collect headings and stats in the layout pass before paint; rapid bursts use a trailing throttle/settle instead.
- Replaced the per-chunk geometry/highlight loop with one coalesced derived geometry+search rAF (200 ms stream throttle, 120 ms passive-DOM settle) and a `textEpoch` that remounts CSS Highlight Ranges after Shiki/wrap node replacement. First-commit, ResizeObserver-baseline and fonts-ready guards remove duplicate heading/geometry measures; the zero-annotation highlight effect now exits before building the text index.
- Added rapid-content-burst detection by inter-update interval (independent of `eof`) with a 500 ms trailing full heading-offset settle; streaming/append geometry now reuses the append-only heading-offset path when the reader stays mounted.
- `countReadingStats` is a single allocation-free visible-text scanner (1 MB 13.7→8.5 ms; full parity with the old pipeline on 10,588 cases and 400 in-check random inputs). `resolveAnnotation` searches nearest-first from the stored offset; element-boundary selections use `Range.comparePoint` binary search instead of scanning every text entry; `mergeClientRects` groups lines by binary search.
- Search ranges are cached per query; Enter/Shift+Enter swaps only the current Highlight instead of rebuilding 500 Ranges. `OutlinePanel`/`OutlineItem`/`NotesPanel`/`HeadingContent` are memoised. Draft/attachment subscriptions moved from the reader into the mounted Ask panel; annotations persist only after a real edit; `aria-valuenow` writes only on whole-percent changes; selectionchange is ignored without an open selection.
- Reading stats and the docmeta row are hydrated before first paint for settled documents; rapid streams reserve the row with `aria-busy` instead of shifting content when stats arrive.

### Fixed

- CSS Highlights no longer go stale after Shiki lazy highlighting or wrap toggles replace text nodes (ranges are rebuilt from the fresh text index even when match offsets and geometry are unchanged).
- A heading whose KaTeX became typeset while its plain text label stayed identical (streaming TeX → settled math) now replaces its old text-only segments and hydrates the real formula.
- A selection in a just-appended streaming tail resolves its section from a flushed heading list; outline/heading state is cleared and rebuilt synchronously on document switch.
- Annotation reuse/caching no longer returns a stale heading model when only math/structure changed; lazy math HTML cache is keyed by extraction segment so a reused KaTeX root with a changed formula cannot return old HTML.
- First frame after settling no longer leaves the outline disabled or stats missing while deferred timers run.

### Verification

- `npm run check` passes: adds parity/fuzz tests for the stats scanner, element-boundary selection binary search and fallback, outward annotation search, large rect merging, cached/lazy heading models (including streaming TeX → KaTeX), and source/bundle hot-path guards.
- Real DSH Web UI (isolated profile, headless Edge 159, 1440×900): functional smoke **29/29 pass, 0 console errors** (long doc 163 headings/194 KaTeX, outline, search Enter/Shift+Enter 500+ results, 8 annotations/4 pins, Shiki, document switching, streaming settle).
- 3-rep benchmark vs clean old build: 120 real append chunks script **45.0→22.2 ms/chunk** plain and **40.6→20.6 ms/chunk** annotated; long-task total **−41% / −51%**; annotated stream `resolveAnnotation` 960→320, `gBCR` 5420→2160; search typing wall 114.8→58.0 ms, script 36.5→18.7 ms. Full numbers and caveats: `.local/perf/out/before-after-final2-report.md`.
- Known limitation: the host remounts the reader DOM on every auto-refresh chunk (verified by DOM/`useId`/observer probes), so each chunk still performs one synchronous mount initialisation and may carry a host long task; an intermediate build's very low Shiki/scroll layout numbers were not reproduced on the final guard build (plugin DOM operations are unchanged), so treat layout/long-task timings as host-sensitive.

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
