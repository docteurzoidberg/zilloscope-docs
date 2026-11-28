# The card

The `zilloscope-card` card shows a display in a Home Assistant dashboard, live, with its LEDs. It receives no
images: it reads the state published by the display (the `…_display_state` entity) and runs the same code as the
display. It therefore draws the same pixels, at the same moment, without loading the network.

A single card serves every display. For each one, it loads a module of its own project (`megazillo.js`,
`zillominee.js`): its screens, its effects, its look.

## Installing the card

The card comes as two kinds of files, to copy into Home Assistant's `/config/www/zilloscope/` folder:

| File | Role |
|---|---|
| `zilloscope-card.js` | the card itself, the same for every display |
| `<project>.js` | a display's module: `megazillo.js`, `zillominee.js` |

These files are built from the repository, in `build/card/`: see [The card, tools side](/dev/tools/card) in the
developer guide.

Then declare the card as a dashboard resource:

1. Open **Settings → Dashboards**, then the **⋮ → Resources** menu. The menu only shows in **advanced mode**, to
   turn on in your profile.
2. **Add resource**: the URL `/local/zilloscope/zilloscope-card.js?v=1`, of type **JavaScript module**.
3. Reload the browser page.

When `zilloscope-card.js` changes, raise the resource's version number (`?v=2`, then `?v=3`…), otherwise browsers
keep the old card. A `<project>.js` module does not need it: the card loads it with the digest of the display's
configuration.

## Adding the card to a dashboard

In the dashboard editor, the card is called **Zilloscope display**. In YAML, only the display is required:

```yaml
type: custom:zilloscope-card
device: Megazillo
```

`device` is the device's name in Home Assistant (or its ID). Instead, `entity` can give its state entity directly:
`sensor.megazillo_display_state`.

## Options

| Option | Default | Role |
|---|---|---|
| `device` | — | the device, by its name or its ID |
| `entity` | — | instead of `device`: the display's `…_display_state` entity |
| `notification_entity` | derived from `entity` | the `…_display_notification` entity, if its name does not follow that of `entity` |
| `led` | the project's look | the look of the LEDs: a preset and settings, see below |
| `frame` | `true` | the enclosure around the LEDs |
| `frame_color` | — | the enclosure's color, as `#rrggbb` |
| `delay` | `500` | the minimum delay of the picture behind the display, in milliseconds; the card raises it by itself if the display lags behind |
| `controls` | `false` | buttons for the display's services, to try things out |
| `services` | — | the display's ESPHome name for these buttons, if the card does not find it by itself |
| `relay` | — | the address of the add-on's relay, to also see the pixel streams (see below) |
| `simulator` | — | for developers: the page of a simulator, whose test bench opens in the card |

## The look of the LEDs

`led` starts from a preset and can change each of its settings:

```yaml
type: custom:zilloscope-card
device: Megazillo
led:
  preset: panel
  glow: 0.6
```

| Preset | Look |
|---|---|
| `panel` | HUB75 panels behind smoked acrylic, like Megazillo: square LEDs with rounded corners, black between them, a light glow |
| `diffuser` | LEDs behind a black grid and white diffusers, like the Zillominee: each cell evenly lit |

| Setting | Values | Role |
|---|---|---|
| `shape` | `square`, `round` | the shape of each LED |
| `size` | 0.3 to 1 | the size of each LED, relative to the grid pitch |
| `grid` | `#rrggbb` | the color of the grid between the LEDs |
| `surface` | `#rrggbb` | the color of an unlit cell |
| `glow` | 0 to 1 | the glow around lit LEDs |
| `smoke` | 0 to 1 | the smoked acrylic on top |

## Pixel streams

A pixel stream (E1.31) comes from outside: the card cannot compute its images. With the `relay` option, it receives
them from the relay of the Zilloscope Cast add-on:

```yaml
type: custom:zilloscope-card
device: Megazillo
relay: ws://homeassistant.local:8771/ws/megazillo
```

The last part of the address is the display's name in the add-on's options, in lowercase, with spaces and
punctuation replaced by `_`: "Megazillo Sim" gives `megazillo_sim`. Without `relay`, the card shows a screen that
announces the stream. See [The Cast add-on](./cast-addon).

![The card's screen during a pixel stream, without relay](/media/megazillo/screens/stream-remote.webp)

A Home Assistant page served over HTTPS refuses a `ws://` address: open the dashboard through Home Assistant's local
HTTP address instead.

## What the card can show

| What you see | Why |
|---|---|
| the display's **offline** screen, with the time since when it has been offline | the device is unavailable in Home Assistant |
| `waiting for the device's display state` | the display has not published its state yet |
| `… was built from another configuration or code than the device` | the `<project>.js` module copied into Home Assistant does not match the display's firmware: copy the module built from the same code |
| `… not found` | the device or the entity of the `device` or `entity` option does not exist |

![Megazillo's offline screen, in the card](/media/megazillo/screens/offline.webp)
