# The display’s page

The page the display serves is written in TypeScript and Lit in `web/embed/`, and built into a single file:
`components/zilloscope_web/page.html`. The Paint and Files tabs are not in this file: each is a file of its component,
which `zilloscope_web` adds to the page when it builds the firmware of a display that has the tab. How it talks to the display: [The web channel](/dev/architecture/web-channel).

## Building it

```sh
cd web && npm run embed
```

This also builds the views of the components’ tabs (`components/zilloscope_paint/paint.js`,
`components/zilloscope_sd/files.js`, `components/zilloscope_web_original/original.js`): [Its view](/dev/custom/component-extension#its-view).

These files are **committed**: building a firmware does not need Node. The page is minified end to end (Lit’s HTML and CSS
templates, the scripts and styles inlined, the page itself), on the model of ESPHome’s `web_server` page, then
`zilloscope_web` compresses it into the firmware. A test (`embed.test.ts`) checks that each is the build of its
sources: after a change in `web/embed/` or in a component’s `web/` folder, run `npm run embed` again.

| Folder of `web/embed/src/` | Content |
|---|---|
| `channel.ts` | the web channel, WebSocket or HTTP fallback |
| `tabs.ts`, `views.ts` | the tabs, read from `/zilloscope/info` |
| `home/`, `setup/`, `esphome/` | the Home, Setup and ESPHome tabs |
| `page.ts` | what the page shares with the views of the other tabs |
| `elements/` | the shared elements |

## The embedded mirror

With `mirror: true` in the `zilloscope_web:` block of the device’s YAML, the project’s mirror module is embedded in
the firmware and served at `/zilloscope/mirror.js`: the Home tab shows the display live. It weighs about 740 KB
compressed for Megazillo ([Configuration and WebAssembly](/dev/tools/config-and-wasm)), without the effects’ pictures:
it asks the display for them, under `/zilloscope/assets/`, when an effect that has some starts.

The browser keeps the page, the module and these pictures. At each opening it only asks whether the page and the module
have changed (an ETag, the digest of their content): the display sends them again only after a firmware update.

## Trying it

**On the simulator.** The simulator serves the display’s page on its `web_port` (8783 for Megazillo), from its
sources, through Vite: it reloads at each change. `ZS_WEB_PAGE=built` serves the built `page.html` instead, as the
firmware does. The messages go through the simulated device’s web channel: the page draws on the simulator as on the
display.

**On a display.** To try the sources against a real display, without flashing it again:

```sh
cd web && ZS_DEVICE=<address> npx vite --config embed/vite.config.ts
```

Vite serves the sources and passes the display’s routes to it (its information, the HTTP fallback, ESPHome’s
interface); the WebSocket goes straight to the display.

## Its tests

`npm test` in `web/` runs the page’s tests: its messages against the vectors shared with the device and the relay
(`vectors.test.ts`), the channel, the tabs, the logs, and the built page. `run_tests.py` runs them too.
