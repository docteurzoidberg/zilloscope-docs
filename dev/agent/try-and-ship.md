# Trying and shipping

A change goes through four places, from the safest to the most real. The agent does the first ones by itself; the
last one always waits for your request.

```text
simulator ─► card (Home Assistant) ─► Cast add-on ─► device
```

## The simulator

```text
Rebuild the Megazillo simulator and run the mirror tests.
```

The `simulator` skill rebuilds the WebAssembly, restarts the instance if needed, and replays the mirror in virtual
time. This is where everything that draws shows: an effect, a screen, a view. Nothing leaves your PC.
In detail: [The simulator](/dev/tools/simulator).

## The card

```text
Deploy the card.
```

The `card-deploy` skill builds the card and the projects’ mirror modules, then copies to Home Assistant those that
changed, by the method chosen in `/setup`; with `manual`, it tells you which files to copy where. When the card
itself changed, it raises the version of its resource in the dashboard, so that the browsers load it again.

A mirror module carries the fingerprint of the configuration and of the code that draws: after a change of a screen
or an effect, it must be copied again, otherwise the card reports a module “built from another configuration or
code”. In detail: [The card](/dev/tools/card).

## The Cast add-on

```text
Update the Cast add-on.
Add the Zillominee to the add-on's displays.
```

The `cast-addon` skill rebuilds the add-on’s two binaries (the E1.31 relay and the DLNA casting), raising its
version, copies them to Home Assistant, installs the update and checks the relay. It is only needed after a change of
`addon/`, or to add a display. In detail: [The Cast add-on](/dev/tools/cast-addon).

## The device

Compiling and flashing a firmware happen **only on your explicit request** (`CLAUDE.md`):

```text
Compile the Megazillo firmware.
Flash Megazillo over the air.
```

The agent compiles with `tools/toolchain.py run esphome compile <yaml>`, on your machine or in the image. A few tips:

- **Group the flashes**: first finish every change that touches the firmware, then flash once.
- **After a trial flash**, flash the official firmware again: otherwise the device’s fingerprint no longer matches
  the card’s module.
- **A new partition table** (the image storage, for instance) needs a flash over USB, once.

In detail: [Compile and flash](/dev/build/compile-and-flash).

## What stays with you

| What | Why |
|---|---|
| Looking at the device | neither the simulator nor the card sees the real light, the flicker or the heat |
| Accepting a change visible in Home Assistant | according to your answer to `/setup` |
| Plugging, unplugging, flashing over USB | the agent does not touch the hardware |

Next: [keeping the documentation up to date](/dev/agent/docs).
