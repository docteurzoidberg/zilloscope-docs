# Flashing the display

A display's firmware is built with ESPHome, from its project's YAML. The first flash is done by USB; the next ones go
over the network (see [Updating](./update)).

::: info On a device since November 2026
The Zillominee runs this firmware: it got it over the network, from its former ESPHome firmware (see
[Updating](./update#from-another-esphome-firmware)). The first flash by USB, described below, has not been tried yet:
Megazillo is being built. This part follows ESPHome's way of doing things and the projects' YAML; it will be revised
after Megazillo's first flash.
:::

## With ESPHome on a PC

Today, the YAML files read the base from the [Zilloscope repository](https://github.com/docteurzoidberg/zilloscope-sdk) itself: the firmware is built from a copy of this
repository.

1. Install ESPHome 2026.11 or later, for instance in a Python environment:

   ```bash
   python3 -m venv ~/esphome && ~/esphome/bin/pip install esphome
   ```

2. Get the Zilloscope repository, then go to its root: the commands of this page are run from there.

   ```bash
   git clone https://github.com/docteurzoidberg/zilloscope-sdk.git
   cd zilloscope-sdk
   ```

   Each display's YAML is in `projects/<project>/esphome/devices/`:

   | Display | YAML to build |
   |---|---|
   | Megazillo | `projects/megazillo/esphome/devices/megazillo-waveshare.yaml` |
   | Zillominee | `projects/zillominee/esphome/devices/zillominee-esp32.yaml` |

3. Write its secrets in a `secrets.yaml` file, next to this YAML (it is never committed):

   ```yaml
   wifi_ssid: "MyNetwork"
   wifi_password: "the Wi-Fi password"
   megazillo_api_key: "…"   # zillominee_api_key for the Zillominee
   ```

   The API key is drawn at random, once and for all:

   ```bash
   openssl rand -base64 32
   ```

   Keep it: Home Assistant asks for it when it adds the display, and it also encrypts the updates.

### The first flash

Plug the display's board into the PC by USB, then:

```bash
~/esphome/bin/esphome run projects/megazillo/esphome/devices/megazillo-waveshare.yaml
```

ESPHome compiles the firmware (several minutes the first time), then asks where to send it: choose the board's USB
port. On Windows with WSL, the USB port must first be shared with WSL; flashing from a web page is then simpler:

1. only compile: `esphome compile …`;
2. open [ESPHome Web](https://web.esphome.io) in Chrome or Edge, connect the board, then **Install** with the
   `firmware.factory.bin` file the compilation produced.

## With ESPHome Device Builder, later

Home Assistant's **ESPHome Device Builder** app builds and flashes devices without a PC. It cannot be used for a
Zilloscope display yet: the repository is public, but its YAML files read the base from their copy of the
repository (`external_components` of `type: local`). They will have to read it from GitHub (`type: git`); this part
will be written then.

## The first start

Once flashed, the display restarts and shows its start screen, then its waiting screen: it looks for the Wi-Fi, then
for Home Assistant, which will give it the time.

![Megazillo's waiting screen](/media/megazillo/screens/waiting.webp)

It stays on this screen until Home Assistant has added it: that is the next step,
[Adding the device](../home-assistant/device).
