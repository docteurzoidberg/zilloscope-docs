# The display's web page

Each display serves a page of its own: open `http://<display>/` (`http://megazillo.local/`,
`http://zillominee.local/`, or its address) in a browser of your network. It drives the display without Home
Assistant, and it holds what the card does not do: drawing on the display, the images kept on it, ESPHome's logs.

## The tabs

| Tab | What it does |
|---|---|
| **Home** | the display live, four quick buttons (power, brightness, mode, effect), then sections that fold: the modes, the effects, brightness and power, a notification to send, the device |
| **Paint** | with the [paint extension](#the-paint-tab): draw on the display from the browser (pencil, eraser, fill, colour picker, line, rectangle, ellipse, undo); the images kept in the browser, on the display (`storage`) or in the Cast add-on's gallery (`gallery`), in a drawer |
| **Logs** | ESPHome's logs, filtered by level, paused, downloaded |
| **ESPHome** | ESPHome's own interface: the entities and their states, for a display used without Home Assistant |

Every browser open on the page shows the same display, and the same drawing in the paint mode. The page talks to the
display over a WebSocket (port 81); when it cannot open one, it goes on over HTTP, a little slower.

## The options

In the `zilloscope_web:` block of the display's YAML:

```yaml
zilloscope_web:
  esphome_ui: true        # the Logs and ESPHome tabs
  ws_port: 81             # the page's WebSocket
  brightness_light: matrix_leds  # the light whose brightness is the display's (else the brightness number)
  mirror: true            # the display live in the Home tab (the mirror module, built with Emscripten)
  gallery: http://homeassistant.local:8771/gallery/megazillo  # the add-on's gallery, for the Paint tab
  storage: 4MB            # images kept on the display itself
```

| Option | Default | Meaning |
|---|---|---|
| `esphome_ui` | `true` | the **Logs** and **ESPHome** tabs |
| `ws_port` | `81` | the port of the page's WebSocket |
| `brightness_light` | — | a light whose brightness is the display's (the Zillominee's LED strip); else the display's brightness number |
| `mirror` | `false` | the display live in the **Home** tab: the firmware embeds the project's mirror module (Emscripten needed at compile time) |
| `gallery` | — | the address of the display's gallery in the [Cast add-on](../home-assistant/cast-addon), shared by every browser |
| `storage` | — | images kept on the display: a partition of that size (`512KB`, `4MB`), taken from the two firmware partitions |

## The Paint tab

It comes with the **paint extension**, declared in the display's shared YAML by its block and its mode (the mode's
place in the list is the order of `mode_next`):

```yaml
zilloscope_mode:
  - platform: zilloscope_mode_paint
    name: paint
zilloscope_paint:
  clear_button:
    name: Clear drawing   # a button that clears the drawing
  image_count_sensor:
    name: Paint images    # the number of images kept on the display
```

Both entities are optional. The extension also brings two [services](../home-assistant/services#the-drawing):
`paint_show` shows an image kept on the display by its name, `paint_clear` clears the drawing. The mode without the
block, or the block without the mode, is refused at compile time. Firmwares before this version had `features:
[paint]` in `zilloscope_web:` instead: that option is now refused, with the message that names the block.

## Images kept on the display

`storage` changes the display's partition table: the first firmware with it is flashed **over USB**, with the
factory image, as the [first flash](../firmware/flash). The updates over the network follow as before. Without the
partition (a firmware with `storage` sent over the network), the page simply has no images on the display. 512 KB
hold about 120 drawings of the Zillominee, 4 MB about a hundred of Megazillo's.

A display with the `sd` [capability](settings#capabilities) also keeps images on its **memory card**, a second
volume. The drawer then lists the images of both, those of the card marked **SD**, with the room of each; **Save**
goes to the card while it is in, to the partition otherwise. Taken out, the card's images leave the list until it is
put back; nothing is copied from one volume to the other. On the device, the card is bound by `zilloscope_sd`
([settings](settings#capabilities)), its images in a `zilloscope` folder of the card; the simulator has its own card
(its page's **Capabilities** card puts it in or takes it out).

## Who can connect

The page and its HTTP requests are those of ESPHome's `web_server`: its `auth:` (a password) and its rule on other
sites apply. The WebSocket of port 81 follows the same rule: a browser may open it only from the display's own page
(a page of another site is refused); a program that is not a browser, such as the Cast add-on, may. With a password
on `web_server`, the page gets a token from the display, behind that password, and the WebSocket asks for it.

Anyone on your network can still reach the display: keep it on a network you trust.
