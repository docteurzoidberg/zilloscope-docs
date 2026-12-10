# Your first simulator

The simulator runs a display’s firmware on your PC, compiled to WebAssembly: same modes, same effects, same pixels
as the device. It serves a page to see it and drive it, the display’s web page, and ESPHome’s native API, like a real
device.

## With the agent

Just ask:

```text
Start the Megazillo simulator.
```

The `simulator` skill loads: the agent builds the WebAssembly if it is missing or out of date, starts the instance
and gives you the address of its page. Instances run detached: they outlive the Claude Code session. Other requests
for the same skill:

```text
How are the simulators doing?
Rebuild the Zillominee simulator and restart it.
Run the mirror tests of Megazillo.
Stop all the simulators.
```

## What you see

Each display has its ports, set in `projects/<name>/esphome/devices/<name>.simulator.json`:

| Display | Simulator page | Display page | Native API | E1.31 |
|---|---|---|---|---|
| `megazillo` | 8773 | 8783 | 6054 | 5588 |
| `zillominee` | 8771 | 8781 | 6055 | 5568 |
| `testbed` | 8772 | 8782 | 6056 | 5578 |

- **The simulator page** (`http://localhost:8773/` for Megazillo): the display in its LED look, and cards to drive
  it: **Modes**, **Effects**, **Notification**, each mode’s Home Assistant inputs (weather…), **Device**, **Tests**,
  and, depending on the YAML, **Capabilities** and **Extensions**. It is described in
  [The simulator page](/dev/tools/simulator-page).
- **The display page** (`http://localhost:8783/`): the one the device serves, the same as in the
  [user guide](/user/web/overview).

To change the mode, click `clock`, `weather` or `effects` in the **Modes** card: the display switches to that mode,
as when Home Assistant calls its service.

## By hand

Everything goes through `tools/simulator.py`, from the root of the repository:

```sh
python3 tools/simulator.py megazillo build     # the configuration checked, then the WebAssembly
python3 tools/simulator.py megazillo run       # in the background; prints the page's address
python3 tools/simulator.py status              # the running instances: mode, frames per second, Home Assistant
python3 tools/simulator.py megazillo logs      # the end of its log
python3 tools/simulator.py megazillo stop
```

`python3 tools/simulator.py list` gives the displays, their ports and the date of their build. With `run --watch`,
the instance restarts by itself when `build` remakes the WebAssembly: after a change of the C++ or of the YAML,
`build` is enough.

With `ZS_TOOLCHAIN=docker`, the build runs in the image and the instance runs in a container `zs-sim-<name>`.

The commands in detail: [The simulator](/dev/tools/simulator).

Next: [the simulator in Home Assistant](/dev/start/simulator-in-ha).
