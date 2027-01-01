# Configuration and WebAssembly

The simulator and the mirrors run the same controller as the device, with the same configuration. Two tools make them
from the project’s shared YAML.

```text
<project>.yaml ──► gen_config.py ──► build/generated/<project>/zilloscope_config.h ─┐
   (shared)             │                                     config.json            │
                        └── --check: the device's main.cpp, in memory                ▼
                                                      build_wasm.py ──► build/wasm/<project>_sim.mjs
                                                                    └─► build/wasm/<project>_web.mjs
```

## `gen_config.py`

```sh
python3 tools/gen_config.py projects/megazillo/esphome/devices/megazillo.yaml [--check]
```

The shared YAML (`zilloscope:`, `zilloscope_mode:`, `zilloscope_effects:`, no hardware) is validated by ESPHome itself,
with the schemas of the core and the project, inside a stand-in hardware built in memory: nothing is written next to
the YAML. The result goes to `build/generated/<project>/`:

| File | Content | For |
|---|---|---|
| `zilloscope_config.h` | the same calls as the ESPHome binding (`set_screen`, `add_mode`, `add_effect`, the registration functions) | compiled into the simulator and the mirrors |
| `config.json` | the size, the entities the simulator announces (the extensions’ included), the fingerprint, the test bench’s catalogue, the features of the display’s page | the Node server |
| `assets/<name>-<digest>.zsp` | the effects’ packs of assets | served to the mirrors, copied with the card |

**`--check`** also makes ESPHome generate the device’s `main.cpp`, in memory: its calls must be those of the generated
file, and its settings (size, seed…) those of the controller’s configuration. Otherwise, the simulator would not do
what the device does. `simulator.py build` and `test config` run it.

**The fingerprint** identifies the configuration and the version of the code that draws it: `registry.code_digest`, a
digest of all the shared C and C++ sources, except the bindings. A mirror built from another YAML or other sources
than the device’s can tell.

## `build_wasm.py`

```sh
python3 tools/build_wasm.py [project…] [sim|web]
```

For each display named (or all of them, plus the core’s `testbed`): the configuration first (`gen_config.py
--check`), then the WebAssembly, with Emscripten:

| Build | For | Memory |
|---|---|---|
| `<project>_sim.mjs` | the simulated device, in Node; it reads the host’s files (the kept images) | 8 MB, fixed |
| `<project>_web.mjs` | the mirror, in the browser: a single module, its WebAssembly included | 2 MB, up to 32 MB for a pack of assets |

The simulator’s memory is **fixed**, without growth: an overflow must show up here, not on the device. The mirror’s
grows for the pack of assets of the effect shown: the module is compiled without the packs and asks for them
([Simulator and mirror](/dev/architecture/simulator-and-mirror#the-mirror)). The WebAssembly is built with
`-Oz`: the mirror module can be embedded in the firmware (`mirror: true`), it must be small (about 740 KB
compressed for Megazillo).

`npm run firmware` (in `web/`) runs the same script. The build date is the last commit’s. Emscripten comes from the
`PATH`, else from `EMSDK_DIR` or `~/sdk/emsdk`.
