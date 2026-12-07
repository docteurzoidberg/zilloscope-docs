# Names and settings

The rest of what can be set without code: the names seen by Home Assistant, the brightness, the start, E1.31, the
capabilities. The settings are in the `zilloscope:` section of the project's shared YAML, except the device's name, in
its hardware YAML.

## The device's name

```yaml
esphome:
  name: megazillo
  friendly_name: Megazillo
```

`name` is the ESPHome name: it gives the display's address (`megazillo.local`), the prefix of its services
(`esphome.megazillo_mode`) and that of its entities. `friendly_name` is the name shown in Home Assistant.

## Entities

Each entity is optional: without its line, it does not exist. Its `name` gives its name in Home Assistant.

| Key | Entity |
|---|---|
| `mode_sensor`, `effect_sensor` | the mode and the effect shown |
| `display_state_sensor` | the display state, which the [card](../home-assistant/card) reads: to keep |
| `display_notification_sensor` | the text of the notification shown |
| `brightness_number` | the brightness, from 0 to 100 % |
| `display_switch` | the screen on or off |
| `notification_text`, `notification_type`, `notification_button` | a notification sent by hand; the three together, or none |
| `mode_next_button`, `mode_prev_button`, `next_effect_button`, `previous_effect_button` | buttons to go to the next or previous mode or effect |

```yaml
zilloscope:
  mode_sensor:
    name: Current Display Mode
  brightness_number:
    name: Brightness
```

A changed name changes the entity's identifier in Home Assistant: think of the dashboards and the automations that
use it.

## Brightness

| Key | Role |
|---|---|
| `max_brightness` | the LEDs' real brightness when Home Assistant asks for 100 %; 60 % on Megazillo |
| `full_white_watts` | the estimated power of an all-white frame at full brightness, to estimate the power drawn |
| `power_gamma` | for that estimate, the gamma the LED driver applies (1: none, the default; 1.8 on the Zillominee) |
| `max_watts` | for that estimate, the most the LED driver lets the display draw, in watts, when it caps the current (0: no cap, the default) |

`max_brightness` protects the power supply and the eyes: 100 % in Home Assistant never goes beyond this ceiling.

## The start

| Key | Role |
|---|---|
| `splash` | the start screen at power-on; `false` to do without it (yes by default) |
| `waiting_min_ms` | without a start screen, the shortest time of the waiting screen, in milliseconds (3000 by default) |

## E1.31

| Key | Role |
|---|---|
| `e131_universe` | the first universe of pixel streams (1 by default): see [Sending pixels](../streaming/e131) |

## Capabilities

Optional hardware functions a display has, enabled at build time in the `zilloscope:` section of the shared YAML:

```yaml
zilloscope:
  capabilities:
    sd: {}
    motion: {}
```

| Key | Function |
|---|---|
| `clock` | a battery-backed real-time clock |
| `light` | an illuminance sensor |
| `motion` | a motion sensor (accelerometer, gyroscope) |
| `presence` | a presence sensor |
| `sd` | a microSD card |
| `speaker` | a speaker |
| `mic` | a microphone's sound level |

An effect that needs a capability, or one of its options that needs one, is refused by `esphome config` on a display
without it.

An enabled capability also needs, in the hardware YAML, its **binding**: the component that tells the display what
the hardware senses, through a generic ESPHome component (any light sensor, any IMU…). Without it the capability
stays absent, and the effects that require it show their "NO …" screen. A binding without its capability enabled is
refused by `esphome config`.

