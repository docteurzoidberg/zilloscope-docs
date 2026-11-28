# The dashboard

A dashboard brings together the display's card and its controls: the screen and the brightness, a notification to
send, the modes and the effects. This page gives a complete one for Megazillo, to paste as is, then to adapt.

## Megazillo's dashboard

It fits in one sections view:

| Section | Content |
|---|---|
| at the top, full width | the display's card |
| Display | the screen switch, the brightness |
| Notification | the type, the text, the send button |
| Modes | the current mode, one button per mode |
| Effects | the current effect, one button per effect, a button to stop |

To install it:

1. **Settings → Dashboards → Add dashboard**, starting from scratch.
2. Open it, then **⋮ → Edit dashboard → ⋮ → Raw configuration editor**.
3. Replace all the content with this YAML, then save.

```yaml
title: Megazillo
views:
  - title: Megazillo
    path: megazillo
    type: sections
    max_columns: 3
    sections:
      - type: grid
        column_span: 3
        cards:
          - type: custom:zilloscope-card
            device: Megazillo
            frame: false
      - type: grid
        cards:
          - type: heading
            heading: Display
            icon: mdi:led-strip-variant
          - type: entities
            entities:
              - entity: switch.megazillo_display
                name: Screen
              - entity: number.megazillo_brightness
                name: Brightness
          - type: heading
            heading: Notification
            icon: mdi:message-text-outline
          - type: entities
            entities:
              - entity: select.megazillo_notification_type
                name: Type
              - entity: text.megazillo_notification_text
                name: Text
              - entity: button.megazillo_send_notification
                name: Send
      - type: grid
        cards:
          - type: heading
            heading: Modes
            icon: mdi:view-carousel
          - type: tile
            entity: sensor.megazillo_current_display_mode
            name: Mode
          - type: button
            name: Clock
            icon: mdi:clock-outline
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_mode
              data:
                name: clock
          - type: button
            name: Weather
            icon: mdi:weather-partly-cloudy
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_mode
              data:
                name: weather
          - type: button
            name: Effects
            icon: mdi:auto-fix
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_mode
              data:
                name: effects
      - type: grid
        cards:
          - type: heading
            heading: Effects
            icon: mdi:auto-fix
          - type: tile
            entity: sensor.megazillo_current_display_effect
            name: Effect
          - type: button
            name: fire
            icon: mdi:fire
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: fire
          - type: button
            name: aurora
            icon: mdi:weather-night
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: aurora
          - type: button
            name: plasma
            icon: mdi:blur
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: plasma
          - type: button
            name: Stop
            icon: mdi:stop-circle-outline
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_stop_effect
```

## Adapting it

| For… | Change… |
|---|---|
| another display | the card's `device:`, the prefix of the entities (`megazillo_`) and that of the services (`esphome.megazillo_`): see [Adding the device](./device) |
| other effects | one button per effect, with its name in `data: name:`; Megazillo's effects are listed in [Everyday use](../start/everyday-use#effects) |
| seeing the pixel streams | the card's `relay:` option: see [The card](./card#pixel-streams) |
| the look of the LEDs | the card's `led:` option |

The buttons call the display's services; the same call works in an automation. See [Services](./services).

::: tip The projects' dashboard
Each project of the repository has a script, `projects/<project>/home-assistant/dashboard.py`, that writes its
dashboard with all its effects. It is mostly used during development, with the simulator: see the
[developer guide](/dev/start/overview).
:::
