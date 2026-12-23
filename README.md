# Better Markdown Reading · 精读

English | [中文](README.zh.md)

A calm, long-form Markdown reader for **DeepSeek Harness (DSH)** file previews. Open a `.md` or `.markdown` file and the right-hand preview starts in **Deep Read**, keeping the host's GFM, KaTeX math, code copy/wrap and image handling while adding typography controls, reading themes, a typeset table of contents, in-document search, in-place highlights and notes, and selection-to-Agent questions.

> Tested with DSH Desktop/Web `0.3.0-rc.4`; compatible range: `>=0.3.0-rc.1 <0.4.0-0`.

## Highlights

- **Comfortable reading** — font family, size, line height, paragraph spacing, measure and five contrast-checked reading themes (plus any custom background).
- **Outline that typesets math** — headings containing inline or display formulas render real KaTeX in the contents list and current-section label, while tooltips, accessible names and Agent prompts receive clean `$…$` TeX text.
- **Find in document** — `Ctrl+F` (or the toolbar button) highlights matches in rendered text and steps through them, without matching hidden MathML or Markdown syntax.
- **In-place highlights and notes** — five highlight colors, annotation cards, note pins, an annotation list with jump/delete/undo, and Markdown export. Anchors relocate by offset and surrounding context when the document changes.
- **Ask the Agent about a passage** — explain, summarize, critique, give an example, translate or ask a custom question with document name, section, quote and note attached.
- **Built for long documents** — the scroll hot path does no per-frame React render, no per-heading layout read and no text-index rebuild; see [Performance](#performance).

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
- The progress bar keeps `role="progressbar"` and a live `aria-valuenow` while being updated through a DOM ref, not a React render on every scroll frame.

## Performance

The reader wraps the host's memoised `MarkdownText` renderer, so the plugin's own scroll path was the place where work multiplied. A focused audit of the old code found these hot spots, now fixed:

| Before | After |
| --- | --- |
| The full visible-text index was rebuilt for headings, annotation geometry, annotation highlights, search highlighting, search scrolling and every selection mouse-up. | One cached text index per content revision is shared by all of those callers. It is built lazily — opening a plain document without searching or annotating does not build it at all. A relevant DOM mutation clears the cache, covering Shiki's lazy code highlighting and wrap toggles. |
| Annotation geometry, `ResizeObserver`, `MutationObserver` and `fonts.ready` ran even with zero annotations, forcing a full index build and layout read on every streaming chunk or code-block activation. | Geometry exits immediately when there are no annotations. With annotations, it reuses the cached index and only re-measures rectangles when anchors, typography, width or content change. The DOM observer now filters excluded chrome and only invalidates/schedules. |
| Every scroll frame called `setProgress`, re-rendering the reader, read every heading's `getBoundingClientRect()` and unconditionally updated selection state. | At most one cached offset measurement per layout; scrolling binary-searches cached heading offsets. The progress bar is written through refs, and only a change of active heading updates state. |
| The sticky toolbar used `backdrop-filter: blur(14px) saturate(1.15)` over the scrolling article. | The toolbar uses an opaque theme background. There is no per-frame blur or saturation pass. |
| Annotation highlights rebuilt the full index on every edit to a note because the effect depended on the whole annotation array. | Highlight repaint depends on an id/colour signature plus geometry; typing a note does not re-index or re-measure. |
| `buildTextIndex` tested `closest()` for every text node and `createRangeForOffsets` scanned all entries per range. | `TreeWalker` rejects skipped subtrees (hidden MathML, buttons, excluded chrome) instead of visiting their text; entries are joined once; range lookup uses binary search. |

Steady-state scrolling therefore performs **zero text-index builds**, **zero per-heading layout reads** and **zero React renders** until the active heading changes. Scrolling remains the browser's native scroll; the reader adds only a passive listener and one coalesced `requestAnimationFrame`.

## Install

### DSH Desktop / Web

1. Download the latest release archive `dsh-better-markdown-reading-1.0.0.tgz` from [Releases](https://github.com/genhao3aaa/dsh-better-markdown-reading/releases) (or clone this repository).
2. In DSH open **Plugins** and add the release archive or local repository directory. Confirm both the bundle row and the `better-markdown-reading` plugin row are enabled.
3. Open any `.md` / `.markdown` file in the right preview. Use the preview's viewer menu to switch between **精读** and the built-in **Markdown** viewer at any time.

For a CLI-managed profile, install the release archive with DSH's plugin command:

```sh
dsh plugin --profile web add https://github.com/genhao3aaa/dsh-better-markdown-reading/releases/download/v1.0.0/dsh-better-markdown-reading-1.0.0.tgz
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

`npm run check` verifies the manifest/exports/icon, matching zh/en dictionary keys, settings sanitising, preset and full-grid custom-background contrast, highlight/find fill contrast, annotation migration and persistence, Markdown export, text anchors, find matching and the 500-result probe, rect merging, heading-model extraction/sanitising/error fallback, scroll-metrics math, the performance hot-path guards, and built-bundle syntax and module registration.

During development the reader was also exercised in a headless Chromium instance loading the real DSH `MarkdownText`/KaTeX primitives and the real reader, outline, annotation and layout code: 113 checks covered formula headings (inline, display, bold + code mixed, malformed-TeX fallback), outline opening/jumping/current-item highlighting/reopening focus/Esc, two-line clamping, current-section formula display, progress, search, notes and the live DSH viewer switch. The test harness is not shipped in this repository.

## License

MIT — see [LICENSE](LICENSE).
