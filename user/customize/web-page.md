# The web page's options

Each display serves its own web page, built into its firmware and served by ESPHome's built-in web server: see
[The web page](../web/overview). This page says how to set it in the display's YAML: its options, the paint
extension, the images kept on the display.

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

## ESPHome's own interface

The page draws the display's entities itself, in its **ESPHome** tab. To have ESPHome's own interface too, in a tab
named **ESPHome v3**, add its block; it takes about 25 KB of the firmware:

```yaml
zilloscope_web_original:
```

It needs `esphome_ui: true` (the default). Without the block, none of it is in the firmware.

## The paint extension

The page's [Paint](../web/paint) tab and the `paint` mode come with the **paint extension**, declared in the display's shared YAML by its block and its mode (the mode's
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

A display with the `sd` [capability](../capabilities/sd) also keeps images on its **memory card**, a second
volume. The drawer then lists the images of both, those of the card marked **SD**, with the room of each; **Save**
goes to the card while it is in, to the partition otherwise. Taken out, the card's images leave the list until it is
put back; nothing is copied from one volume to the other. On the device, the card is bound by `zilloscope_sd`
([the memory card](../capabilities/sd)), its images in a `zilloscope` folder of the card; the simulator has its own card
(its page's **Capabilities** card puts it in or takes it out).

Who can connect to the page: see [The web page](../web/overview#who-can-connect).