| Capability | Binding | Takes |
|---|---|---|
| `clock` | `zilloscope_clock` | `time_id`: an ESPHome time source of a chip (PCF85063, PCF8563, DS1307…), which keeps the time without the network |
| `light` | `zilloscope_light` | `sensor_id`: an ESPHome sensor in lux (BH1750, VEML7700, a sensor of another device…) |
| `motion` | `zilloscope_motion` | `motion_id`: ESPHome's motion component (QMI8658, BMI270, LSM6DS…, its axes mapped to the display's by its own `axis_map`); `tap_threshold`: the jolt that makes a tap (default 0.5 g) |
| `presence` | `zilloscope_presence` | `binary_sensor_id`: an ESPHome binary sensor, on while someone is there (a radar's presence: LD2410, LD2450…; a PIR; a sensor of another device) |
| `sd` | `zilloscope_sd` | the pins of a microSD slot in SDMMC mode, 1 line: `clk_pin`, `cmd_pin`, `d0_pin`, `d3_pin` (held high); needs `zilloscope_web` |
| `speaker` | `zilloscope_speaker` | `media_player_id`: an ESPHome speaker media player (`media_player: platform: speaker`); `sounds`: for each notification type, a `file` (an id of the player's `files:`) or a `url` |
| `mic` | `zilloscope_mic` | `sensor_id`: an ESPHome sensor in dBFS, usually the `rms` of a `sound_level` sensor over a microphone |

```yaml
zilloscope_light:
  sensor_id: room_lux
  present:  # optional: a diagnostic entity, on while the capability is present
    name: Light sensor present
```

### clock

Present once its time source has given a valid time: not with a halted oscillator (no battery, or a dead one), which
ESPHome refuses to read. The display then starts at the right time without the Wi-Fi or Home Assistant; when Home
Assistant's time comes, the scenes go on where they were. The time source is read at start (`esphome: on_boot:` with
its `read_time` action), and Home Assistant's time is written into it at each sync (`on_time_sync:` with its
`write_time` action), as Megazillo's hardware YAML does.

The **setup assistant**, in the **Setup** tab of the display’s page, checks the chip, keeping nothing: running, or
stopped (its battery?), its time, its offset from the system’s time at the last reading (to the second: the chip counts
whole seconds), and the system’s time, with where it comes from (the network, or the chip). **Read it again** reads the
chip again; if its offset is over a second, the system’s time becomes the chip’s, then the display asks Home Assistant
for its own again. **Write the time now** writes the network’s time into the chip, which also starts a halted
oscillator again; refused while the system’s time is not the network’s (the chip’s own time is never written back into
it). Writing is there for the `pcf85063`, `pcf8563`, `ds1307`, `bm8563` and `rx8130` chips.

### light

Present while its sensor has a value; a sensor that stops sending can be made absent after a while with its own
`timeout:` filter. With a **curve**, the illuminance sets the brightness, and Home Assistant's Brightness number
becomes its ceiling: the display takes the lower of the two. Without its sensor, the number alone again.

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
hysteresis keeps a noisy sensor from making the display waver; place the sensor where the display does not light it,
or its light would dim the display, then let it brighten again. A HUB75 panel loses its shades at low brightness: a
floor keeps them.

Rather than writing the curve, you can **learn** it with the setup assistant, in the **Setup** tab of the display’s
page. At the light of the moment, set the brightness that suits you with the slider: the display takes it at once.
Then **Keep this point**: the point is added to the curve, or takes the place of the one at a close light (less than
twice or half of it). The last choice wins: a point that contradicts it (darker but brighter, lighter but dimmer)
goes. Two points at least (a dark room, a light one), then **Apply**; another time, at another hour, the assistant
starts again from the curve in use to add more. Set Home Assistant’s “Brightness” number to 100 % during the session:
it stays the ceiling.

The learned points take the place of the YAML’s; the smoothing, the hysteresis and the floor stay the YAML’s (10 s,
5 % and 0 % without a curve). The display keeps them (its NVS); to keep them after an erase of the flash as well, copy
the line the page gives into the binding:

```yaml
zilloscope_light:
  sensor_id: room_lux
  calibration: { points: "3:8,120:35,800:80" }
  setup_state:  # optional: where the setting comes from (set 2026-12-07, from YAML, not set)
    name: Light setup
```

### motion

Present while its IMU gives readings. The effects that tilt take its acceleration; a knock on the frame is a **tap**,
seen by the device as a jolt off the mean gravity, above `tap_threshold`. What a tap does is shared:

```yaml
zilloscope:
  capabilities:
    motion:
      on_tap: next_effect   # in the effects mode (optional: without it, a tap does nothing)
```

