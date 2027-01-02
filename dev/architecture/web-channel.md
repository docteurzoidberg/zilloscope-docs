# The web channel and the display’s page

Each display serves its own web page, embedded in its firmware: the home page, drawing, the Setup tab, ESPHome’s
interface. What the user sees of it: [The web page](/user/web/overview). This page says how it is served, and the
**web channel** through which it talks to the display.

## On ESPHome’s web server

The `zilloscope_web` component builds on ESPHome’s `web_server_base`, **without forking it**:

| Address | What it serves |
|---|---|
| `/` | our page (`page.html` and the views of the display’s tabs, compressed together into the firmware), before `web_server`’s handler |
| `/zilloscope/info` | the display’s description: its size, its features, its tabs, the channel’s version |
| `/zilloscope/mirror.js`, `/zilloscope/assets/<name>-<digest>` | with `mirror: true`: the mirror module, and the packs of assets it asks for; sent by slices of 8 KB with a pause after each, not to freeze the animation |
| `/zilloscope/tabs/<tab>/<script>.js` | a script that a tab’s view loads itself, made when the firmware is built ([Its view](/dev/custom/component-extension#its-view)) |
| `POST /zilloscope/<name>` | what an extension answers, such as the memory card’s files (`files`): [The routes](/dev/custom/component-extension#the-routes) |
| a second ESP-IDF HTTP server, port 81 (`ws_port`) | the web channel’s **WebSocket** |
| an HTTP fallback | the same channel over HTTP requests, when the WebSocket does not get through |

With `esphome_ui: true`, `web_server` is loaded for its C++ only (the states over `/events`, the entities’ REST, the
logs): the page’s Logs and ESPHome tabs read them. This is useful for a display without Home Assistant. ESPHome’s own
interface is a component apart, `zilloscope_web_original`: its script, taken at build time from the installed ESPHome’s
embedded page, and its tab are only in a display with its block.

```yaml
zilloscope_web:
  esphome_ui: true
  ws_port: 81
  brightness_light: matrix_light   # the display's brightness is this light's
  mirror: true                     # the display live in the Home tab (the embedded mirror module)
  gallery: http://homeassistant.local:8771/gallery/megazillo
  storage: 512KB                   # images kept on the display
```

## The web channel

The channel (`components/zilloscope_web/protocol.h`) carries binary messages, little endian:

| Byte | Content |
|---|---|
| 0 | the protocol version (2) |
| 1 | the message type |
| 2 | a request number (1 to 255) the answer carries back; 0 for what the device sends on its own |
| the rest | the payload of the type |

A message is at most 1,024 bytes. The base types: `HELLO_REQUEST` (the client’s first message), `HELLO` (the size,
then each feature with its range of types), `PING` / `PONG`, `ERROR` (a code: `TRUNCATED`, `VERSION`,
`UNKNOWN_TYPE`, `TOO_LONG`, `REFUSED`, `BUSY`). A message of another version gets `ERROR VERSION`.

Messages are handled in the device’s loop, one at a time: a feature may change the controller from its handler.

## The features

Each **feature** of the channel owns a range of types, announced by `HELLO`:

| Feature | Types | Role |
|---|---|---|
| `paint` | 16 to 20 | drawing: the operations, the canvas, “drawn” (attached by `zilloscope_paint`) |
| `home` | 24 to 29 | the Home tab: information, state, a service call, power, brightness |
| `storage` | 32 to 39 | the kept images: list, upload in pieces, reading, deletion ([Image storage](/dev/architecture/image-storage)) |
| `live` | 40 to 42 | live effects, for the add-on’s relay ([Live effects](/dev/architecture/live-effects)) |
| `setup` | 48 to 55 | the setup assistants |

A feature is attached by the component that needs it, and its tab is declared by an extension (`registry.Tab`). The
page reads the tabs from `/zilloscope/info` (`web/embed/src/tabs.ts`, `views.ts`).

## One source for the numbers

The channel’s numbers (version, header, maximum size, types, error codes, each feature’s range) come from a single
file, `components/zilloscope_web/protocol.json`. `tools/gen_protocol.py` writes its three copies:

| File written | For |
|---|---|
| `protocol_types.h` | the device and the simulator |
| `web/common/protocol.ts` | the page |
| `addon/relay/src/protocol.rs` | the add-on’s relay |

`gen_protocol.py --check` and the shared vectors (`tests/web-channel/vectors.txt`) check that they say the same
thing ([Generated files](/dev/reference/generated-files)).

## Security

- The WebSocket only accepts a browser **from the display’s page** (its origin).
- When `web_server` asks for a password (`auth:`), the WebSocket also asks for a **token**, drawn at start and given
  by `/zilloscope/info`, which is behind the password; port 81 itself is not.

## The page

The page is built from `web/embed` (`npm run embed`) into a single file, `page.html`. `zilloscope_web` puts the built
views of the display’s tabs in it and compresses the whole into the firmware. The simulator serves the same page. Building and trying it:
[The display’s page](/dev/tools/web-page).
