# Illustration map

Every illustration of the site: what it shows, where it is used, how it is made, and what in the
`zilloscope-sdk` repository it depends on. When something changes there, this map says what to regenerate; ask a
Claude session "regenerate the illustrations affected by <the change>" and it starts here.

**Keep it up to date in the same change as the pages**: a new image, a new diagram, an image used by one more page
or no longer used. `npm test` (`scripts/check-illustrations.mjs`) compares this map with the site and lists what
differs.

How to read the tables:

- **Image**: its path under `public/media/`, without extension. A recording has an animated `.webp` and a still
  `.png`; the pages show the `.webp`.
- **Used in**: the pages, by their English path (the French twin is included). `index` is the home page
  (`ZsHome.vue`, `ZsVisual.vue`), `_stubs` the "under construction" pages (`ZsConstruction.vue`), `—` nowhere.
- **Depends on**: paths in `zilloscope-sdk`. `E/` is `projects/megazillo/esphome/components/megazillo_effects/`,
  `S/` is `projects/megazillo/esphome/components/megazillo_screens/`.

## How each kind is made

| Kind | Made by | To regenerate |
|---|---|---|
| Recording of a display | `illustrations/<project>.yaml` (the list), drawn by `web/simulator/tools/illustrate.ts` in `zilloscope-sdk` | [Recordings](#regenerating-recordings) |
| Diagram or mock-up in a page | inline SVG in the page and its French twin, `zs-diagram-*` classes (`.vitepress/theme/style.css`) | edit both pages, check in light and dark mode |
| Mock-up of the home page | Vue in `.vitepress/theme/ZsVisual.vue` and `ZsHome.vue` | edit the component; data and code excerpts are copied from `zilloscope-sdk` |
| Screenshot of Home Assistant | the Megazillo simulator in a real Home Assistant, `scripts/ha-dashboard.py` | [Home Assistant screenshots](#regenerating-home-assistant-screenshots) |
| Social card | `scripts/social-card.py` | the command in `README.md` |

Every recording of Megazillo also depends on what draws them all: `projects/megazillo/esphome/devices/megazillo.yaml`
(names, options, seed, size), the core (`components/zilloscope/`), the fonts (`components/zilloscope_fonts/`), the
LED look (`web/common/display.ts`, `devices/megazillo.simulator.json`) and the recording tools
(`web/simulator/tools/record.ts`, `make_gif.py`, `illustrate.ts`). The manifest
(`illustrations/megazillo.manifest.json`) notices all of these: `npm run illustrate` only redraws what changed.

## What to regenerate when zilloscope-sdk changes

| Change in zilloscope-sdk | Regenerate | Also check |
|---|---|---|
| an effect (`E/<effect>.cpp`) or its options in `megazillo.yaml` | its `megazillo/effects/…`, and `megazillo/home/…` for aurora, matrix, sunset | the social cards, if `home/sunset` changed |
| a screen (`S/<screen>.cpp`, `S/style.cpp`) | its `megazillo/screens/…`, the scenarios that show it | the dashboard screenshots, if the card shows it |
| the notification screen (`S/notification.cpp`), its speed or its font | `megazillo/notifications/…` | `DOORBELL` frame times in `ZsHome.vue`; the figures of `user/home-assistant/notifications` (11 characters, 64 px/s, 4 s) |
| a view (`S/clock_view.cpp`, `S/weather_view.cpp`, `S/weather_icons.cpp`) | `megazillo/views/…`, `zillominee/cover` for the Zillominee's | — |
| the lifecycle or the stream (`components/zilloscope/controller.cpp`) | `megazillo/scenarios/…` | — |
| the LED look (`web/common/display.ts`, `megazillo.simulator.json`) | every recording (`npm run illustrate` does it alone) | the social cards |
| the dashboard (`projects/megazillo/home-assistant/dashboard.py`) | the dashboard YAML of the pages, the dashboard screenshots | — |
| the card (`web/card/`) | the dashboard screenshots | — |
| the entity names in `megazillo.yaml` | `ZsVisual:entities`, the dashboard screenshots | the entity tables of the pages (text) |
| the skills `/setup` writes (their templates, `.claude/setup/templates/`) | `ZsVisual:agent` (`SKILLS`) | — |
| `E/plasma.cpp` | `ZsVisual:code`, `ZsVisual:editor` (code excerpts) | — |
| `tools/new_display.py` | `ZsVisual:terminal` (its output) | — |
| the add-on's options, name, description or version (`addon/zilloscope_cast/config.yaml`, `translations/`) | the add-on screenshots (`home-assistant/cast-…`) | the option tables of `user/home-assistant/cast-addon` (text) |
| Home Assistant's interface (labels, layout) | the mock-ups of `user/home-assistant/device` and `card`, the dashboard and add-on screenshots | — |

## Recordings of Megazillo

| Image | Shows | Used in | Depends on |
|---|---|---|---|
| `megazillo/effects/fire` | the fire effect | `user/projects/megazillo` | `E/fire.cpp` |
| `megazillo/effects/fire-fine` | fire, 1 × 1 cells (`fire_fine`) | — | `E/fire.cpp` |
| `megazillo/effects/fire-coarse` | fire, 4 × 4 cells (`fire_coarse`) | — | `E/fire.cpp` |
| `megazillo/effects/bubbles` | the bubbles effect | — | `E/bubbles.cpp` |
| `megazillo/effects/snow` | the snow effect | `user/projects/megazillo` | `E/snow.cpp` |
| `megazillo/effects/matrix` | the matrix effect | `user/projects/megazillo` | `E/matrix.cpp` |
| `megazillo/effects/trees` | the trees effect | — | `E/trees.cpp` |
| `megazillo/effects/aliens` | the aliens effect | `user/start/everyday-use`, `index` | `E/aliens.cpp` |
| `megazillo/effects/aurora` | the aurora effect | `index`, `user/projects/megazillo` | `E/aurora.cpp` |
| `megazillo/effects/warp` | the warp effect | `user/projects/megazillo` | `E/warp.cpp` |
| `megazillo/effects/sunset` | the sunset effect | `user/home-assistant/automations`, `user/projects/megazillo` | `E/sunset.cpp` |
| `megazillo/effects/plasma` | the plasma effect | `index`, `user/projects/megazillo` | `E/plasma.cpp` |
| `megazillo/home/aurora` | aurora, a 12 s seamless loop: background of the home page | `index` | `E/aurora.cpp` |
| `megazillo/home/matrix` | matrix, a 12 s seamless loop: background of the home page | `index` | `E/matrix.cpp` |
| `megazillo/home/sunset` | sunset, a 12 s seamless loop: background of the home page; its still is the social cards' picture | `index` | `E/sunset.cpp` |
| `megazillo/notifications/info` | an info notification, "TAXI" | `user/home-assistant/notifications` | `S/notification.cpp` |
| `megazillo/notifications/warning` | a warning notification, "BUS 5 MIN" | `user/home-assistant/notifications` | `S/notification.cpp` |
| `megazillo/notifications/alert` | an alert notification, "INTRUSION" | `user/home-assistant/notifications` | `S/notification.cpp` |
| `megazillo/notifications/doorbell-en` | the clock, the doorbell notification scrolling through in English, the clock | `user/start/everyday-use`, `user/home-assistant/notifications`, `user/home-assistant/automations`, `index` | `S/notification.cpp`, `S/clock_view.cpp` |
| `megazillo/notifications/doorbell-fr` | the same in French | `user/start/everyday-use`, `user/home-assistant/notifications`, `user/home-assistant/automations`, `index` | `S/notification.cpp`, `S/clock_view.cpp` |
| `megazillo/views/clock` | the clock mode's view | `index`, `user/projects/index`, `user/projects/megazillo`, `user/start/what-is-zilloscope` | `S/clock_view.cpp` |
| `megazillo/views/weather` | the weather mode's view | `index`, `user/home-assistant/automations`, `user/projects/megazillo`, `user/start/everyday-use` | `S/weather_view.cpp`, `S/weather_icons.cpp` |
| `megazillo/screens/splash` | the start screen | `index`, `user/projects/megazillo` | `S/splash.cpp` |
| `megazillo/screens/waiting` | the waiting screen: Wi-Fi, Home Assistant, time | `user/home-assistant/device`, `user/appendix/troubleshooting`, `user/firmware/flash`, `index` | `S/waiting.cpp` |
| `megazillo/screens/ota` | an update's progress | `_stubs`, `index`, `user/appendix/troubleshooting`, `user/firmware/update`, `user/projects/megazillo`, `user/start/everyday-use` | `S/ota_stream.cpp` |
| `megazillo/screens/stream-waiting` | the stream mode, no stream yet | `user/streaming/e131` | `S/ota_stream.cpp` |
| `megazillo/screens/stream-remote` | the card during a stream, without relay | `user/home-assistant/card` | `S/ota_stream.cpp` |
| `megazillo/screens/offline` | the card when the device is offline | `user/home-assistant/card`, `user/appendix/troubleshooting`, `index` | `S/offline.cpp` |
| `megazillo/scenarios/boot` | power-on: the splash, the wait, the clock | `user/start/everyday-use`, `index` | `S/splash.cpp`, `S/waiting.cpp`, `controller.cpp` |
| `megazillo/scenarios/ota` | an update from the clock to the reboot | — | `S/ota_stream.cpp`, `controller.cpp` |
| `megazillo/scenarios/stream` | a pixel stream arriving and ending | `user/start/everyday-use`, `user/streaming/e131`, `index` | `S/ota_stream.cpp`, `controller.cpp`, `web/simulator/tools/record.ts` (the pattern) |

## Recordings of the Zillominee

| Image | Shows | Used in | Depends on |
|---|---|---|---|
| `zillominee/cover` | the Zillominee's time view, 35 × 25 | `index`, `user/projects/index`, `user/projects/zillominee` | `projects/zillominee/esphome/`, `illustrations/zillominee.yaml` |

## Home Assistant screenshots

| Image | Shows | Used in | Depends on |
|---|---|---|---|
| `home-assistant/dashboard-fr` | Megazillo's dashboard in Home Assistant, in French, the aurora effect on the card | `user/home-assistant/dashboard` | `projects/megazillo/home-assistant/dashboard.py`, `web/card/`, Home Assistant's interface |
| `home-assistant/dashboard-en` | the same in English | `user/home-assistant/dashboard` | the same |
| `home-assistant/cast-store-fr` | the app store with its menu open (Check for updates) and Zilloscope Cast alone under Local apps, in French | `user/home-assistant/cast-addon` | `addon/zilloscope_cast/config.yaml` (name, description), Home Assistant's interface |
| `home-assistant/cast-store-en` | the same in English | `user/home-assistant/cast-addon` | the same |
| `home-assistant/cast-config-fr` | the add-on's Configuration tab: Zillominee and Megazillo, the first common options, in French | `user/home-assistant/cast-addon` | `addon/zilloscope_cast/config.yaml` (schema), `translations/fr.yaml`, Home Assistant's interface |
| `home-assistant/cast-config-en` | the same in English | `user/home-assistant/cast-addon` | the same, `translations/en.yaml` |
| `home-assistant/cast-info-fr` | the add-on's Info tab, running: version, description, controls, in French | `user/home-assistant/cast-addon` | `addon/zilloscope_cast/config.yaml` (version, description), Home Assistant's interface |
| `home-assistant/cast-info-en` | the same in English | `user/home-assistant/cast-addon` | the same |

## Diagrams and mock-ups in pages

| Page | Diagrams | Shows | Depends on |
|---|---|---|---|
| `user/home-assistant/overview` | 1 | the display, Home Assistant (entities, services, automations, dashboard and card, the Cast add-on), a phone; native API, E1.31, DLNA | the architecture: `components/zilloscope/`, `addon/`, `web/card/` |
| `user/home-assistant/device` | 1 | mock-up of Settings › Devices & services: the "Discovered" card of Megazillo, Add | Home Assistant's interface |
| `user/home-assistant/card` | 2 | mock-ups of the Dashboards page with its ⋮ › Resources menu, and of the Add resource dialog | Home Assistant's interface; the resource address (`tools/deploy_card.py`) |
| `user/streaming/relay-and-dlna` | 1 | the add-on's flow: Home Assistant's Media and a phone (DLNA) → DLNA player → E1.31 relay, another sender → relay; relay → display (E1.31) and card (WebSocket) | `addon/` (relay, cast), the card's `relay` option |

## Mock-ups of the home page

The home page's visuals (`visual:` in `index.md` and `fr/index.md`), drawn by `ZsVisual.vue`. The recordings they show
are in the tables above (`index`).

| Visual | Shows | Depends on |
|---|---|---|
| `ZsVisual:modes` | clock, weather, aurora, in turn | the recordings |
| `ZsVisual:effects` | the aliens effect | the recording |
| `ZsVisual:doorbell` | the doorbell notification, per language | the recordings; `DOORBELL` frame times in `ZsHome.vue` for the story |
| `ZsVisual:stream` | a pixel stream | the recording |
| `ZsVisual:system` | splash, waiting, OTA, offline, in turn | the recordings |
| `ZsVisual:entities` | Home Assistant entities of Megazillo, with values | entity names in `projects/megazillo/esphome/devices/megazillo.yaml` (`ENTITIES`) |
| `ZsVisual:card` | a dashboard with the card, the weather view | the recording |
| `ZsVisual:cast` | casting from a phone, the plasma effect | the recording |
| `ZsVisual:simulator` | the simulator in a browser, the boot scenario | the recording |
| `ZsVisual:code` | an excerpt of the plasma effect's code | `E/plasma.cpp` (`CODE.code`) |
| `ZsVisual:lambda` | a planned YAML lambda | `plans/STUDY-CUSTOM-LAMBDAS.md` (not in the code yet; `CODE.lambda`) |
| `ZsVisual:sizes` | the Zillominee and Megazillo side by side | the recordings |
| `ZsVisual:terminal` | creating a display with `tools/new_display.py` | `tools/new_display.py` (its output, `CODE.terminal`) |
| `ZsVisual:editor` | the plasma effect's code in an editor | `E/plasma.cpp` (`CODE.editor`) |
| `ZsVisual:output` | what the editor's code draws: plasma | the recording |
| `ZsVisual:agent` | a coding agent with the skills `/setup` writes | `.claude/setup/templates/` (`SKILLS`) |

## Social cards

`public/social-card-en.png` and `public/social-card-fr.png`: the preview of a link to the site (Open Graph). They show
the logo, the name, the tagline of each language (`DESCRIPTIONS` in `.vitepress/config.ts`) on the still of
`megazillo/home/sunset`. Redraw them with `scripts/social-card.py` (`README.md`) when one of these changes.

## Regenerating recordings

From `zilloscope-sdk`, which writes into this repository (`ZS_DOCS` of its `.env`, `../zilloscope-docs` by
default):

```sh
cd ../zilloscope-sdk
python3 tools/build_wasm.py                  # if the code changed
cd web && npm run illustrate -- megazillo    # only what changed (manifest); "zillominee" for its cover
```

Then look at the changed images in the pages that use them (the tables above), in light and dark mode. If the
doorbell recordings change length, update `DOORBELL` in `ZsHome.vue`: the frame where the notification starts
(`from`), where it ends (`to`), and the frame count (`total`), at 15 frames per second (67 ms a frame).

## Regenerating Home Assistant screenshots

They are taken in the user's Home Assistant, from Megazillo's simulator, with temporary dashboards that are deleted
afterwards. The address of Home Assistant is `ZS_HA_HOST` in the `.env` of `zilloscope-sdk` (never committed). The
skills `simulator` and `card-deploy` of `zilloscope-sdk`, and a driven Chrome (the user's global skill
`navigateurs-windows`), do the work.

1. In `zilloscope-sdk`: `python3 tools/deploy_card.py --dry-run`: the card and `megazillo.js` on Home Assistant
   must be those of the code.
2. Here: `python3 scripts/ha-dashboard.py page` writes the dashboard's YAML into both pages (it runs Megazillo's
   `dashboard.py` in each language).
3. Start Megazillo's simulator (`python3 tools/simulator.py megazillo run`) and check that Home Assistant is connected
   to it (`python3 tools/simulator.py status`).
4. In a Home Assistant tab, with `hass = document.querySelector('home-assistant').hass`:
   - create two dashboards, `zs-doc-fr` and `zs-doc-en`: `lovelace/dashboards/create` with `mode: storage`,
     `show_in_sidebar: false`, `require_admin: true`;
   - save their configurations, the output of `python3 scripts/ha-dashboard.py simulator`, with
     `lovelace/config/save`;
   - start the aurora effect: `hass.callService('esphome', 'megazillo_sim_start_effect', {name: 'aurora'})`.
5. Window 1920 pixels wide, sidebar folded: a full-page screenshot of `/zs-doc-fr/megazillo`. For English, note
   `hass.selectedLanguage`, switch the interface to English (`hass-language-select` event, detail `en`, on the
   `home-assistant` element), take `/zs-doc-en/megazillo`, then switch back to the noted language.
6. `python3 scripts/ha-dashboard.py crop <screenshot> fr` (and `en`) writes `public/media/home-assistant/`.
7. Delete both dashboards (`lovelace/dashboards/delete`), and stop the simulator if it was started for this.

The add-on's screenshots (`cast-store`, `cast-config`, `cast-info`) are taken in the same Home Assistant, with the
add-on installed (skill `cast-addon` of `zilloscope-sdk`). Nothing of the user's Home Assistant shows: the other
apps and the simulators' displays (whose target is the PC's address) are hidden in the page only, and the sidebar
is cropped away. Nothing is saved in Home Assistant.

1. Emulate a 1100 x 760 viewport (`emulate`, `1100x760x1`).
2. `/config/apps/available`: hide every `supervisor-apps-repository` but the first (Local apps), and in it every
   `ha-card` but Zilloscope Cast; hide its `div.installed` badge (`visibility: hidden`); open the `ha-dropdown` menu
   of the header. Screenshot: `store`.
3. `/config/app/local_zilloscope_cast/config`: hide the `ha-list-item-base` rows of the simulators (`Sim ·`).
   Screenshot: `config`.
4. `/config/app/local_zilloscope_cast/info`, once the loading screen is gone. Screenshot: `info`.
5. Switch to English as for the dashboard, redo 2 to 4, then switch back to the noted language and clear the
   emulation.
6. Crop each one, sidebar and scrollbar left out:
   `python3 scripts/crop-screenshot.py <screenshot> public/media/home-assistant/cast-<name>-<language>.webp 57 0 1088 <bottom>`,
   with `<bottom>` 300 for `store`, 700 for `config`, 620 for `info`.
