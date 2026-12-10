# The simulator in Home Assistant

The simulator answers ESPHome’s native API: Home Assistant adds it as a device, with its entities and its services,
and its card shows it as a real display. That is the way to work on a dashboard or an automation without hardware.

## With the agent

```text
Add the Megazillo simulator to Home Assistant.
Make the dashboard of the Zillominee simulator.
```

The agent follows your answers to `/setup`: it announces a simulator by mDNS only with your agreement, and changes
your Home Assistant only within the limits you set.

## Adding it

Two ways:

- **By mDNS**: the simulator announces itself on the network as `<name>-sim` (`megazillo-sim`), and Home Assistant
  offers it among its discovered devices. The announcement is set by `"mdns"` in `<name>.simulator.json`, or at each
  start by `run --mdns` or `--no-mdns` (`ZS_MDNS` wins over both). It is not possible in a Docker Desktop container.
- **By its address**: in Home Assistant, add the ESPHome integration with your PC’s address and the port of the
  simulator’s API (6054 for Megazillo).

The rest goes as for a device: [Adding the device](/user/home-assistant/device).

> [!WARNING]
> The simulator starts without an encryption key: Home Assistant sets one when adding it, then kept in
> `web/simulator/.state/<name>/api_key`. As long as no key is set, any client of the network may set one, or connect
> in clear. Add it from a trusted network.

**A MAC of its own.** Home Assistant recognises a device by its MAC. Without `"mac"` in its `simulator.json`, a
simulator takes the default MAC, that of the simulated Zillominee: another simulator added with it would take over its
entry. Give each new simulator its own (Megazillo: `"mac": "02:4D:5A:00:00:01"`). Likewise, Home Assistant keeps the
API’s port: do not change it for a device already added.

## What Home Assistant sees

The device is called “Megazillo Simulator” (`"friendly_name"` for another name). It has **the same entities and
services as the real device**: every one of the core the YAML declares, those of the extensions and of the
capabilities, with the same categories. The inputs are real: the weather mode reads the weather entity of your Home
Assistant.

`api_check.py` compares what Home Assistant sees with a reference list of the repository
([Test stream and API](/dev/tools/stream-and-api)).

## The card and its test bench

The [card](/user/home-assistant/card) shows the simulator like a device. With the `simulator:` option, it also gets
the test bench of the simulator page, folded under the display.

The card then reaches the simulator through your PC’s address (`ZS_PC_HOST`). The simulator only lets itself be
driven by its own page and by Home Assistant’s pages at the address `ZS_HA_HOST` (http and https, port 8123). If you
open Home Assistant through another address, add it to `ZS_SIM_ORIGINS` in `.env` (or `"origins"` in
`<name>.simulator.json`), then restart the simulator.

## Simulator and device together

The simulator and the real device can be in Home Assistant at the same time: their names differ (“Megazillo” and
“Megazillo Simulator”), and so do their entities (`*.megazillo_*` and `*.megazillo_simulator_*`).

Each project writes its dashboard, with a view for the device and one for its simulator:

```sh
python3 projects/megazillo/home-assistant/dashboard.py --lang en
```

The dashboard is written to `build/dashboards/megazillo.yaml` (`--json` for the JSON), its labels in English or in
French according to `--lang`, otherwise `ZS_LANG`. Paste it into a Home Assistant dashboard, in YAML mode.

Next: [next steps](/dev/start/next-steps).
