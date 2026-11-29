# Zilloscope docs: instructions for Claude

The documentation site of the Zilloscope displays (VitePress), published on GitHub Pages: a **user guide**
(`user/`) and a **developer guide** (`dev/`), in English at the root and in French under `fr/`. How to use it:
`README.md`. The code described lives in the `zilloscope-sdk` repository (`github.com/docteurzoidberg/zilloscope-sdk`,
public), next to this one (`../zilloscope-sdk`): every page is written from that code and its real tools (commands
tried, names checked).
Plan and status: see `CLAUDE.local.md` (kept out of git).

## Language

- **Everything in this repository is in English**: code, identifiers, comments, file and folder names, scripts,
  commit messages, `README.md`, this file, skills, agents and any other document.
- **The only exception is the French pages of the site** (`fr/`) and the French strings of the site itself (French
  labels in `.vitepress/`, French entries of `toc.ts`): they are the translation.

## Rules

- **Table of contents**: `.vitepress/toc.ts` is authoritative (paths, titles, planned content). A page not written
  yet is served as an "under construction" page (`_stubs/`, generated). The "not written" marks of the sidebar are
  computed when the configuration loads; the dev server reloads it by itself when a page of the table is
  created or deleted (`restartOnNewPage` in `config.ts`), and a page's content is reloaded as it is edited.
- **Both languages kept in step**: same file names in both trees. Pages are drafted in French, then translated.
  `npm test` rejects a page without its twin or changed without the other; `npm run languages:accept` once both
  are up to date.
- **One step at a time**, in the order of the plan, each approved by the user before the next:
  1. draft in French;
  2. review by the user;
  3. translate;
  4. illustrate, and update the illustration map;
  5. accept the pairs, check in the browser, in light and dark mode.
- **Illustrations**: Megazillo is the reference display. The images are drawn from `zilloscope-sdk`
  (`npm run illustrate -- megazillo` in its `web/`) and committed here, in `public/media/megazillo/`. Pages call
  them by `/media/megazillo/…`.
- **Illustration map** (`illustrations/MAP.md`): every image, diagram and mock-up of the site, what it shows, the
  pages that use it, how it is made and what in `zilloscope-sdk` it depends on. Keep it up to date in the same
  change as the pages (`npm test` checks it: `npm run illustrations:check`). When asked to regenerate illustrations
  after a change in `zilloscope-sdk`, start from its table "What to regenerate when zilloscope-sdk changes".
- **LED Lab theme** (`.vitepress/theme/`):
  - colors: cyan for the user guide, magenta for the developer guide, amber for the home page;
  - the Tiny5 pixel font, in sizes that are multiples of 8 px;
  - diagrams as SVG inside the page, with the `zs-diagram-*` classes.
- No ESPHome or Home Assistant logo (trademarks), their names as text only.
- The language key remembered by the browser is `zilloscope-docs-language`, in `localStorage`.
