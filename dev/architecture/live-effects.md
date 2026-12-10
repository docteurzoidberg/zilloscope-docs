# Live effects in the mirrors

A **live** effect draws what the display senses: the marbles of `marbles`, on Megazillo, roll with the tilt its
inertial unit measures. A mirror does not receive these measurements, and the effect keeps a state from one step to
the next: it cannot compute it alone. The core therefore makes it follow the device another way.

## The principle

```text
device : snapshot of the effect at step N ─► values sensed at steps N+1, N+2, …
mirror : loads the snapshot at step N     ─► replays N+1, N+2, … with the same values ─► same pixels
```

1. The effect can write its state and read it back (`saves_state`, `save_state`, `load_state`), byte for byte,
   floats bit for bit (`live_state.h`): the smallest difference would make a simulation drift apart.
2. The device takes a **snapshot** of the effect at a step, then sends the **sensed values** of each step, those of
   the effect’s live capabilities only.
3. The mirror loads the snapshot when it reaches its step, then replays the following steps with these values.

A live effect that cannot save its state is not followed: the mirrors show a placeholder.

## The web channel’s `live` feature

The device sends the snapshot and the values through the `live` feature of its web channel, always present, but
silent while no client subscribes:

| Type | Role |
|---|---|
| `SUBSCRIBE` (40) | subscribe (1) or unsubscribe (0); subscribing again asks for a snapshot |
| `SNAPSHOT` (41) | a part of a snapshot (number, index, part count, bytes); sent on subscribing, when such an effect starts, restarts or comes back, and every 10 s (300 steps) |
| `SENSED` (42) | the steps’ values, four steps per message at most |

## The add-on’s relay

The Home Assistant cards do not talk to the device: the **add-on’s relay** does it for them. While a card shows a
live effect (it tells the relay), the relay is subscribed to the device’s `live` feature, keeps the last snapshot and
the values since, and passes them to the watching cards, on the connection they already have. Once no card watches,
it unsubscribes. The same connection to the device serves the paint mode’s drawing.

The mirror waits for the values of a step that have not arrived yet, 30 steps (1 s) at most; further behind, it stops
following until the next snapshot.

## In the simulator

The simulator has its own channel, its WebSocket: its page and the cards with the `simulator:` option receive the
snapshot and the values without going through the relay. The values come from the **Capabilities** card of its page
(tilt, tap, microphone level…).

## What checks it

- `tests/live_effects_test.cpp`: a live effect followed from a snapshot draws the same pixels as the original;
- `npm run test:mirror -- live:<effect>`: the same check, end to end, in the WebAssembly mirror.

Writing one: [Effects](/dev/architecture/effects), [Testing](/dev/custom/component-testing).
