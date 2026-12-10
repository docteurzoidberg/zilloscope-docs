# The documentation’s tools

This site is a separate repository, `zilloscope-docs`, built with VitePress and published to GitHub Pages at each push
to `main`. Its tools keep its table, its two languages and its illustrations. Working with the agent:
[Keeping the documentation up to date](/dev/agent/docs).

```sh
npm install
npm run dev        # the site locally, reloaded at each change
npm test           # both languages together, the illustrations map
npm run build      # the site in .vitepress/dist; dead links are refused there
```

## The table

`.vitepress/toc.ts` is the site’s table: each section, each page, its title and its description in both languages.
The sidebar, the home page and the section pages are drawn from it.

A page not written yet is served all the same, **under construction**: its description, and the list of what it will
contain (`planned`). A page is therefore described in `toc.ts` before it is written.

## The two languages

English is at the root, French under `fr/`, with **the same file names**. Pages are drafted in French, then
translated.

| Command | Effect |
|---|---|
| `npm run check` | refuses a page without its twin, and a page that changed without the other since the pair was accepted |
| `npm run languages:accept` | accepts every pair whose two pages changed |
| `npm run languages:accept -- guide/x.md` | accepts these pairs, even if only one page changed (a typo) |

The accepted state is in `.vitepress/translations.json`: the digest of both pages of each pair. A page not translated
yet holds the other language’s text and `untranslated: true` in its frontmatter: a banner tells the reader.

## The illustrations

Megazillo is the reference display: its images illustrate the whole site. They are drawn from `zilloscope-sdk`
([Recordings](/dev/tools/recording)) and committed in `public/media/`:

```sh
cd ../zilloscope-sdk/web && npm run illustrate -- megazillo
```

**`illustrations/MAP.md`** lists every illustration of the site: what it shows, the pages that use it, how to redo it,
and what it depends on in `zilloscope-sdk`. `npm run illustrations:check` (run by `npm test`) checks that the map
matches the site: each image has its row, each page that shows an image is listed.

An illustration carries no text specific to one language: the same images serve both. The Home Assistant
screenshots, though, exist in each language (`scripts/ha-dashboard.py`), as do the social cards
(`scripts/social-card.py`).
