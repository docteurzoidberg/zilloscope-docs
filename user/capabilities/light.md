# Automatic brightness

The `light` capability sets the display's brightness from the room's light, measured by a sensor.

## Day to day

The display dims in the dark and brightens in daylight. Home Assistant's **Brightness** number becomes its ceiling:
the display takes the lower of the two. Without its sensor, the number alone again.

The capability is **present** while its sensor has a value; a sensor that stops sending can be made absent after a
while with its own `timeout:` filter.

## The curve

In the shared YAML, a **curve** says which brightness to give at which illuminance:

```yaml
zilloscope:
  capabilities:
    light:
      curve:                 # by increasing lux, up to 8 points
        - { lux: 0, brightness: 10% }
        - { lux: 50, brightness: 40% }
        - { lux: 500, brightness: 100% }
      smoothing: 10s         # the illuminance averaged over that time (default 10s)
      hysteresis: 5%         # the brightness moves only for that much (default 5%)
      floor: 5%              # never lower, unless the number is (default 0%)
```

Between two points, and in the smoothing, the illuminance goes by a logarithmic scale, as the eye sees it. The
hysteresis keeps a noisy sensor from making the display waver. A HUB75 panel loses its shades at low brightness: a
floor keeps them.

Place the sensor where the display does not light it, or its light would dim the display, then let it brighten again.

## The binding

In the hardware YAML, the binding takes `sensor_id`: any ESPHome sensor in lux (BH1750, VEML7700, TSL2591, a sensor
of another device, a Home Assistant sensor…).

```yaml
zilloscope_light:
  sensor_id: room_lux
```

## Learning the curve

Rather than writing the curve, you can **learn** it with the **LIGHT** assistant, in the [Setup](../web/setup) tab of
the display's page. Set Home Assistant's **Brightness** number to 100 % during the session: it stays the ceiling.

1. At the light of the moment, set the brightness that suits you with the slider: the display takes it at once.
2. **Keep this point**: the point is added to the curve, or takes the place of the one at a close light (less than
   twice or half of it). The last choice wins: a point that contradicts it (darker but brighter, lighter but dimmer)
   goes.
3. Two points at least (a dark room, a light one), then **Apply**.

Another time, at another hour, the assistant starts again from the curve in use to add more. The learned points take
the place of the YAML's; the smoothing, the hysteresis and the floor stay the YAML's (10 s, 5 % and 0 % without a
curve).

The display keeps the points; to keep them after an erase of the flash as well, copy the line the page gives into the
binding:

```yaml
zilloscope_light:
  sensor_id: room_lux
  calibration: { points: "3:8,120:35,800:80" }
  setup_state:  # optional: where the setting comes from (set 2026-12-07, from YAML, not set)
    name: Light setup
```
