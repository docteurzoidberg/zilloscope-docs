# Updating

Once flashed, the display is updated over the network (OTA), without a cable: after a new version of the Zilloscope
repository, or after [customizing its YAML](../customize/modes).

::: warning Not tried on a device yet
Like the first flash, the update has not been done on a real display yet: see [Flashing the display](./flash).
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

## After the update: the card

Home Assistant's card draws the display with its project's module (`megazillo.js`). This module must come from the
same code and the same configuration as the firmware: after an update, copy the module built with this firmware into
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
