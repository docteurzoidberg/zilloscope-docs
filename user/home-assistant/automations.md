# Automations

A few automations to copy, for Megazillo. Paste them in **Settings → Automations & scenes → Create automation**,
menu **⋮ → Edit in YAML**.

The entities of the house (`binary_sensor.doorbell`, `sensor.washing_machine_power`…) are examples: replace them with
yours. For another display, replace `megazillo` in the names of the services and the entities with its own.

## The doorbell

A notification when someone rings. The screen is turned on first: with the screen off, the notification would go by
unseen.

```yaml
alias: Doorbell on Megazillo
triggers:
  - trigger: state
    entity_id: binary_sensor.doorbell
    to: "on"
actions:
  - action: switch.turn_on
    target:
      entity_id: switch.megazillo_display
  - action: esphome.megazillo_notify
    data:
      type: 0
      content: "DING DONG! SOMEONE IS AT THE DOOR"
```

![The doorbell notification on Megazillo](/media/megazillo/notifications/doorbell-en.webp)

## The washing machine is done

The washing machine is done when its plug measures less than 5 W for 3 minutes. The `numeric_state` trigger only
fires when the value crosses below the threshold: the notification is not repeated while the machine stays idle.

```yaml
alias: Washing machine done
triggers:
  - trigger: numeric_state
    entity_id: sensor.washing_machine_power
    below: 5
    for: "00:03:00"
actions:
  - action: esphome.megazillo_notify_timed
    data:
      type: 1
      content: "WASH DONE"
      timeout: 10
```

With `notify_timed`, the text stays 10 seconds instead of 4.

## The morning weather

The `weather` mode from 7:00 to 9:00, then the clock. Both triggers carry an `id`, which the action reads to choose
the mode.

```yaml
alias: Morning weather
triggers:
  - trigger: time
    at: "07:00:00"
    id: weather
  - trigger: time
    at: "09:00:00"
    id: clock
actions:
  - action: esphome.megazillo_mode
    data:
      name: "{{ trigger.id }}"
```

![Megazillo's weather view](/media/megazillo/views/weather.webp)

## An effect in the evening

At sunset, the `sunset` effect and a softer brightness.

```yaml
alias: Sunset on Megazillo
triggers:
  - trigger: sun
    event: sunset
actions:
  - action: esphome.megazillo_start_effect
    data:
      name: sunset
  - action: number.set_value
    target:
      entity_id: number.megazillo_brightness
    data:
      value: 30
```

![The sunset effect on Megazillo](/media/megazillo/effects/sunset.webp)

## The screen off at night

The screen turns off at 23:30 and back on at 7:00. The display keeps running: in the morning, it shows the current
time.

```yaml
alias: Megazillo at night
triggers:
  - trigger: time
    at: "23:30:00"
    id: night
  - trigger: time
    at: "07:00:00"
    id: morning
actions:
  - if:
      - condition: trigger
        id: night
    then:
      - action: switch.turn_off
        target:
          entity_id: switch.megazillo_display
    else:
      - action: switch.turn_on
        target:
          entity_id: switch.megazillo_display
```

## A value from the house

A notification's text can come from a template: here the outdoor temperature, every hour.

```yaml
alias: Outdoor temperature
triggers:
  - trigger: time_pattern
    minutes: 0
conditions:
  - condition: template
    value_template: "{{ has_value('sensor.outdoor_temperature') }}"
actions:
  - action: esphome.megazillo_notify
    data:
      type: 4
      content: "{{ states('sensor.outdoor_temperature') | float | round | int }}°C"
```

The condition avoids showing a missing value, when the sensor is unavailable. The `text` type shows the value
alone, without a banner; a short text, like "21°C", stays 4 seconds on the screen.

## Going further

- [Services](./services), with their arguments and the cases where they are refused;
- [Entities](./entities), for triggers and conditions on the mode or the effect;
- [Notifications](./notifications), for their duration and their queue.
