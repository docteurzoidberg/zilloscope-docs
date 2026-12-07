# Modes

A display's modes are chosen in its project's shared YAML, without writing code:
`projects/megazillo/esphome/devices/megazillo.yaml` for Megazillo. After a change, [update](../firmware/update) the
display, then copy the card's new module to Home Assistant.

## Choosing the modes

```yaml
zilloscope:
  default_mode: clock

zilloscope_mode:
  - platform: zilloscope_mode_clock
    name: clock
    view: megazillo_clock
  - platform: zilloscope_mode_weather
    name: weather
    entity_id: weather.home
    view: megazillo_weather
  - platform: zilloscope_mode_effects
    name: effects
```

| Setting | Role |
|---|---|
| the order of the list | the order of `mode_next` and `mode_prev` |
| `name` | the mode's name in Home Assistant (services, **Current Display Mode** entity) |
| `default_mode` | the mode shown at start; without it, the first of the list |
| `view` | the mode's drawing, specific to the project |

A name is written in lowercase letters, digits and `_`, 24 characters at most. `stream` and `none` are reserved.
Removing a mode from the list removes it from the display; at least one is needed.

## The clock

The `zilloscope_mode_clock` mode has no option of its own: the time comes from Home Assistant, and its view draws it.
Megazillo's view has no option either. The Zillominee's has some:

```yaml
  - platform: zilloscope_mode_clock
    name: time
    view: { type: zillominee_clock, style: analog }
```

| Option of `zillominee_clock` | Role |
|---|---|
| `style` | `digital` (default) or `analog` |
| `hour_color`, `min_color`, `date_color`, `second_color` | the colours, as `0xRRGGBB`; `date_color` for the `digital` style |
| `scroller` | the colour line at the bottom of the screen (yes by default) |

## The weather

| Option | Role |
|---|---|
| `entity_id` | Home Assistant's weather entity (`weather.…`): the conditions and the temperature |
| `low_entity_id`, `high_entity_id` | optional, two sensors for the day's lowest and highest temperature |

The entity must exist in your Home Assistant, otherwise the mode shows "--". The Zillominee's view also sets the pace
of the icons (`speed`) and the colour of the temperature by steps (`temp_colors`).

## Effects

The `zilloscope_mode_effects` mode shows the list of effects: see [Effects](./effects).

## Paint

The `zilloscope_mode_paint` mode shows a drawing the display keeps until it restarts, drawn from its
[web page](./web-page#the-paint-tab), or an image it keeps, shown by the `paint_show` service. It comes with the paint
extension: the `zilloscope_paint:` block is needed, else the mode is refused. Drawing from the page, or `paint_show`,
switches the display to it.
