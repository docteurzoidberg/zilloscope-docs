# Adding the device

A display joins Home Assistant like any ESPHome device. This page assumes a display already flashed, with its Wi-Fi
and its API key. To build and flash it, see the [developer guide](/dev/start/overview).

## Discovery

1. Plug in the display. It plays its start screen, then shows its waiting screen as long as Home Assistant has not
   joined it.
2. In Home Assistant, open **Settings → Devices & services**. The display shows up there as a discovered ESPHome
   device, under its name (Megazillo, for instance).
3. Click **Add**, then give the API's **encryption key**. It is the key written in the display's firmware
   (`api: encryption: key:`); the person who flashed it gives it to you.

![Megazillo's waiting screen: it waits for Home Assistant and the time](/media/megazillo/screens/waiting.webp)

If the display does not show up, add it by hand: **Add integration → ESPHome**, with its address (`megazillo.local`,
or its IP address) and port `6053`.

Once added, the display gets the time from Home Assistant, leaves the waiting screen and switches to its default
mode.

## Entities

Home Assistant names the entities after the device's name and each entity's name. For Megazillo:

| Entity | Role |
|---|---|
| `sensor.megazillo_current_display_mode` | the current mode |
| `sensor.megazillo_current_display_effect` | the current effect |
| `number.megazillo_brightness` | the brightness, from 0 to 100 % |
| `switch.megazillo_display` | the screen, on or off |
| `text.megazillo_notification_text` | the text of the next notification sent by hand |
| `select.megazillo_notification_type` | its type: `info`, `warning`, `alert` or `text` |
| `button.megazillo_send_notification` | sends this notification |
| `sensor.megazillo_display_state` | the full display state, read by the card |
| `sensor.megazillo_display_notification` | the text of the notification shown, read by the card |

The entity names are chosen in each display's firmware: the Zillominee's are different. The page
[Entities](./entities) describes them in detail.

## Services

ESPHome prefixes the device's services with `esphome.` and its ESPHome name: on Megazillo, `esphome.megazillo_mode`,
`esphome.megazillo_notify`, and so on.

```yaml
action: esphome.megazillo_notify
data:
  type: 0
  content: "HELLO"
```

This prefix comes from the firmware, not from the name given to the device in Home Assistant: renaming the device
does not change the name of its services. The page [Services](./services) describes the 11 services.

## Values read in Home Assistant

Some modes read values from Home Assistant. The display subscribes to them by itself, through the API; there is
nothing to allow in Home Assistant.

| Mode | What it reads |
|---|---|
| `clock` | Home Assistant's time, in the time zone set in the firmware |
| `weather` | a `weather` entity: `weather.home` on Megazillo |

If the weather entity does not exist in your Home Assistant, the `weather` mode shows "--". The entity's name is set
in the firmware (`entity_id` of the `weather` mode): changing it means flashing the display again.

## Next

- [The card](./card), to see the display in a dashboard;
- [The dashboard](./dashboard), to drive it by hand.
