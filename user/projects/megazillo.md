# Megazillo

Megazillo is a 192 × 64 pixel wall display, made of six HUB75 LED panels, for Home Assistant. It is the reference
display of this site: the pictures of every guide come from it.

![Megazillo’s sunset](/media/megazillo/effects/sunset.webp)

| | |
|---|---|
| **Creator** | DrZoid |
| **Screen** | 192 × 64 pixels (12,288 LEDs), 480 × 160 mm |
| **LEDs** | six 64 × 32 HUB75 panels with a 2.5 mm pitch |
| **Board** | Waveshare ESP32-S3-RGB-Matrix (ESP32-S3, 32 MB of flash, 16 MB of octal PSRAM) |
| **Enclosure** | 502 × 182 × 48 mm, 3D printed, hung on the wall by two keyholes |
| **Power** | 5 V taken from a PC power supply, about 40 W at worst |
| **Hardware and enclosure** | [docteurzoidberg/megazillo](https://github.com/docteurzoidberg/megazillo) |
| **Firmware** | [zilloscope-sdk, `projects/megazillo/`](https://github.com/docteurzoidberg/zilloscope-sdk/tree/main/projects/megazillo) |

## Its story

::: info To be written
The story of the display, told by its creator.
:::

## The hardware

The six panels form three columns on two rows. The board sits behind the top right panel, and a single chain of
ribbons links the panels, as a serpentine:

```
  top left ◄── top middle ◄── top right ◄── board
     │
     ▼
  bottom left ──► bottom middle ──► bottom right
```

The bottom row is mounted upside down. That way each ribbon goes from a panel to its neighbour, and short ribbons
are enough. The firmware turns the picture the right way up.

Two quirks of these panels are set in the device’s YAML:

- green and blue are swapped in them (RBG order): the green and blue pins are swapped too;
- the HUB75 clock runs at 16 MHz, 77 refreshes a second. At 20 MHz, the heaviest effects left the panels dark until
  a restart.

The board also brings features that Megazillo uses:

| Feature | What Megazillo does with it |
|---|---|
| **Backed-up clock** (RTC chip) | the right time from start-up, before the network, when its battery is in |
| **microSD card** | room for the pictures of the display’s web page |
| **Motion sensor** (IMU) | the marbles of the `marbles` effect roll when the display is tilted; a tap on the frame moves to the next effect |
| **Speaker** | a sound for the warning and alert notifications, except between 10 pm and 8 am |
| **Microphones** | the sound level of the room, for the effects and for Home Assistant |

## The enclosure

![Megazillo hung on the wall: khaki frame, smoked front](https://raw.githubusercontent.com/docteurzoidberg/megazillo/main/docs/images/render-hero.webp)

The enclosure is 3D printed on a Snapmaker U1, in a retro military style:

- a khaki PETG frame, in four pieces joined by tongues and dovetail keys, with no screw showing on the front;
- a smoked acrylic front, laid against the LEDs;
- the panels screwed onto a black PETG back, in three pieces, itself screwed to the frame;
- the power inlet on the right side, a four-pole LP-16 socket.

It was designed in Fusion. Its technical description (dimensions, parts, assembly) and the print files are in
[Megazillo’s repository](https://github.com/docteurzoidberg/megazillo).

The [3D mockup of the enclosure](https://docteurzoidberg.github.io/megazillo/?lang=en) can be viewed in the
browser, assembled or exploded, each part named.

![Exploded view of the enclosure, from the back](https://raw.githubusercontent.com/docteurzoidberg/megazillo/main/docs/images/render-exploded.webp)

*Blender renders of the Fusion design: “Megazillo” by DrZoid,
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), from
[Megazillo’s repository](https://github.com/docteurzoidberg/megazillo).*

## Power

Megazillo takes its 5 V from two Molex cables of a PC power supply, through the LP-16 socket. A fuse protects each
pair of wires, then two WAGO terminal blocks share the current out in a star: three Y cables to the panels, two
panels per cable, and one to the board. It draws about 40 W at worst. Its YAML caps the brightness at 60 %
(`max_brightness`), and the percentage set in Home Assistant applies to that cap.

## Its screens

| The clock | The weather |
|---|---|
| ![The clock](/media/megazillo/views/clock.webp) | ![The weather](/media/megazillo/views/weather.webp) |

| Start-up | An update |
|---|---|
| ![The title falling at start-up](/media/megazillo/screens/splash.webp) | ![The update over the network](/media/megazillo/screens/ota.webp) |

Megazillo’s modes are the clock (`clock`, at start-up), the weather (`weather`), the effects (`effects`) and drawing
(`paint`). The modes shared by every display are described in [Modes](/user/customize/modes).

## Its effects

Megazillo has 26 effects, made from 13 effect types. One type gives several effects with different options:
`sunset`, for instance, gives a sunset behind a city, above the sea, or a sun that sets and rises in a loop.

| Fire | Aurora | Warp |
|---|---|---|
| ![Fire](/media/megazillo/effects/fire.webp) | ![Aurora](/media/megazillo/effects/aurora.webp) | ![Warp](/media/megazillo/effects/warp.webp) |

| Plasma | Matrix | Snow |
|---|---|---|
| ![Plasma](/media/megazillo/effects/plasma.webp) | ![Matrix](/media/megazillo/effects/matrix.webp) | ![Snow](/media/megazillo/effects/snow.webp) |

| Type | Effects |
|---|---|
| `fire` | `fire`, `fire_fine`, `fire_coarse` |
| `bubbles` | `bubbles` |
| `aquarium` | `aquarium`, `aquarium_full` |
| `snow` | `snow` |
| `crystals` | `crystals` |
| `matrix` | `matrix`, `matrix_origin` |
| `trees` | `trees` |
| `aliens` | `aliens` |
| `aurora` | `aurora` |
| `warp` | `warp`, `hyperspace`, `warp_tunnel`, `warp_rainbow` |
| `sunset` | `sunset`, `sunset_cycle`, `sunset_city`, `sunset_sea`, `sunset_all` |
| `plasma` | `plasma`, `plasma_lava`, `plasma_neon` |
| `marbles` | `marbles` |

Choosing, adding or setting an effect: [Effects](/user/customize/effects).
