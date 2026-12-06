# Everyday use

What a display does once plugged in and added to Home Assistant: its start, its modes and effects, the brightness,
the notifications and the pixel stream. The entity names on this page are Megazillo's; each display chooses its own.

## At power-on

When powered on, the display plays its start screen. It then waits for the Wi-Fi, Home Assistant and the time, and
shows a waiting screen as long as one of them is missing. Then it switches to its default mode, the clock on
Megazillo.

![Megazillo's start: the title, then the waiting radar](/media/megazillo/scenarios/boot.webp)

After a restart, the display always comes back to its default mode. It keeps its brightness and the state of its
screen, on or off.

## Modes

The display shows one mode at a time.

| Mode | What it shows |
|---|---|
| `clock` | the time and the date, given by Home Assistant |
| `weather` | the weather of a Home Assistant entity (`weather.home` on Megazillo) |
| `effects` | an animated effect, chosen among the display's |

The current mode is in the **Current Display Mode** entity. To change it, Home Assistant calls a service of the
display: `mode` with the mode's name, or `mode_next` and `mode_prev` to go to the next or the previous one.

![Megazillo's weather view](/media/megazillo/views/weather.webp)

## Effects

The `effects` mode plays one effect at a time. Megazillo has twenty-six: `fire`, `bubbles`, `aquarium`, `aquarium_full`, `snow`, `crystals`, `matrix`, `matrix_origin`, `trees`,
`aliens`, `aurora`, `warp`, `sunset`, `plasma`, two variants of the fire, `fire_fine` and `fire_coarse`, three of the
warp, `hyperspace`, `warp_tunnel` and `warp_rainbow`, four of the sunset, `sunset_cycle`, `sunset_city`, `sunset_sea`
and `sunset_all`, two styles of the plasma, `plasma_lava` and `plasma_neon`, and `marbles`, glass marbles that roll
with the display's tilt and jump when the frame is knocked (it needs the board's IMU, the motion capability).

![The aliens effect on Megazillo](/media/megazillo/effects/aliens.webp)

| Service | What it does |
|---|---|
| `start_effect` | starts the named effect, and switches to the `effects` mode if needed |
| `next_effect`, `previous_effect` | goes to the next or previous effect, in the `effects` mode only |
| `stop_effect` | stops the current effect: the screen stays black until the next effect |

The current effect is in the **Current Display Effect** entity. An effect starts over when it is started again, or
when the display comes back to the `effects` mode: it always shows the same animation from its start.

## Brightness and screen

| Entity | Role |
|---|---|
| **Brightness** | the brightness, from 0 to 100 % |
| **Display** | a switch that turns the screen on or off |

100 % is the maximum brightness set for the display, not necessarily the LEDs' full power: Megazillo stops at 60 %
of its panels to limit its power draw. With the screen off, the display keeps running; turned back on, it shows the
current time, and the effect where it is.

## Notifications

A notification interrupts the mode: its text is shown, then the mode comes back. A text that fits on the screen
stays 4 seconds; a longer text scrolls once. When several notifications arrive together, they wait their turn.

![A doorbell notification on Megazillo](/media/megazillo/notifications/doorbell-en.webp)

| Type | Number | On Megazillo |
|---|---|---|
| `info` | 0 | an INFO band |
| `warning` | 1 | a WARNING band |
| `alert` | 2 | an ALERT band, with stripes |
| `text` | 4 | the text alone, without a band |

Two ways to send one:

- **from an automation**, with the `notify` service (a type and a text), or `notify_timed`, which adds a display time
  in seconds;
- **by hand**, from the display's entities: write the text in **Notification Text**, choose the type in
  **Notification Type**, then press **Send Notification**.

Under a notification, an effect keeps running: at the end of the text, it goes on where it is.

## The pixel stream

A program can send images to the display over E1.31 (sACN), a lighting protocol: LED animation software, a video
player, the Zilloscope Cast add-on. As soon as a stream arrives, the display switches by itself to the `stream`
mode and shows these images. When the stream stops, the mode before it comes back.

![A pixel stream received by Megazillo](/media/megazillo/scenarios/stream.webp)

| Service | What it does |
|---|---|
| `start_stream` | holds the `stream` mode, with a waiting screen as long as no stream arrives, and after the stream ends |
| `stop_stream` | leaves the `stream` mode, and ignores the current stream until it stops |

Choosing another mode during a stream does the same as `stop_stream`. The
[Streaming images](/user/streaming/e131) section says more.

## Updates

During a firmware update over the network (OTA), the display shows its progress, then restarts. If the update
fails, it goes back to the mode it was showing.

![The progress of an update on Megazillo](/media/megazillo/screens/ota.webp)

## Going further

- [The entities](/user/home-assistant/entities) and [the services](/user/home-assistant/services) of the display,
  in detail;
- [Notifications](/user/home-assistant/notifications) and
  [examples of automations](/user/home-assistant/automations);
- [The card](/user/home-assistant/card), to see the display in a dashboard.
