# Screens, modes and views

What the display shows falls into three kinds: the **screens**, shown outside the modes; the **modes**, what it shows
most of the time; and the **views**, which draw a mode for a project.

## The screens

One screen per **slot**, and each project brings all of them, drawn for its size: without one of them, the
configuration is refused. Two are optional: `transfer`, and `unavailable`, which a configuration needs as soon as one of
its effects may lack something.

| Slot | Shown |
|---|---|
| `splash` | at start, played whole; its length comes from the screen (`duration_ms()`) |
| `waiting` | as long as the time is not known; `status`: `STARTING` or `SYNCING TIME` |
| `notification` | a notification (a `NotificationScreen`) |
| `ota` | during an update; `progress` from 0 to 1, `status`: empty, `DONE` or `ERROR` |
| `stream_waiting` | in stream mode, as long as no source sends |
| `stream_remote` | in a mirror, in stream mode, when the stream’s frames do not reach it |
| `offline` | in a mirror, when the device publishes nothing any more; `status`: `SINCE 14:32` |
| `transfer` | in the effects mode, while the memory card receives a file with 300 KB or more to come, instead of the effect, which starts again afterwards; `progress` from 0 to 1, `status`: empty, `CHECKING`, `DONE` or `ERROR`. Without this screen, the effect goes on and the file is received more slowly |
| `unavailable` | instead of an effect that lacks what it needs: a required capability (`missing`), or its pack of assets on the memory card (`status`, `name`, `file`). Without this screen, a configuration with such an effect is refused |

```cpp
class Screen {
 public:
  virtual void start(Canvas &canvas, Rng &rng) {}
  virtual void render(Canvas &canvas, const ScreenContext &ctx) = 0;
  virtual uint32_t duration_ms() const { return 0; }  // splash
};
```

`ScreenContext` gives the time elapsed, the time of day (`WallClock`), the generator, the status text and the
progress. The start and waiting screens may keep a state: they are created again at their start step, and a mirror
replays them. The others keep nothing from one step to the next.

A **notification screen** receives the notification (its type, its text, its duration) and returns `false` once it is
over. The four types are `info`, `warning`, `alert` and `text`.

## The modes

A mode holds **data and behaviour**: the time, values from Home Assistant. It does not draw for a size itself: its
view does.

```cpp
class Mode {
 public:
  virtual const char *type() const = 0;
  virtual void render(Canvas &canvas, const ModeContext &ctx) = 0;
  virtual std::vector<InputSpec> inputs() const { return {}; }
  virtual bool mirrored() const { return true; }
};
```

| Mode | Component | What it holds |
|---|---|---|
| `clock` | `zilloscope_mode_clock` | the time |
| `weather` | `zilloscope_mode_weather` | Home Assistant’s weather |
| `tiles` | `zilloscope_mode_tiles` | a list of Home Assistant values shown in turn, each with its icon |
| `media` | `zilloscope_mode_media` | what Home Assistant’s media players play, one at a time |
| `flights` | `zilloscope_mode_flights` | the aircraft around the home, from the Zilloscope Flights integration |
| `effects` | `zilloscope_mode_effects` | nothing: the controller shows the current effect |
| `paint` | `zilloscope_mode_paint` | a drawing sent by the page; not followed by the mirrors (`mirrored()` false) |
| `stream` | the controller | the E1.31 stream’s pseudo-mode |

A mode draws at each step on a cleared canvas, from the `ModeContext` alone: the step’s time, the time of day, the
inputs, a generator seeded by (seed, mode name, step). It keeps no state of its own (but `paint`).

**Home Assistant inputs.** A mode declares the values it reads (`InputSpec`: a key `<mode>.<field>`, an entity, an
attribute). The ESPHome binding subscribes to them; the simulator offers them on its page. The mode reads them in
`Inputs`, which leaves out the `unavailable` and `unknown` values.

