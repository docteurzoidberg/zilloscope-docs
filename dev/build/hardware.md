# Hardware

A Zilloscope display is an LED matrix driven by an ESP32 running ESPHome. The core assumes neither a size nor a type
of LED: the project declares them, and the hardware YAML wires them. The repository’s two displays serve as examples:

| | Zillominee | Megazillo |
|---|---|---|
| Size | 35 × 25 | 192 × 64 |
| LEDs | 875 WS2815 (12 V, the WS2812’s protocol), in a serpentine | 6 HUB75 panels 64 × 32, P2.5 |
| Board | ESP32 DevKit (`esp32doit-devkit-v1`) | Waveshare ESP32-S3-RGB-Matrix (ESP32-S3, 32 MB of flash and 16 MB of PSRAM, octal) |
| ESPHome output | `esp32_rmt_led_strip` + `addressable_light` | `hub75` ([The HUB75 output](/dev/build/hub75)) |
| Capabilities | none | clock (RTC), sound, microphone, motion (IMU), SD card |

## Addressable LED strips

A matrix of WS2812 (or compatible) strips is an ESPHome **addressable light**, then an `addressable_light` **display**
of the display’s size:

```yaml
light:
  - platform: esp32_rmt_led_strip
    id: matrix_leds
    chipset: WS2812
    pin: GPIO25
    num_leds: 875
display:
  - platform: addressable_light
    id: matrix
    addressable_light_id: matrix_leds
    width: 35
    height: 25
    rotation: 180
    auto_clear_enabled: false   # the core writes whole frames
    update_interval: 60s        # the core pushes a frame at each step
    pixel_mapper: |-
      return x % 2 == 0 ? x * 25 + (24 - y) : x * 25 + y;
```

**The wiring stays in the hardware.** The serpentine (`pixel_mapper`) and the rotation only concern the device: the
simulator and the mirrors draw the frame as it is. It is the only lambda allowed, in the hardware YAML, which the
simulator does not read.

## HUB75 panels

HUB75 panels in a chain, driven by ESPHome’s `hub75` component: see [The HUB75 output](/dev/build/hub75).

## The board

| Chip | For |
|---|---|
| ESP32 | a small display (a few hundred LEDs); the firmware fits in 1.5 MB per partition |
| ESP32-S3 with PSRAM | a large display, HUB75 panels; the PSRAM holds the frames |

**With PSRAM** (`psram:` in the YAML), the core puts the blocks of 16 KB and more there by itself: its frames (a
192 × 64 canvas is 36 KB), the larger effects, the frame’s copy for the panels. The internal RAM stays for the drivers,
the Wi-Fi and the sound. Each chip’s render budget: [Fast on the ESP32](/dev/custom/component-performance).

The optional hardware functions (clock, light, microphone, motion, presence, SD card, speaker) are plugged in as
**capabilities** ([Extensions and capabilities](/dev/architecture/extensions)).

## Power

The `zilloscope:` block estimates the power each frame draws, and bounds the brightness:

| Option | Role |
|---|---|
| `max_brightness` | the panels’ brightness at 100 % in Home Assistant (100 % = 255, the driver’s maximum) |
| `full_white_watts` | the estimated power of a white frame at full brightness; 0: no estimate |
| `power_gamma` | the gamma the LED driver applies (1: none), for the estimate |
| `max_watts` | the most the driver lets the display draw, in watts (a current limit; 0: none) |

Each frame’s estimate (`power_w` in the simulator) helps choose the power supply and `max_brightness` before wiring.
Then measure the real consumption: Megazillo keeps `max_brightness: 60%` while waiting for its own. On the ESPHome
side, a current limit of the driver (the Zillominee’s `power_estimation`) adds to the core’s.

A display’s hardware YAML: [The YAML files](/dev/build/yaml-layout).
