# Test stream and API

Two tools to try a display from the outside: send an E1.31 stream, and check what Home Assistant sees.

## `stream.ts`

```sh
cd web
npx tsx simulator/tools/stream.ts pattern universes                  # one colour per universe
npx tsx simulator/tools/stream.ts pattern plasma --fps 30
npx tsx simulator/tools/stream.ts file clip.gif --host 192.0.2.50
npx tsx simulator/tools/stream.ts pattern solid --color ff0000 --priority 150 --source-name alert
```

It sends E1.31 to a display or a simulator: a pattern (`universes`, `gradient`, `grid`, `plasma`, `chase`, `solid`),
or a GIF or a video read by ffmpeg. The frames are laid out as the display expects them: 170 pixels per universe, a
pixel’s index being `y × width + x`.

| Option | Default | Role |
|---|---|---|
| `--host`, `--port` | `127.0.0.1`, 5568 | the destination, unicast |
| `--multicast` | | each universe to `239.255.<hi>.<lo>` |
| `--universe` | 1 | the first universe |
| `--width`, `--height` | 192 × 64 | the size |
| `--fps`, `--duration` | 30, endless | the frame rate, the length |
| `--priority`, `--cid`, `--source-name` | 100, random, `zilloscope-stream` | the source’s identity, for arbitration |
| `--preview` | | `Preview_Data` packets, which a conforming receiver ignores |
| `--no-terminate` | | stop without the end packets (the receiver waits 2.5 s) |
| `--stale <n>` | | every n frames, a black out-of-sequence packet, which must be ignored |

**Two sources at once**, to try arbitration: two `stream.ts` with different `--priority`, or the same priority and
chosen `--cid` values (the lowest wins). The simulator’s page also has two built-in sources
([The simulator page](/dev/tools/simulator-page)).

**`pixel-cast`** is a separate tool, in Rust, more complete (patterns, images, GIFs, videos, JSON output):

```sh
cargo install --git https://github.com/docteurzoidberg/pixel-cast
```

## `api_check.py`

```sh
~/esphome/venv/bin/python web/simulator/tools/api_check.py --port 6054 [--psk KEY] --reference tests/api-reference/megazillo.json
```

It talks to the native API of a simulator (or a device) with `aioesphomeapi`, Home Assistant’s library: it reads the
device, lists its entities and services, subscribes to the states, and can call a service (`--call SERVICE
key=value`). `--psk` gives the encryption key (a simulator’s is in `web/simulator/.state/<project>/api_key`).

**The reference lists** (`tests/api-reference/`) keep what Home Assistant sees of each display: each entity
(platform, identifier, name, every option) and each service with its arguments.

| File | Against |
|---|---|
| `<project>.json` | the simulator |
| `<project>-device.json` | the device |

| Option | Effect |
|---|---|
| `--reference FILE` | compares; exit code 1 on a difference; expected: `identical` |
| `--write-reference FILE` | writes the list, after a deliberate change, in the same commit |

What Home Assistant sees must only change through a deliberate change: a renamed entity breaks the user’s automations
and dashboards.
