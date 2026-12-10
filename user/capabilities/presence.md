# Presence

The `presence` capability turns the screen off when nobody is there, and back on when someone returns.

## Day to day

With a **rule** in the shared YAML, the display goes dark after a while without anyone, and lights up again as soon
as someone comes back:

```yaml
zilloscope:
  capabilities:
    presence:
      when_absent:
        after: 10min         # without anyone that long (1 s at least)
        action: screen_off   # the only action yet
```

This darkness is the rule's, apart from the **Display** switch of Home Assistant, which stays on:

- someone coming back never switches on a display switched off by hand;
- switching the switch on during the darkness lights the display, and the absence is then counted from there.

The capability is **present** once its sensor has a state. Without it, no rule: the display stays lit. The Home
Assistant cards and the simulator's page show the display dark when the rule darkens it.

## The binding

In the hardware YAML, the binding takes `binary_sensor_id`: any ESPHome binary sensor, on while someone is there (a
radar's presence: LD2410, LD2450, LD6004…; a PIR; a sensor of another device; a Home Assistant sensor).

```yaml
zilloscope_presence:
  binary_sensor_id: room_presence
```

## The assistant

The **PRESENCE** assistant, in the [Setup](../web/setup) tab of the display's page, shows the sensor's state live, to
check it: walk out of the room, then come back, and it says when it saw both. Nothing goes dark during the session.

Its slider sets the delay before the display goes dark, in minutes (0: never); this delay takes the place of the
YAML's `when_absent: after`, which stays the default. The display keeps it; to keep it after an erase of the flash as
well, copy the line the page gives into the binding (in seconds, or a time such as `5min`):

```yaml
zilloscope_presence:
  binary_sensor_id: room_presence
  calibration: { after: 300 }
  setup_state:  # optional: where the setting comes from (set 2026-12-07, from YAML, not set)
    name: Presence setup
```
