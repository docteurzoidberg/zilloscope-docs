# Updating

Once flashed, the display is updated over the network (OTA), without a cable: after a new version of the Zilloscope
repository, or after [customizing its YAML](../customize/modes).

::: info Tried on a device
The Zillominee is updated this way since November 2026, with encrypted updates.
:::

## Updating the firmware

From the copy of the repository, updated first:

```bash
git pull
~/esphome/bin/esphome run projects/megazillo/esphome/devices/megazillo-waveshare.yaml --device megazillo.local
```

ESPHome compiles the firmware, then sends it to the display over the network. The update is encrypted with the API
key, the one in `secrets.yaml`.

Meanwhile, the screen shows `UPDATING` and the progress, then `UPDATED` before restarting. The display then takes
its default mode back.

![Megazillo's update screen](/media/megazillo/screens/ota.webp)

## From another ESPHome firmware

A display that already runs an ESPHome firmware (its former firmware, for instance) gets this one over the network
as well, without a USB cable. But a firmware older than ESPHome 2026.9, or without an API key, does not offer
encrypted updates, and ESPHome refuses to send the image in the clear:

```text
ERROR An OTA encryption key is configured but the device did not offer encryption
```

For this one install, allow it in the display's YAML:

```yaml
ota:
  - platform: esphome
    encryption:
      allow_plaintext_upload: true
```

Run the update, then put `encryption: {}` back: the new firmware offers encryption, and the next updates are
encrypted.

Then add the display to Home Assistant as a new device, with its API key (see
[Adding the device](../home-assistant/device)). If Home Assistant had known it before under the same address, it may
bring back its former area and name the entities after it (`sensor.living_room_zillominee_mode`): rename them to the
expected names (`sensor.zillominee_mode`), which the card and the dashboards use.

## After the update: the card

During the update, the display shows its progress itself, but publishes nothing until it reboots: the card shows
"update" in place of the display, then draws it again.

Home Assistant's card draws the display with its project's module (`megazillo.js`). This module must come from the
same code and the same configuration as the firmware: after an update, copy the module built with this
firmware, and the `assets/` folder that comes with it, into
`/config/www/zilloscope/`, as when [installing the card](../home-assistant/card#installing-the-card).

Otherwise, the card says so:

```text
megazillo: the card's module (…) was built from another configuration or code than the device (…): copy the new module to Home Assistant
```

If `zilloscope-card.js` itself has changed, also raise the version number of its resource (`?v=2`, then `?v=3`…),
so that browsers load it again.

## An interrupted update

An update cut on the way (network, compilation stopped) shows `FAILED`: the display keeps its firmware from before
and comes back to its mode after a few seconds. Simply start the update again.
