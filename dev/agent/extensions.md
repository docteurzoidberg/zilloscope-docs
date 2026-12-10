# A capability or an extension

Everything a component brings besides types (entities and services for Home Assistant, settings, rules applied at
each step, a tab of the display’s page) goes through an **extension**. A **capability** is an extension bound to
hardware: the clock, the light, the motion, the presence, the SD card, the speaker, the microphone.

## What to ask

```text
Add a BH1750 light sensor to the Zillominee.
A capability for a temperature sensor.
An extension that counts the day's notifications, with an entity in Home Assistant.
```

For new hardware, the agent offers a study first: the ESPHome component that reads it, what the capability gives the
effects, its entities, and whether it needs a setup assistant.

## The rule

**Never an entity, a service or a tab written by hand**, neither in a binding nor in the simulator. An extension is
declared **once, in Python**, in the component that brings it; the core then makes it on the device and in the
simulator, identically. The agent applies it by itself: it is a rule of `CLAUDE.md`.

| What you add | Where |
|---|---|
| An existing capability on a display | its **binding** in the hardware YAML: an ordinary ESPHome component (a sensor, a chip), bound to the capability |
| A new capability | a `zilloscope_<name>` component of the core: the declaration (`capability.declare`), the extension’s C++, the binding |
| An extension without hardware | a component (of the core or of a project) that declares it (`register_extension`) |
| A setup assistant | described as data in the extension (`setup.h`): the display’s page draws it without code of its own |

Effects, views and modes **use** a capability (`extensions=`); they never declare one.

## Trying it

In the simulator, without hardware:

- the **Capabilities** card of its page makes each capability present or absent, and sets its values (lux, tilt,
  presence, microphone level, SD card inserted);
- the **Extensions** card shows their entities as Home Assistant sees them, and sets their settings;
- the **Setup** tab of the display’s page runs the setup assistant.

Then Home Assistant: `api_check.py` compares its entities with the reference list, updated with the change.

## What to check

- The simulator and the device have the same entities and services.
- A guarantee of `SPECS.md` that is touched (a message, a shared state) has its check updated in the same commit.
- Without the hardware, the display goes on: the capability is absent, and the effect that requires it shows the
  **NO** screen.

To do it by hand: [An extension](/dev/custom/component-extension),
[Extensions and capabilities](/dev/architecture/extensions),
[Setup assistants](/dev/architecture/setup-assistants). The capabilities as the user sees them:
[Optional hardware](/user/capabilities/overview).
