# Simulator and mirror

The simulator and the mirrors run **the same controller** as the device, compiled to WebAssembly. The simulator runs
it like a device; a mirror follows it from the state the device publishes.

```text
            ┌──────────── display state (one line) ─────────────┐
            │                                                    ▼
 device or simulator                                     mirror (card, page)
 controller that runs                                    controller that follows
 the life cycle                                          the same pixels at the same step
```

## The simulator

| Part | Where | Role |
|---|---|---|
| the simulated device | `sim/port/sim.cpp`, compiled to `<project>_sim.wasm` | the controller and its configuration, the simulator’s binding |
| the Node server | `web/simulator/server/` | runs the WebAssembly, serves the simulator’s page and the display’s page, answers ESPHome’s native API |
| the native API | `web/simulator/server/api.ts`, `crypto.ts` | Home Assistant takes it for an ESPHome device: entities, services, encryption |
| the page | `web/simulator/page/` | the display, its controls, the test bench |

The configuration comes from `tools/gen_config.py`: `zilloscope_config.h` (the compiled configuration) and
`config.json` (the entities, the catalogue of types for the test bench). The simulator also receives E1.31, and makes
the extensions’ entities and services from their declarations, like the device.

## The mirror

The **mirror module** (`sim/mirror/mirror.cpp`, compiled to `<project>_web.mjs`) is the controller in mirror mode,
with the same compiled configuration. It is fed by the display state the device publishes, instead of the services:
it draws the same pixels at the same step, **without any frame travelling**.

| Where | How it receives the state |
|---|---|
| the Home Assistant card | the device’s `display_state` entity (and `display_notification` for the text) |
| the simulator’s page | its WebSocket |
| the Home tab of the display’s page | the web channel, with `mirror: true` |

**The version of its calls.** The module exports `zsm_abi()` (5 today); `web/common/mirror.ts` knows its own
(`MIRROR_ABI`), which also appears in the module’s address. A card refuses a module of another version with a
message, rather than failing at every frame.

**The effects’ pictures.** The module is compiled **without** the effects’
[packs of assets](/dev/custom/component-effect#an-effect-with-heavy-data): embedded in the firmware, it would put them
there a second time. When such an effect starts, the mirror asks for its pack beside its module, as
`assets/<name>-<digest>`:

| Where | The address |
|---|---|
| the display’s page, the simulator’s | `/zilloscope/assets/…` |
| the card | `/local/zilloscope/assets/…` |

While it waits it holds its frame, 10 s at most; the effect then counts as unknown, until the pack comes. The pack is
checked whole, the effect caught up, and the mirror draws the same pixels as the device. It keeps only one at a time
(`components/zilloscope/asset_loader.h`, `web/common/assets.ts`).

## The display state

A line of text under 255 characters (a Home Assistant state), starting with `2;`:

```text
2;project;width;height;fingerprint;at;state;since;mode;effect;effect_since;ntype;nsince;ntimeout;
brightness;seed;live;clock;shift;utc_offset;capabilities;setup
```

It says everything a mirror needs: the project and the fingerprint, the step the state applies at, the life cycle’s
state, the mode, the effect and their start steps, the notification, the brightness, the seed, the shift of the time
jumps, the offset from UTC (to show the device’s time in any time zone), the capabilities present, the assistant
running. Each field in detail: [Display state](/dev/reference/display-state).

## The fingerprint

The display publishes a **fingerprint** of its configuration and of the code its pixels come from
(`registry.code_digest`: all the shared C and C++ sources, except the bindings). The card loads
`<project>.js?v=<fingerprint>`: a module built for another fingerprint is reported (“built from another configuration
or code”), and a rebuilt module changes address, so the browser’s cache does not hide it.

## What a mirror cannot know

The mirror can tell when its frame is not the device’s, and the card then shows a placeholder:

| Case | Why |
|---|---|
| the paint mode | the drawing is only on the device; the add-on’s relay passes it to the cards |
| a live effect not followed | its values have not arrived ([Live effects](/dev/architecture/live-effects)) |
| an effect without its pictures | its pack of assets is not there yet, or could not be loaded; the mirror asks for it again |
| an OTA | the device publishes nothing during the update |
| an E1.31 stream | the stream’s frames come from the relay; without it, the `stream_remote` screen |

## Catching up

A mirror that arrives midway replays the last minute, spread over several frames; a time jump is applied through the
published shift ([Steps and determinism](/dev/architecture/steps-and-determinism)).

The tools: [The simulator](/dev/tools/simulator), [Configuration and WebAssembly](/dev/tools/config-and-wasm).
