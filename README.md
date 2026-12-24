# Better Markdown Reading · 精读

English | [中文](README.zh.md)

> **Archived 2026-12-24 — no longer maintained.** Kept for history only; the 1.0.x reader still janked on very large fast-scroll documents, so a from-scratch rewrite is planned separately.

A calm, long-form Markdown reader for **DeepSeek Harness (DSH)** file previews. Open a `.md` or `.markdown` file and the right-hand preview starts in **Deep Read**, keeping the host's GFM, KaTeX math, code copy/wrap and image handling while adding typography controls, reading themes, a typeset table of contents, in-document search, in-place highlights and notes, and selection-to-Agent questions.

> Tested with DSH Desktop/Web `0.3.0-rc.4`; compatible range: `>=0.3.0-rc.1 <0.4.0-0`.

## Highlights

- **Comfortable reading** — font family, size, line height, paragraph spacing, measure and five contrast-checked reading themes (plus any custom background).
- **Outline that typesets math** — headings containing inline or display formulas render real KaTeX in the contents list and current-section label, while tooltips, accessible names and Agent prompts receive clean `$…$` TeX text.
- **Find in document** — `Ctrl+F` (or the toolbar button) highlights matches in rendered text and steps through them, without matching hidden MathML or Markdown syntax.
- **In-place highlights and notes** — five highlight colors, annotation cards, note pins, an annotation list with jump/delete/undo, and Markdown export. Anchors relocate by offset and surrounding context when the document changes.
- **Ask the Agent about a passage** — explain, summarize, critique, give an example, translate or ask a custom question with document name, section, quote and note attached.
- **Built for long documents** — parent scroll renders are memo-blocked, steady scrolling does no per-frame React render, no per-heading layout read and no text-index rebuild; settled headings/stats hydrate before paint while bursts coalesce. See [Performance](#performance).

## Screenshots

**Typeset math in the outline.** The demo article is synthetic. Formula headings render as real KaTeX in the contents list and in the current-section label.

![Deep Read reading view with an open outline containing typeset formulas](docs/screenshots/reading.png)

**Highlights and notes.** Selection highlights, a note pin and the annotations panel.

![Deep Read annotations view with highlights and the notes panel](docs/screenshots/annotations.png)

## Features

### Typography and themes

- **Font size:** 13–30 px; quick `−` / `+` buttons in the toolbar, sliders in the settings panel.
- **Prose font:** follow the app, sans serif, serif, Kai / literary, FangSong, monospace, or any installed custom font (comma-separate multiple names).
- **Line height:** 1.40–2.40; **paragraph gap:** 8–32 px; **content width:** 560–1100 px (capped by the preview pane, with a hint in settings).
- **Five reading backgrounds:** paper, eye-care green, warm apricot, mist and night, plus any custom hex colour. Body, secondary and tertiary text, links, selected states, primary-button text and danger text are derived for WCAG AA contrast (≥4.5:1); arbitrary custom backgrounds move toward an ink and semantic palette that actually meets the target rather than simply inverting.
- **Remembered:** typography and background choices persist in local browser storage (`dsh.bmr.settings.v1`) across documents and sessions.

### Outline, reading stats and formulas

- Click **Contents** in the sticky toolbar to open the outline. It is built from the rendered `h1`–`h6`; click an item to jump, scroll to track the current section, and reopen on the highlighted active entry.
- **Formula headings are typeset.** KaTeX rendered inside a heading is cloned (with hidden MathML, ids, links and event handlers removed) into the outline item and the current-section label, so `### 条件平衡常数 \(K'\)` appears as real typeset math instead of duplicated raw TeX. Wide formulas clip inside the existing two-line clamp instead of widening the panel.
- The fold and controls remain plain HTML buttons: level indentation, active styling, `aria-current`, accessible names, tooltips and focus restoration are preserved. Every heading also carries a clean plain-text label — e.g. `Conditional equilibrium constant $K'$` — used by titles, screen-reader names and Ask prompts.
- **Reading stats:** estimated units and reading time excluding formulas, code and link destinations, plus the annotation count.
- **Frontmatter:** leading YAML metadata collapses into a quiet “Document details” disclosure.

### Find in document

- Click **Find** in the toolbar, or press `Ctrl+F` while reading inside the preview.
- Matching is live over rendered text: all matches are highlighted and the active one is brought into view. `Enter` steps forward, `Shift+Enter` steps backward, and `Esc` or the close button ends the search.
- Search runs on rendered text, so Markdown syntax, button labels and hidden KaTeX MathML are not matched.
- Up to 500 matches are displayed per query; a longer result list is marked with `+` (exactly 500 is not mislabelled). The active match has higher highlight priority, and glyph colours remain untouched.

### In-place highlights and notes

- Select text in the article to reveal the selection toolbar: five highlight colours (yellow, green, blue, pink, purple), **Note**, and **Ask Agent**.
- Highlights are painted with the browser **CSS Custom Highlight API** beneath the glyphs, preserving original text colour and contrast in light and dark reading themes.
- Choosing **Note** creates a highlight and opens the annotation editor immediately; every edit is written to local storage and the card reports save status. A failed write says **Save failed** rather than claiming success.
- Click an existing highlight to open its annotation editor. The toolbar's **Notes** button opens the annotation list: jump to the passage, edit, delete (with Undo and a restored confirmation), or copy all annotations as Markdown.
- Annotations are stored per absolute document path in `localStorage` (`dsh.bmr.annotations.v1:<absolute path>`). When a document changes, anchors relocate by offset first and then by surrounding context and distance; annotations that cannot be located are marked **Text changed**.
- Limits: 500 annotations per document; 4000 characters each for a quoted passage and a written note.

### Ask the Agent about a passage

- Select text and choose **Ask Agent**, or open **Ask Agent** from an annotation card.
- Choose a quick intent — Explain, Summarize, Critique, Example, Translate — or type a custom question.
- The outgoing message includes the document name, clean section heading, selected quote and your note when present.
- **Empty composer (no text and no attachments):** the question is submitted through the current session's input channel, like pressing `Enter` in the composer. The host decides whether to send, queue, or reject, and reports the outcome in the composer; this plugin never calls a model directly.
- **Existing draft or attachments:** never auto-sent and never overwritten. Existing text, reference chips and attachments are preserved; the context and question are inserted after the current composer caret/selection with a revision guard, for you to review and send. If the draft changed after opening the panel and insertion is refused, the panel stays open and asks you to retry.
- When the current session cannot send messages (for example a read-only or one-shot child), the composer is busy submitting, or the editor channel is unavailable, **Ask Agent** is disabled with an explanation; no panel opens and nothing is sent.

### Interaction and accessibility

- Open dialogs are keyboard-operable: `Tab` stays inside a panel, and `Esc` closes it and returns focus to the previously focused control.
- Full Chinese and English copy, `aria-label`, `aria-pressed`, `role="dialog"` / `role="status"`, and `prefers-reduced-motion` support.
- Floating panels clamp and flip against the viewport. On narrow preview panes the toolbar first hides the current-section label and then collapses button captions, keeping accessible names and tooltips.
- Note pins are 24×24 px; their screen-reader label includes an excerpt of the quoted passage. Undoing a deletion shows its own confirmation.
- The progress bar keeps `role="progressbar"` and an `aria-valuenow` updated through a DOM ref only when the whole percent changes, not on every scroll frame.

## Performance

The reader wraps the host's memoised `MarkdownText`; the plugin only layers typography, outline, find, annotations and the scroll HUD. A second pass on 2026-12-24 profiled the real DSH Web preview (isolated profile, headless Edge 159, 1440×900; 436,764 B fixture with 163 headings, 40 code blocks and 194 KaTeX formulas; same scripts/environment, median of 3) to see what still did repeated work while reading. Harnesses and raw results live under `.local/perf/`, `.local/algorithm-audit/` and `.local/audit-reader/` (development artifacts, not packed); the first 1.0.0 pass is recorded in [CHANGELOG](CHANGELOG.md).

| Hot spot found | This pass | Observed |
| --- | --- | --- |
| The preview writes `scrollTop` to its store on every scroll, re-rendering the slot subtree; the reader ran **503–721 times per 8 s** while only 6 active headings changed. | `React.memo` around the exported reader compares only the seven props it consumes (`content`, `resourceAddress`, `t`, `useResource`, `useInput`, `inputActions`, `useSession`); the HUD still updates by refs. | Coverage: **503–721 → 6–7** reader renders per 8 s (119–259 `readerPropsEqual` calls show rejected parent renders). Annotated scroll script **1090 → 588 ms**, task time **4011 → 2718 ms**; plain script **887 → 571 ms**; paced p95 ~18 ms at 60 fps. |
| A long document eagerly cloned every heading's KaTeX HTML (5.6/16.4/30.1 ms for 50/150/300 math headings; ~0.58 MB retained at 150); every content change rebuilt heading models; zero annotations still built the full text index in an effect. | Heading models are cached and reused; KaTeX HTML **hydrates lazily**, only for the current section and outline rows actually painted; zero-annotation documents skip annotation geometry and highlights. Settled revisions collect headings and stats in the layout pass so the outline and stats are present at first paint. | Zero-annotation scrolling: `buildTextIndex`, `collectHeadingModels`, `countReadingStats` all **0**. Cold long reader root **1709.7 → 1532.2 ms**, settled **2152.9 → 2041.4 ms**; cold small **900.1 → 692.9 ms**; soft long **1039.5 → 942.5 ms**, settled **1596.8 → 1547.3 ms**. |
| Each stream/append chunk re-ran stats, headings, geometry and search; `MutationObserver` could cause a second index and measure; after Shiki replaced text nodes, CSS Highlight Ranges pointed at removed nodes; `resolveAnnotation` scanned all occurrences; element-boundary selection tested every entry with `intersectsNode`. | One coalesced geometry+search refresh (rAF, 200 ms throttle, 120 ms passive-DOM settle); rebuilt indexes bump `textEpoch` to remount CSS Highlight Ranges; `resolveAnnotation` searches nearest-first from the old offset; element boundaries use `Range.comparePoint` binary search; `mergeClientRects` groups with binary search; `countReadingStats` is one pass (1 MB 13.7→8.5 ms; 10,588-case parity plus in-check random parity); rapid content bursts (detected by inter-update time, not just `eof`) throttle headings/search/geometry and debounce stats for 320 ms, with a 500 ms trailing full offset settle. | 120 real append chunks: plain per-chunk script **45.0 → 22.2 ms**, long-task total **13021 → 7738 ms** (−41%); annotated per-chunk script **40.6 → 20.6 ms**, long-task total **12742 → 6298 ms** (−51%). Annotated stream: `resolveAnnotation` **960 → 320**, `gBCR` **5420 → 2160** (−60%), `collectHeadingModels` **40 → 24**, `HeadingContent` renders **80 → 40**. |
| Search stepping rebuilt all 500 Ranges; outline/notes/heading DOM re-rendered with unrelated state; typing in the main composer re-rendered the reader; opening a document with no annotations still wrote `localStorage`. | Search Ranges are cached per query and Enter/Shift+Enter swaps only the current Highlight; `OutlinePanel`/`OutlineItem`/`NotesPanel`/`HeadingContent` are memoised; draft/attachment subscriptions live only in the mounted Ask panel; annotations persist only after a real edit; `aria-valuenow` is written only when the whole percent changes. | Search 9 keystrokes: total wall **114.8 → 58.0 ms**, script **36.5 → 18.7 ms**; per-key median wall **12.0 → 6.2 ms**, script **4.16 → 2.10 ms**; still 500+ matches with 500+1 highlights and working Enter/Shift+Enter. No storage write on opening an unannotated document. |
| Stats/annotation rows appearing asynchronously shifted the article down; selection heading lookup re-extracted headings; Shiki activation re-measured annotation positions with layout cost. | Settled content computes stats in the layout pass; rapid streams reserve the `bmr-docmeta` row with `aria-busy`; selection headings read the cached models, and a selection in a streaming tail flushes pending heading work first. | No docmeta height jump on open/switch; outline button usable 6–12 ms after heading DOM arrives in the headless smoke; selection heading lookup **1.7 → 0.2 ms** in the real-DOM microbench; Shiki activation + annotations: wall **263 → 224 ms**, layout **46 → 38 ms**, long tasks **1 → 0** in the same probe. |

Steady-state scrolling therefore performs **zero text-index builds**, **zero per-heading layout reads** and **zero plugin-state React renders** until the active heading changes; parent scroll-store renders are rejected by the memo comparator. Scrolling stays native browser scrolling.

**Measured caveats**

- Environment: real DSH Web UI, isolated profile and test workspace, headless Edge 159 at 1440×900; median of 3 reps per scenario. BEFORE is the old `lib/client.js` (201,529 B, SHA256 `B453B6CC…`), AFTER is the second-pass build (222,885 B, SHA256 `B9B51E31…`); the fast-scroll pass is in the next subsection. Absolute milliseconds include DSH boot, `MarkdownText` parsing and Shiki warm-up; cold/soft opens vary with host CPU/cache (cold reader root ranged 1436–2192 ms across runs), so compare same-condition deltas and operation counts rather than cross-machine milliseconds. Full tables: `.local/perf/out/before-after-final2-report.md`.
- The host **remounts the whole reader DOM on every file-append auto-refresh** (verified with DOM node, `useId`, observer and state resets; this predates these changes and is host slot behaviour). Each chunk therefore still performs one synchronous heading/stats initialization on the fresh mount; this pass cuts its work with lazy KaTeX, model caching, the one-pass stats scanner and fewer duplicate geometry/offset measures. The cross-chunk 200 ms throttle applies only while the reader stays mounted. An auto-refresh chunk can still carry a host long task (116/120 plain, 104/120 annotated).
- Annotation/search highlights may lag up to ~200 ms during a rapid stream burst; stats and final offsets settle within 320–500 ms after it pauses. Static opens and the outline hydrate in the first layout pass.
- Some layout/Shiki timing probes are host- and timing-sensitive (single-run trace layout can vary by hundreds of ms between otherwise identical runs); the stable signals are operation counts (e.g. `gBCR` 5300/5420→2120/2160) and script totals above. An intermediate verification build (0F9B8918) recorded faster cold/soft opens and a lower Shiki activation layout; the final guard build keeps its streaming/offset wins and remains faster than BEFORE on open, but cold reader-phase long tasks rose slightly (1→2, 306→371 ms; total cold long tasks 6→5).
- `resolveAnnotation` stays exact for ordinary quotes (≤6000 occurrences); beyond that it inspects the 6000 occurrences nearest the old offset instead of the leftmost 6000. A leftward offset shift after deletion still takes the full scan and remains a known hot spot.
- Empty/headingless documents show no placeholder row; whitespace-only bodies report zero stats.

### Fast scroll (third pass)

Fast-scroll traces on the same 436,764 B fixture found the remaining stutter was not React work: the sticky toolbar rewrote its current-section text on every active-heading change, and Chromium then laid out the whole reader (17–18k layout objects, ≈36 ms per change; 21 changes → 25 layouts / 913.7 ms in a 5 s, 30,000 px programmatic probe). Hiding the label left only the four host Shiki layouts.

The active heading now commits only after scrolling settles (140 ms trailing idle timer; `scrollend` is not used because Chromium emits it after each wheel tick). Mid-burst only a ref changes; the idle settle re-reads the final `scrollTop`, and a scroll timestamp keeps a pending heading from ever sticking after an outline jump. Outline jumps still commit immediately.

Programmatic 5 s / 30,000 px probe, before → after: full-document layouts **25 / 913.7 ms → 5 / 192.3 ms**, layouts ≥40 ms **3 → 1**, label text/title/aria mutations **94 → 6**, label resizes **14 → 4**, rAF p99 **50.1 → 4.4 ms**, long tasks **11 → 5**. Of the remaining 192.3 ms layout, 158.7 ms is four host `MarkdownText` Shiki activations (33–53 ms each) that the sticky toolbar still amplifies; the last is the single post-stop label commit (33.6 ms).

**Native CDP `mouseWheel` pass** (headless Edge 159, same fixture, 36 events in 12 alternating bursts over 4.1 s + 0.9 s settle; D3395535 vs B9B5):

- Continuous rapid alternation (40 events, 90 ms apart, up/down): layouts **3–4 / 60–91 ms vs 31–33 / 628–1,124 ms**, rAF p99 **4.4–8.3 ms vs 41.8–100 ms**, annotated long tasks **2 / 142–197 ms vs 28–33 / 2,209–2,465 ms**, label text/title/aria updates during scroll **0–4 vs 140–148**. This is the smooth continuous-scroll case.
- Bursty flicks (3 wheel ticks 45 ms apart, then a 270 ms gap before the opposite burst): layouts **15 / 295–372 ms vs 34–36 / 683–823 ms**, rAF p99 **37–50 ms vs 42–58 ms**, label updates during scroll **48 vs 148**. The 140 ms idle timer expires in each 270 ms gap, so each burst still commits once and lays out the reader once: ~2.3× less work than before, not eliminated for pause-between-flicks scrolling. A tested optional variant with a 320 ms idle window collapses that pattern to **4 layouts / 90–142 ms, rAF p99 4.5–8.5 ms, 0 in-scroll label commits** (label commits ~322 ms after stop); it is kept in `team/optional-idle320/` and was not deployed in this pass.

The visible label stays on the previous section while a burst is in flight and catches up when it pauses. Native-wheel numbers are real DSH Web UI (isolated profile, 1440×900); final build D3395535 (224,717 B), release version 1.0.1.

## Install

### DSH Desktop / Web

1. Download the latest release archive `dsh-better-markdown-reading-1.0.1.tgz` from [Releases](https://github.com/genhao3aaa/dsh-better-markdown-reading/releases) (or clone this repository).
2. In DSH open **Plugins** and add the release archive or local repository directory. Confirm both the bundle row and the `better-markdown-reading` plugin row are enabled.
3. Open any `.md` / `.markdown` file in the right preview. Use the preview's viewer menu to switch between **精读** and the built-in **Markdown** viewer at any time.

For a CLI-managed profile, install the release archive with DSH's plugin command:

```sh
dsh plugin --profile web add https://github.com/genhao3aaa/dsh-better-markdown-reading/releases/download/v1.0.1/dsh-better-markdown-reading-1.0.1.tgz
```

Maintainers: see [docs/RELEASE.md](docs/RELEASE.md) for the packaging, GitHub release and catalog checklist.

## Development

```sh
# install the one build dependency
npm install

# build lib/index.js and lib/client.js
npm run build

# dependency-free checks: manifest, contrast, helpers, heading model, scroll cache, bundle smoke
npm run check

# rebuild while editing
npm run build:watch
```

Node.js 20+ is required for the build scripts. The built `lib/` files are committed so a release archive works without an install step.

### Project layout

| Path | Purpose |
| --- | --- |
| `package.json`, `cordis.patch.yml` | bundle manifest and profile plugin row |
| `locale/zh.json`, `locale/en.json` | Plugin Manager title and description metadata |
| `icon.svg` | 36×36 vector icon (document, highlighter stroke, annotation dot) |
| `src/index.js` | Host-side marker plugin |
| `src/client/index.jsx` | Client activation: Deep Read viewer metadata and `sidebar.right.tab.document` renderer |
| `src/client/reader.jsx` | Reader orchestration: typography, outline, selection, annotations, find, Ask, scroll HUD and geometry cache |
| `src/client/heading-model.js` | Pure heading extraction from rendered DOM; clean plain-text labels and sanitised KaTeX clones |
| `src/client/heading-view.jsx` | `HeadingContent`: renders structured heading segments in the outline and current-section label |
| `src/client/scroll-metrics.js` | Pure progress and cached-heading binary-search helpers |
| `src/client/ui.jsx` | Settings, outline, notes, Ask, find bar and floating-panel base |
| `src/client/markdown-dom.js` | Pure helpers: frontmatter, stats, cached text index, range/anchor resolution, find matching, image URLs |
| `src/client/storage.js` | Settings/annotation storage, anchor migration, palettes, CSS variables, Markdown export |
| `src/client/constants.js` | Defaults, ranges, themes, fonts, highlight/search fills |
| `src/client/styles.css` | Reader and panel styles scoped under `bmr-`; theme tokens injected inline |
| `src/client/i18n.js` | Chinese/English interface copy and quick prompts |
| `src/client/icons.jsx` | Dependency-free hand-drawn 24 px line icons |
| `scripts/build.mjs`, `scripts/check.mjs` | esbuild build and dependency-free checks |
| `docs/RELEASE.md` | Maintainer release checklist |
| `lib/index.js`, `lib/client.js` | Built artifacts; `lib/client.js` registers lazily through `window.__ModuleLoader__` |

### Implementation notes

- **Host rendering reused:** the article body is rendered by `MarkdownText` from `@deepseek-ai/dsh-client-ui-primitives/client`, keeping GFM, math, code highlighting, footnotes and image resolution aligned with the host. The plugin layers controlled typography and reading tools around it; it does not re-parse Markdown on scroll.
- **Math in the outline:** heading DOM is walked once per content revision. Ordinary inline markup is flattened to text; a `.katex` subtree contributes its TeX annotation for labels and a sanitised clone of the already-typeset KaTeX HTML for visual display. No KaTeX copy is bundled and no new runtime dependency is added.
- **Text anchors:** `buildTextIndex` collects visible text nodes in document order by rejecting skipped subtrees (hidden MathML, buttons, SVGs, form controls, excluded chrome) and stores UTF-16 offsets. When offsets drift, `resolveAnnotation` relocates by quote, 64-character context on both edges, and distance; `createRangeForOffsets` binary-searches the contiguous entries.
- **Caching:** the text index is keyed by content revision, annotation geometry by an anchor signature, highlight painting by id/colour plus geometry, scroll positions by a layout-dirty flag. DOM mutations from Shiki or code wraps invalidate the index and schedule one coalesced re-measure only when annotations exist.
- **Highlight painting:** annotations and finds register Ranges with `CSS.highlights`; text stays on top and keeps its contrast. Older Chromium falls back to DOM rectangles behind the text for annotations; find still counts and scrolls but cannot paint match backgrounds there.
- **Portalled panels:** `FloatingPanel` mounts into `document.body`, positions/flips within the viewport, manages focus entry, `Tab` trapping and focus restoration, and carries palette variables into the portal.
- **Storage isolation:** settings are global; annotations are bucketed by absolute document path. Switching to another document without annotations never copies the previous document's notes; only a resource-address bucket settling to the absolute path of the same resource may migrate.

## Data, privacy and limitations

- Reading, typography, search, highlights and notes happen locally. The plugin makes no network requests, uses no extra services and does not automatically send the document to a model.
- Only when you press **Send to Agent** with no composer text or attachments, or **Add to composer**, does the selected passage and question enter the current conversation. Submission uses the session's model quota as usual and follows the host's queue/error reporting. An existing draft or attachments are never auto-sent.
- Notes and settings live in the current application profile's browser `localStorage`; they do not sync across devices or accounts and are removed with the app's site data. The plugin never reads or modifies the source Markdown file.
- Contents include `h1`–`h6`; find displays at most 500 matches; content width and find stepping are bounded by the actual preview pane and content; oversized selections are bounded. A heading's display-math wrapper is flattened to inline KaTeX in the outline so it does not break row height or the two-line clamp.
- Custom fonts rely on fonts installed on this machine and fall back through the declared stack when unavailable.
- On older Chromium without the CSS Custom Highlight API, annotation highlights fall back to rectangles behind text that may be hidden by opaque table headers; find stays countable and scrollable but has no match background. DSH Desktop's bundled Chromium 152 is unaffected.
- This bundle is a reader, not an editor. **Ask Agent** uses the current session's composer and send path and never starts another session or window.

## Verification

`npm run check` verifies the manifest/exports/icon, matching zh/en dictionary keys, settings sanitising, preset and full-grid custom-background contrast, highlight/find fill contrast, annotation migration and persistence, Markdown export, text anchors, element-boundary selection (`comparePoint` plus fallback), find matching and the 500-result probe, binary rect merging, single-pass stats with a 400-case random parity corpus, outward annotation relocation, heading-model extraction/sanitising/cache/lazy hydration and streaming TeX→KaTeX replacement, scroll-metrics math, memo/burst-scheduler/zero-annotation/first-paint hot-path guards, and built-bundle syntax and module registration.

During development the real DSH Web UI was also exercised with an isolated profile (headless Edge 159 + CDP): 29 functional smoke assertions covered 163 headings / 194 KaTeX on open, outline open/jump/scroll tracking, 500+ search matches with all highlights, Enter/Shift+Enter, 8 annotations / 4 pins / five highlight colours, pins after Shiki activation, document switching and streaming chunk headings/stats; a 3-rep matrix measured open, 8 s scroll, search, 120 real file-append chunks and Shiki activation (see [Performance](#performance)). The temporary harness and raw results live under `.local/perf/` and are not shipped.

## License

MIT — see [LICENSE](LICENSE).
