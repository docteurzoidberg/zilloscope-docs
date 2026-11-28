# Adding the device

A display joins Home Assistant like any ESPHome device. This page assumes a display already flashed, with its Wi-Fi
and its API key. To build and flash it, see the [developer guide](/dev/start/overview).

## Discovery

<svg class="zs-diagram" viewBox="0 0 640 300" role="img" aria-label="Home Assistant's Devices & services page: under Discovered, a Megazillo card, ESPHome, with the Ignore and Add buttons.">
  <defs>
    <marker id="zs-arrow-dev-en" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="zs-diagram-head" d="M0 0 L10 5 L0 10 z" />
    </marker>
  </defs>
  <rect class="zs-diagram-page" x="10" y="10" width="620" height="280" rx="10" />
  <text class="zs-diagram-text" x="30" y="42">Settings › Devices & services</text>
  <text class="zs-diagram-action" x="30" y="76">Integrations</text>
  <text class="zs-diagram-small" x="140" y="76">Devices</text>
  <text class="zs-diagram-small" x="240" y="76">Entities</text>
  <text class="zs-diagram-small" x="330" y="76">Helpers</text>
  <path class="zs-diagram-line" d="M30 84 H126" />
  <path class="zs-diagram-box" d="M10 85 H630" />
  <text class="zs-diagram-small" x="30" y="114">Discovered</text>
  <rect class="zs-diagram-box zs-diagram-lit" x="30" y="126" width="220" height="146" rx="8" />
  <rect class="zs-diagram-box" x="138" y="138" width="44" height="28" rx="3" />
  <rect class="zs-diagram-head" x="146" y="145" width="4" height="4" />
  <rect class="zs-diagram-head" x="160" y="145" width="4" height="4" />
  <rect class="zs-diagram-head" x="174" y="145" width="4" height="4" />
  <rect class="zs-diagram-head" x="153" y="152" width="4" height="4" />
  <rect class="zs-diagram-head" x="167" y="152" width="4" height="4" />
  <rect class="zs-diagram-head" x="146" y="159" width="4" height="4" />
  <rect class="zs-diagram-head" x="160" y="159" width="4" height="4" />
  <rect class="zs-diagram-head" x="174" y="159" width="4" height="4" />
  <text class="zs-diagram-text" x="160" y="190" text-anchor="middle">Megazillo</text>
  <text class="zs-diagram-small" x="160" y="208" text-anchor="middle">ESPHome</text>
  <path class="zs-diagram-box" d="M30 228 H250" />
  <text class="zs-diagram-small" x="46" y="254">IGNORE</text>
  <text class="zs-diagram-action" x="234" y="254" text-anchor="end">ADD</text>
  <path class="zs-diagram-line" d="M380 250 H262" marker-end="url(#zs-arrow-dev-en)" />
  <text class="zs-diagram-text" x="392" y="244">Add, then give the API’s</text>
  <text class="zs-diagram-text" x="392" y="264">encryption key</text>
</svg>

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
