# Names and settings

The rest of what can be set without code: the names seen by Home Assistant, the brightness, the start, E1.31, the
capabilities. The settings are in the `zilloscope:` section of the project's shared YAML, except the device's name, in
its hardware YAML.

## The device's name

```yaml
esphome:
  name: megazillo
  friendly_name: Megazillo
```

`name` is the ESPHome name: it gives the display's address (`megazillo.local`), the prefix of its services
(`esphome.megazillo_mode`) and that of its entities. `friendly_name` is the name shown in Home Assistant.

## Entities

Each entity is optional: without its line, it does not exist. Its `name` gives its name in Home Assistant.

| Key | Entity |
|---|---|
| `mode_sensor`, `effect_sensor` | the mode and the effect shown |
| `display_state_sensor` | the display state, which the [card](../home-assistant/card) reads: to keep |
| `display_notification_sensor` | the text of the notification shown |
| `brightness_number` | the brightness, from 0 to 100 % |
| `display_switch` | the screen on or off |
| `notification_text`, `notification_type`, `notification_button` | a notification sent by hand; the three together, or none |
| `mode_next_button`, `mode_prev_button`, `next_effect_button`, `previous_effect_button` | buttons to go to the next or previous mode or effect |

```yaml
zilloscope:
  mode_sensor:
    name: Current Display Mode
  brightness_number:
    name: Brightness
```

A changed name changes the entity's identifier in Home Assistant: think of the dashboards and the automations that
use it.

## Brightness

| Key | Role |
|---|---|
| `max_brightness` | the LEDs' real brightness when Home Assistant asks for 100 %; 60 % on Megazillo |
| `full_white_watts` | the estimated power of an all-white frame at full brightness, to estimate the power drawn |
| `power_gamma` | for that estimate, the gamma the LED driver applies (1: none, the default; 1.8 on the Zillominee) |
| `max_watts` | for that estimate, the most the LED driver lets the display draw, in watts, when it caps the current (0: no cap, the default) |

`max_brightness` protects the power supply and the eyes: 100 % in Home Assistant never goes beyond this ceiling.

## The start

| Key | Role |
|---|---|
| `splash` | the start screen at power-on; `false` to do without it (yes by default) |
| `waiting_min_ms` | without a start screen, the shortest time of the waiting screen, in milliseconds (3000 by default) |

## E1.31

| Key | Role |
|---|---|
| `e131_universe` | the first universe of pixel streams (1 by default): see [Sending pixels](../streaming/e131) |

## Capabilities

Optional hardware functions a display has, enabled at build time in the `zilloscope:` section of the shared YAML:

```yaml
zilloscope:
  capabilities:
    sd: {}
    motion: {}
```

| Key | Function |
|---|---|
| `clock` | a battery-backed real-time clock |
| `light` | an illuminance sensor |
| `motion` | a motion sensor (accelerometer, gyroscope) |
| `presence` | a presence sensor |
| `sd` | a microSD card |
| `sound` | a speaker |
| `sound_level` | a microphone's sound level |

An effect that needs a capability, or one of its options that needs one, is refused by `esphome config` on a display
without it.

An enabled capability also needs, in the hardware YAML, its **binding**: the component that tells the display what
the hardware senses, through a generic ESPHome component (any light sensor, any IMU…). Without it the capability
stays absent, and the effects that require it show their "NO …" screen. A binding without its capability enabled is
refused by `esphome config`.

| Capability | Binding | Takes |
|---|---|---|
| `clock` | `zilloscope_clock` | `time_id`: an ESPHome time source of a chip (PCF85063, PCF8563, DS1307…), which keeps the time without the network |
| `light` | `zilloscope_light` | `sensor_id`: an ESPHome sensor in lux (BH1750, VEML7700, a sensor of another device…) |
| `sd` | `zilloscope_sd` | the pins of a microSD slot in SDMMC mode, 1 line: `clk_pin`, `cmd_pin`, `d0_pin`, `d3_pin` (held high); needs `zilloscope_web` |

```yaml
zilloscope_light:
  sensor_id: room_lux
  present:  # optional: a diagnostic entity, on while the capability is present
    name: Light sensor present
```

The clock capability is present once its time source has given a valid time: not with a halted oscillator (no
battery, or a dead one), which ESPHome refuses to read. The display then starts at the right time without the Wi-Fi or
Home Assistant; when Home Assistant's time comes, the scenes go on where they were. The time source is read at start
(`esphome: on_boot:` with its `read_time` action), and Home Assistant's time written into it at each sync
(`on_time_sync:` with its `write_time` action), as Megazillo's hardware YAML does. The light capability is present
while its sensor has a value; a sensor that stops sending can be made absent after a
while with its own `timeout:` filter. The sd capability is present while a card is in: the display looks for it every
2 s, and never formats it (a card formatted on a computer in FAT32; exFAT, common on cards of 64 GB and more, is not read). ESPHome has no component for memory cards:
`zilloscope_sd` drives the card itself, in a task of its own, so that writing an image never slows the display down. The other bindings come with their capabilities. In the simulator, the
capabilities are absent for now.

## After a change

1. [Update](../firmware/update) the display.
2. Copy the card's new module to Home Assistant: a change of the screens, the modes, the effects or their settings
   changes the configuration's fingerprint, and the card would otherwise say "built from another configuration".

New screens, new effects and new views belong to the developer guide: see
[Custom modes, effects and screens](/dev/custom/choose).
