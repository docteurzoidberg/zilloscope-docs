# A screen

Screens are what the display shows outside the modes: the start, the wait for the time, a notification, an update,
the stream, the device’s absence. Each project brings **all** of them, drawn for its size: the core has none, and a
configuration that lacks one is refused. The principle and the list of slots:
[Screens, modes and views](/dev/architecture/screens-modes-views).

Each screen has a component of its own,
`projects/<project>/esphome/components/<project>_screens/<project>_screen_<name>/`: its code, its options, its tests.
Megazillo’s serve as the example; `tools/new_display.py` writes temporary ones for a new project.

## With the agent

```text
An animated start screen for the Zillominee.
A scrolling notification for hallway.
```

The agent writes what this page describes: [A mode, a view, a screen](/dev/agent/modes-and-screens). For a new
project, the `new-display` skill replaces the placeholder screens ([Creating a display](/dev/agent/new-display)).

## A slot screen

The class derives from `zilloscope::Screen` (`components/zilloscope/screen.h`):

```cpp
class Screen {
 public:
  virtual void start(Canvas &canvas, Rng &rng) {}
  virtual void render(Canvas &canvas, const ScreenContext &ctx) = 0;
  virtual uint32_t duration_ms() const { return 0; }  // splash only
};
```

| Member of `ScreenContext` | Content |
|---|---|
| `elapsed_ms` | `splash`, `waiting`, `transfer`: since the screen started; `unavailable`: since the effect did; the others: the step’s time |
| `clock` | the time of day |
| `rng` | the generator (see below) |
| `status` | `waiting`: `STARTING` or `SYNCING TIME`; `offline`: `SINCE 14:32` or empty; `ota`: empty, `DONE` or `ERROR`; `transfer`: the same, and `CHECKING` before the result; `unavailable`: what is wrong with the pack, `NO CARD`, `NO FILE`, `BAD FILE` or `NO MEMORY`, else empty |
| `progress` | `ota`, `transfer`: from 0 to 1 |
| `name`, `kilobytes` | `transfer`: the file’s name, 24 bytes at most, and its size; `unavailable`: the pack’s name |
| `file` | `unavailable`: the pack’s file, to put on the card |
| `missing` | `unavailable`: the required capabilities that are not there; 0 when the pack is what is missing |

**What may keep a state.** The start screen and the waiting screen are created again at their start step, with a
generator drawn from (seed, slot, start step): they may keep a state (the falling title, the radar), a mirror replays
them. The others are created once, keep nothing from one step to the next, and receive a generator drawn from (seed,
slot, step).

**The start’s length.** `duration_ms()` of the `splash` screen says how long it lasts (5.6 s for Megazillo): the
screen decides it, so that the device and every mirror end it at the same step.

## A notification screen

It derives from `zilloscope::NotificationScreen`, receives the notification, and says when it is over:

```cpp
bool NotificationScreen::render(Canvas &canvas, const Notification &notification, const ScreenContext &ctx) {
  canvas.clear();
  // a label band by type: INFO, WARNING, ALERT (hazard stripes); none for "text"
  // the text, centred if it fits, else scrolling once
  // ...
  return running;  // false once it is over
}
```

| Field of `Notification` | Content |
|---|---|
| `type` | `0` info, `1` warning, `2` alert, `4` text |
| `text` | the text, in UTF-8 |
| `timeout_ms` | the length asked for; 0: one full scroll, or 4 s if the text fits |

`ctx.elapsed_ms` counts from the start of the notification. The screen decides its end itself, from the text and the
length: it returns `false`, and the mode comes back at the next step.

## The shared look

`components/zilloscope_fx/look.h` has what the screens and the views of the displays share: the colours of the texts and
the gauges (`fx::kKhaki`, `fx::kGaugeEmpty`…), the scrolling line of colours (`fx::color_line`), the page dots of a view
that shows items in turn (`fx::page_dots`). A colour that one display alone has stays in its screens.

## The registration

In C++, a function of the component adds its screen (`registry.notifications()` for a notification screen):

```cpp
void register_splash_screen(Registry &registry) { registry.screens().add<SplashScreen>("megazillo_splash"); }
```

In Python (`__init__.py`), its declaration, with the slot it can fill:

```python
registry.register_screen("megazillo_splash", "megazillo::register_splash_screen", sizes=registry.exactly(192, 64),
                         slots=("splash",))
```

A notification screen is declared by `registry.register_notification`, without a slot. `slots=` keeps a screen for
some slots (without it, it goes anywhere). A screen can have options (`schema=`), like an effect: the style of the
Zillominee’s notifications (`banner`, `icon`, `big`).

## In the YAML

```yaml
zilloscope:
  screens:
    splash: megazillo_splash
    waiting: megazillo_waiting
    notification: megazillo_notification
    ota: megazillo_ota
    stream_waiting: megazillo_stream_waiting
    stream_remote: megazillo_stream_remote
    offline: megazillo_offline
    transfer: megazillo_transfer    # optional, for a display with a memory card
    unavailable: megazillo_unavailable  # for a display with an effect that may lack what it needs
```

A screen with options is written `{ type: ..., option: value }`.

## Trying it

The simulator’s test bench redefines a screen by its slot, with its options. The **Tests** card of its page plays the
states that show them: `restart` (the start), `restart without time` (the wait), `OTA ok` and `OTA error`, `offline`,
`hide the relayed frames` (`stream_remote`); a notification is sent from Home Assistant or the bench. Then:
[Testing](/dev/custom/component-testing).