An effect that uses the motion capability (Megazillo's `marbles`) takes the taps itself: while it runs, `on_tap`
waits for another effect.

The display's axes are a phone's: x to the right of the picture, y up it, z out of it towards the viewer; the reading
is the accelerometer's, (0, 1, 0) for a display standing upright, (0, 0, 1) for one lying face up. Bring the IMU's
axes to these with the motion component's `axis_map`, from where the board sits behind the panels.

The motion component's `update_interval` sets how often the IMU is read; a tap is seen when a reading falls in it,
so keep it at a display step (33 ms) or close. The jolt that makes a tap depends on the frame: raise `tap_threshold` if
the display changes effect on its own (a door closing, steps), lower it if a knock is not seen.

Simpler: the **setup assistant**, in the **Setup** tab of the display’s page. It sets both at once, in three steps the
display shows too:

1. the display upright and still for 2 s: the furniture’s small slope becomes the zero;
2. the display tilted a little to the right, still: the direction of its x axis (a tilt under 5° does not count);
3. three taps on the frame: the threshold, halfway between the noise at rest and the weakest of the taps.

It draws from them a rotation, which corrects a board mounted askew or upside down, on top of the `axis_map`, and the
tap threshold, which takes the place of `tap_threshold`. The display keeps them (its NVS); to keep them after an erase
of the flash as well, copy the line the page gives into the binding:

```yaml
zilloscope_motion:
  motion_id: imu
  calibration: { rotation: "0.99985,-0.01745,0.00000,0.01745,0.99985,0.00000,0.00000,0.00000,1.00000", tap_threshold: 0.31 }
  setup_state:  # optional: where the setting comes from (set 2026-12-07, from YAML, not set)
    name: Motion setup
```

### presence

Present once its binary sensor has a state. With a **rule**, the display goes dark after a while without anyone, and
lights up again as soon as someone comes back:

```yaml
zilloscope:
  capabilities:
    presence:
      when_absent:
        after: 10min         # without anyone that long (1 s at least)
        action: screen_off   # the only action yet
```

This darkness is the rule's, apart from the **Display** switch of Home Assistant, which stays on: someone coming back
never switches on a display switched off by hand, and switching it on during the darkness lights it, the absence then
counted from there. Without its sensor, no rule: the display lit. The cards and the simulator's page show it dark, as
the display.

The **setup assistant**, in the **Setup** tab of the display’s page, shows the sensor’s state live, to check it: walk
out of the room, then come back, and it says when it saw both. Nothing goes dark during the session. Its slider sets
the delay before the display goes dark, in minutes (0: never); this delay takes the place of the YAML’s
`when_absent: after`, which stays the default. The display keeps it (its NVS); to keep it after an erase of the flash
as well, copy the line the page gives into the binding (in seconds, or a time such as `5min`):

```yaml
zilloscope_presence:
  binary_sensor_id: room_presence
  calibration: { after: 300 }
  setup_state:  # optional: where the setting comes from (set 2026-12-07, from YAML, not set)
    name: Presence setup
```

### sd

Present while a card is in: the display looks for it every 2 s, and never formats it (a card formatted on a computer
in FAT32; exFAT, common on cards of 64 GB and more, is not read). ESPHome has no component for memory cards:
`zilloscope_sd` drives the card itself, in a task of its own, so that writing an image never slows the display down.
Its images are those of the [web page](web-page#images-kept-on-the-display), next to the flash's.

The **setup assistant**, in the **Setup** tab of the display’s page, checks the card, keeping nothing: none, mounted,
or in but unreadable (not FAT32), its file system, its size and free room. **Write and read a witness file** writes a
witness file of 256 kB, reads it back, compares it and removes it, and gives the speeds. **Eject** unmounts the card
cleanly, before taking it out: it leaves the list of volumes, and the display does not mount it again until it has
been taken out and put back. It never formats it.

### speaker

Present once its media player is in the firmware. That player is also Home Assistant's: music, announcements and
text-to-speech, through ESPHome alone. With the capability, a notification plays its sound as it shows, as an
announcement (music playing ducks under it):

```yaml
zilloscope:
  capabilities:
    speaker:
      notifications: [warning, alert]               # the types that sound (default: all four)
      quiet_hours: { from: "22:00", to: "08:00" }  # none then (optional; may cross midnight)
```

What each type plays is the device's own, in its hardware YAML: a file built into the firmware, or a URL the player
downloads (Home Assistant's `/local/` folder, say). A type without a sound stays silent. The volume is the media
player's, from Home Assistant.

```yaml
zilloscope_speaker:
  media_player_id: speaker_player
  sounds:
    alert: { file: sound_alert }   # an id of the media player's files:
    info: { url: http://homeassistant.local:8123/local/zilloscope/info.flac }
```

Megazillo's hardware YAML has the whole chain (codec, speaker, media player, three short chimes, the amplifier off
while nothing plays). Two things it learned on the board, worth keeping with another one:

- an amplifier switched on as the player starts takes a moment to wake: a file built into the firmware starts at
  once, so it should begin with about 0.4 s of silence (a URL has its download first);
- with an ES8311 codec, the player's volume goes straight to its register, where 75 % is 0 dB and more a digital gain
  that clips: `volume_min: 0.55` and `volume_max: 0.75` keep Home Assistant's 0-100 % between -26 and 0 dB. A sound on the memory card cannot be played yet: ESPHome's player reads only built-in files
and URLs.

The **setup assistant**, in the **Setup** tab of the display’s page, tries the sound of each notification type that
sounds (a button each, even in the quiet hours), and sets the **chimes’ volume** with a slider, the trials following
it. This volume is theirs only: the player’s volume stays Home Assistant’s. The player takes this announcement volume
when nothing else plays; over music, a chime keeps the music’s volume, which it lowers while it sounds. Without a
setting, the chimes sound at the player’s announcement volume (its `announcement_volume`, else its volume). The display
keeps the volume (its NVS); to keep it after an erase of the flash as well, copy the line the page gives into the
binding:

```yaml
zilloscope_speaker:
  media_player_id: speaker_player
  calibration: { volume: 40 }
  setup_state:  # optional: where the setting comes from (set 2026-12-07, from YAML, not set)
    name: Speaker setup
```

### mic

Present while its sensor has a value: the room's sound level, in dBFS (0 is the loudest the microphone takes, quieter
is negative: about -70 in a quiet room). It is for the effects that react to sound: no rule of the shared YAML uses
it, and the mirrors (the card, the simulator's page) do not get it, so such an effect shows its own picture there.

The binding takes any sensor in dBFS. ESPHome's `sound_level` sensor measures a microphone over a window of 50 ms or
more; 100 ms gives the effects ten values a second. Keep that sensor `internal` and give Home Assistant a slower
copy:

```yaml
sensor:
  - platform: sound_level
    passive: false               # keeps the microphone running
    measurement_duration: 100ms
    microphone: board_microphone
    rms:
      id: room_sound
      internal: true
  - platform: copy
    source_id: room_sound
    name: Sound Level
    filters:
      - throttle_average: 5s

zilloscope_mic:
  sensor_id: room_sound
```

On a board with a speaker too (Megazillo's: an ES7210 for the microphones, an ES8311 for the speaker, on one I2S bus),
`full_duplex: true` on the `i2s_audio` bus lets the microphone listen while the speaker plays; both then use the same
sample rate and sample size.

The effects also get the level **brought between 0 and 1**, between the room’s quiet (0) and a loud noise (1):
-60 and -20 dBFS by default. The **setup assistant**, in the **Setup** tab of the display’s page, measures the real
ones, in two steps the display shows too:

1. quiet for 5 s: the floor, the level’s mean;
2. a loud noise (clapping, speaking loud): the ceiling, the loudest level, at least 10 dB above the floor.

The display keeps them (its NVS); to keep them after an erase of the flash as well, copy the line the page gives into
the binding:

```yaml
zilloscope_mic:
  sensor_id: room_sound
  calibration: { floor: -58.5, ceiling: -18.0 }
  setup_state:  # optional: where the setting comes from (set 2026-12-07, from YAML, not set)
    name: Mic setup
```

### In the simulator

The **Capabilities** card of its page has a box for each capability the YAML enables (present or not), a lux
slider for the light capability and a "someone there" box for the presence capability, and two angles
(**roll**, the display turned clockwise; **lean**, leaning back from upright) and a **tap** button for the motion
capability, and a sound level slider (dBFS) for the mic
capability. With the speaker capability
present, a notification that sounds plays a short tone in the page (once the page has been clicked: the browser's
rule) and writes `sound:` in the simulator's log. They start absent.

## After a change

1. [Update](../firmware/update) the display.
2. Copy the card's new module to Home Assistant: a change of the screens, the modes, the effects or their settings
   changes the configuration's fingerprint, and the card would otherwise say "built from another configuration".

New screens, new effects and new views belong to the developer guide: see
[Custom modes, effects and screens](/dev/custom/choose).