**The change of a value.** `Inputs` also keeps, for each value, the one before its last change (`previous`) and the
step it changed at (`changed_ms`, on the clock of the `now_ms` a mode gets): the age of a change is
`now_ms − changed_ms`, enough to animate it without state. Whoever receives the value dates it, at the step it applies
from: the device, the simulator and each mirror. The first value received has no previous one: a mirror that joins
after a change does not play it, and the animations are short. The card and the device receive a value from Home
Assistant a few hundred milliseconds apart, so an animation of a change can show that gap while it lasts.

## The views

Each mode type has **a view interface** (`ClockView`, `WeatherView`…), and each project brings one, for its size,
registered by `register_view(mode_type, name, …)`. A view keeps nothing from one step to the next: it draws the mode’s
data from the step’s time (`ViewContext`).

```text
weather mode (core)  ──data──►  megazillo_weather view (project)  ──►  192 × 64 canvas
```

A new mode type is therefore a mode platform in the core (`register_mode_platform`) and a view in each project that
uses it.

**What a view declares.** A view may declare what it can draw (`register_view(..., traits={...})`), for its mode
platform to refuse the rest at `esphome config`. The `tiles` mode's views declare their icon size, the rows of an item
they show, their styles, their change animations and how long these last. The `tiles` mode draws one item at a time
through its view; the `media` mode one media player at a time (`MediaView`: `render` for a player, `render_idle` for
the "nothing playing" screen), its progress computed at each step (`zilloscope_mode_media/media_position.h`), and
with `cover: home_assistant` each player's cover at the size the view asks (`cover_size()`), given to it in `MediaItem::cover`
(a `Picture`, `zilloscope_gfx/picture.h`, drawn by `draw_picture`). A mode asks for such pictures at each step
(`Mode::pictures`, their addresses on Home Assistant, from its inputs); the [images component](#the-images-component)
downloads them as it does the icons, on the device and in each mirror, and the mode finds them in `ModeContext::images`. What every mode shown item by item shares is the core's (the base `RotatedMode`, `zilloscope/rotated_mode.h`, on
`zilloscope/item_rotation.h`, its YAML options in `item_rotation.py`; the mode only says which items it can show and
draws one): the rotation (each item for its dwell, in turn, from the epoch, among those the mode can
show), Home Assistant's choice (the item service, Current Item, next and previous, Item Rotation) and the transition
from one item to the next (`zilloscope_gfx/transition.h`), the same for every project: both items drawn on their
canvases, then composed. The `flights` mode gives its view the whole sky at once (`FlightsView::render` with a `FlightsSky`,
`zilloscope_mode_flights/flights_mode.h`): the source's state, each aircraft at the step's time with its distance,
bearing and closest approach, the tracked one, and the cards in turn with their transition: the same rotation as the
items (`ItemRotation`), drawn by the view into its own box through the core's `TransitionCanvases`
(`item_rotation.h`); its drawings come from the mode's radar kit (`zilloscope_mode_flights/radar.h`, compiled only with a flights mode: rings, the sweep and its trail,
the afterglow, an aircraft in eight headings and its wake; `zilloscope_gfx/angle.h`: sines and bearings in integers).
What an aircraft shows is the mode's too, the same on every display (`flights::display_name`, `altitude_band`,
`airline_band`, `light_aircraft`, `FlightsSky::live`): a view chooses only its colours and its layout.

Writing them: [A mode and its view](/dev/custom/component-mode), [A screen](/dev/custom/component-screen).

## The images component

The icons and the pictures that are not compiled into the firmware (the icons downloaded or kept on the display, the
covers) come from a component of their own, `zilloscope_images`: the decoders (GIF, PNG, JPEG), what is asked and kept,
and on the device the download. The core and the modes only know its interface, `zilloscope/images.h`.

- **Nobody writes it in the YAML**: what needs it loads it (an icon whose `source` is not `compiled`, `cover:`). A display
  without such an image has none of its code.
- **Over `http://`**, the device downloads with a small client of its own (`plain_http_esphome.h`). TLS and ESP-IDF's
  client are compiled only when an address is `https://`: an icon's, or `homeassistant_url` for the covers.
- **A mode with pictures** says so in its declaration: `register_mode_platform(…, pictures=)`, a function of its
  configuration.
