---
layout: home
markdownStyles: false
home:
  hero:
    badges:
      - { label: Built on, name: ESPHome, link: "https://esphome.io" }
      - { label: Made for, name: Home Assistant, link: "https://www.home-assistant.io" }
    title: HELLO, HOME.
    text: LED matrix displays for Home Assistant, built on ESPHome. Behind this text is a real recording of a display.
    next: See it with Home Assistant
    features:
      title: WHAT IT DOES
      groups:
        - title: On the display
          items:
            - { name: Display modes, text: "Clock, weather, effects, each with its own view.", visual: modes }
            - { name: Effects, text: "About ten animated effects, with options.", visual: effects }
            - { name: Notifications, text: "Info, warning, alert; timed and queued.", visual: doorbell }
            - { name: LED streaming, text: "E1.31 (sACN) input, with source priorities.", visual: stream }
            - { name: System screens, text: "Start, time sync, OTA progress, offline.", visual: system }
        - title: With Home Assistant
          items:
            - { name: Native integration, text: "An ESPHome device: entities and 11 services.", visual: entities }
            - { name: Dashboard card, text: "A live mirror of the display.", visual: card }
            - { name: Cast add-on, text: "Cast from a phone (DLNA), E1.31 relay.", visual: cast }
        - title: To build your own
          items:
            - { name: Simulator, text: "The same pixels as the device, in Home Assistant too.", visual: simulator }
            - { name: Custom code, text: "Modes, effects and screens as C++ components.", visual: code }
            - { name: YAML lambdas, text: "Quick effects written in the YAML.", soon: coming soon, visual: lambda }
            - { name: "Any size, any panel", text: "WS2812 or HUB75; OTA, brightness and power.", visual: sizes }
    actions:
      - { text: Use a display, link: /user/start/what-is-zilloscope, kind: primary }
      - { text: Build your own, link: /dev/start/overview }
  story:
    title: Your automations, on the wall.
    text: A Zilloscope display is an ESPHome device. Home Assistant finds it, reads its sensors and calls its services. The doorbell rings, the display says so.
    actions:
      - { text: Home Assistant integration, link: /user/home-assistant/overview, kind: primary }
      - { text: The services, link: /user/home-assistant/services }
    automation:
      name: Doorbell on the display
      state: On
      when_label: WHEN
      when: the doorbell is pressed
      then_label: THEN
      content: "DING DONG! SOMEONE IS AT THE DOOR"
    steps:
      - { title: Simulator on your PC, text: "The same pixels as the device, in your browser." }
      - { title: Add it to Home Assistant, text: "Discovered like any ESPHome device, with its card." }
      - { title: Flash the real one, text: "Same YAML, your LEDs, over USB then OTA." }
    next: Build your own
  build:
    title: BUILD YOUR OWN.
    text: Everything is in the repository, and everything is documented. Start with the simulator, then make the display yours.
    points:
      - { title: Your display, text: "WS2812 or HUB75 panels, any size: a new project takes a few commands.", visual: terminal }
      - { title: Your effects and screens, text: "In C++ as a component, drawn the same on the device, the simulator and the card.", visual: editor }
      - { title: Your Home Assistant, text: "Entities, services, a card and an add-on for E1.31 and DLNA.", visual: card }
      - { title: Use your favorite LLM, link: /dev/agent/working, text: "One command, /setup, writes skills fitted to your machine for your coding agent: a new display, the simulator, the card, the add-on. Coming soon: drive the display itself over MCP.", visual: agent }
    action: { text: Read the docs, link: /guides }
---

<ZsHome />
