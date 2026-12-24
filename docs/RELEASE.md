# Release checklist

This document is the maintainer checklist for publishing Better Markdown Reading to GitHub and the DSH plugin catalog. Replace `genhao3aaa` with the GitHub account or organization that owns the repository.

## Repository metadata

| Field | Value |
| --- | --- |
| Repository | `dsh-better-markdown-reading` |
| Description | `Markdown reader for DeepSeek Harness file previews: typography and reading themes, in-document find, in-place highlights and notes, and selection-to-Agent questions.` |
| Topics | `deepseek-harness`, `dsh`, `dsh-plugin`, `markdown`, `markdown-reader`, `reader`, `typography`, `annotations`, `katex` |
| Release tag | `v1.0.1` |
| Release asset | `dsh-better-markdown-reading-1.0.1.tgz` |
| Catalog category | `docs` |

`dsh-plugin` is required by the [awesome-dsh-plugin submission rules](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/blob/main/contributing.md). The other topics are descriptive and optional.

## Before the first release

1. **Remove local scratch files.** Do not commit or pack browser probes, cookie/history helpers, or other local verification scripts. Keep only the build and check scripts under `scripts/`.
2. **Narrow `package.json` `files`.** List the scripts that belong in the package explicitly instead of the whole `scripts` directory:

   ```json
   "files": [
     "lib",
     "src",
     "locale",
     "icon.svg",
     "cordis.patch.yml",
     "README.md",
     "README.zh.md",
     "LICENSE",
     "scripts/build.mjs",
     "scripts/check.mjs"
   ]
   ```

3. **Fill package metadata.** Add `repository`, `homepage`, `bugs`, and `keywords` (and optionally `author`) to `package.json`:

   ```json
   "repository": {
     "type": "git",
     "url": "git+https://github.com/genhao3aaa/dsh-better-markdown-reading.git"
   },
   "homepage": "https://github.com/genhao3aaa/dsh-better-markdown-reading#readme",
   "bugs": { "url": "https://github.com/genhao3aaa/dsh-better-markdown-reading/issues" },
   "keywords": [
     "deepseek-harness", "dsh", "dsh-plugin", "markdown", "markdown-reader",
     "reading", "typography", "annotations", "katex"
   ],
   ```

4. **Update both READMEs.** See [README checklist](#readme-checklist).
5. **Add screenshots if available.** Put 1–8 PNG/JPEG/WebP files under `docs/screenshots/` and declare them in `screenshots.json` at the repository root:

   ```json
   {
     "screenshots": [
       "docs/screenshots/reading.png",
       "docs/screenshots/annotations.png"
     ]
   }
   ```

   Screenshots are optional but recommended for the dsh-market detail page. Paths are relative to `screenshots.json`. Do not add a `screenshots.json` until the files exist.
6. **Optional raster icon.** The package icon is `icon.svg`; the catalog `icon:` field accepts only a GitHub-hosted PNG/JPEG/WebP raster. If a 180×180 or square raster is added (for example `assets/icon-180.png`), reference it from the catalog entry. Otherwise the storefront falls back to the owner's avatar.
7. **Build and verify.**

   ```sh
   pnpm install --frozen-lockfile
   pnpm build
   pnpm check
   ```

   Confirm `lib/index.js` and `lib/client.js` are rebuilt and that `pnpm check` passes.
8. **Pack and inspect the tarball.**

   ```sh
   pnpm pack --pack-destination dist
   tar -tzf dist/dsh-better-markdown-reading-1.0.1.tgz
   ```

   The listing must contain `package/package.json`, `package/cordis.patch.yml`, `package/lib/index.js`, `package/lib/client.js`, `package/locale/en.json`, `package/locale/zh.json`, `package/icon.svg`, both READMEs, and `LICENSE`. It must not contain `node_modules`, scratch files, credentials, or local notes.
9. **Test the packed artifact in a clean profile** (not the linked development profile):

   ```sh
   dsh plugin --profile bmr-smoke add ./dist/dsh-better-markdown-reading-1.0.1.tgz
   dsh --profile bmr-smoke --dump-config
   ```

   Open a `.md` file in that profile and confirm the Deep Read viewer is available. Remove the smoke profile afterwards if it is no longer needed.

## Publish on GitHub

```sh
git init -b main
git add .
git status --short
git commit -m "Release v1.0.1"
git tag -a v1.0.1 -m "v1.0.1"
git remote add origin https://github.com/genhao3aaa/dsh-better-markdown-reading.git
git push -u origin main
git push origin v1.0.1
gh release create v1.0.1 dist/dsh-better-markdown-reading-1.0.1.tgz --title "v1.0.1" --generate-notes
```

Alternatively, create the repository first with `gh repo create genhao3aaa/dsh-better-markdown-reading --public --source . --remote origin --push` and then push the tag and create the release.

Verify the public asset URL:

`https://github.com/genhao3aaa/dsh-better-markdown-reading/releases/download/v1.0.1/dsh-better-markdown-reading-1.0.1.tgz`

## Submit to the DSH plugin catalog

The dsh-market catalog is generated from [awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin). Open a pull request there that adds one file, `data/plugins/genhao3aaa__dsh-better-markdown-reading.yml`:

```yaml
url: https://github.com/genhao3aaa/dsh-better-markdown-reading
name: genhao3aaa/dsh-better-markdown-reading
category: docs
description:
  en: "A Markdown reader for DeepSeek Harness file previews: typography and reading themes, in-document find, in-place highlights and notes, and selection-to-Agent questions."
  zh: "为 DeepSeek Harness 的 Markdown 文件预览提供精读体验：排版与阅读底色、全文查找、原位高亮与批注，并可选中文字直接问 Agent。"
tarball: https://github.com/genhao3aaa/dsh-better-markdown-reading/releases/download/v1.0.1/dsh-better-markdown-reading-1.0.1.tgz
```

Do not add comments to the YAML file. The English description must be a single line ending with a period; quote it because it contains `: `. The repository must be at least one day old, carry the `dsh-plugin` topic, and contain working code. Do not open a plugin-entry PR against dsh-market itself.

## README checklist

- [x] Add a language switch at the top: `English | [中文](README.zh.md)` and `[English](README.md) | 中文`.
- [x] Replace the local workspace/link install notes with public installation instructions: GitHub Release tarball, `github:genhao3aaa/dsh-better-markdown-reading`, and the Desktop **Plugins → Add plugin** path.
- [x] Remove machine-specific paths such as `D:\dsh_bas_work` and `C:\Users\...`; describe DSH's bundled Node generically if needed.
- [x] Remove private references such as “delivery notes” / “交付说明”; describe only checks that are reproducible from the repository.
- [x] Add a Screenshots section with real images (the generated demo article is synthetic).
- [x] Update the project layout table for any new source files and this release document.
- [x] Keep `README.md` and `README.zh.md` in sync.
- [x] Confirm every relative link and image path resolves in the public repository.

## Release notes outline

- What this is: a Deep Read viewer for `.md` / `.markdown` previews in DSH.
- Highlights: typography and reading themes, contents and reading stats, in-document find, in-place highlights and notes, selection-to-Agent questions.
- Compatibility: DSH `>=0.3.0-rc.1 <0.4.0-0`; tested on DSH Desktop/Web `0.3.0-rc.4`.
- Install: tarball URL and Desktop Plugins path.
- Known limitations: link to the Data, privacy, and limitations section.
