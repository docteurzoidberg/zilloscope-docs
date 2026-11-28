---
layout: page
markdownStyles: false
title: Which guide?
guides:
  title: Which guide?
  text: The documentation comes in two guides, depending on what you want to do with your display.
  cards:
    - guide: user
      title: User guide
      who: For anyone who has a display, or is about to build one, and wants to use it with Home Assistant.
      points:
        - What you need, flashing the display and updating it
        - Adding it to Home Assistant, its card, its services and its notifications
        - Choosing its modes, effects and settings, without writing code
        - Sending it images over E1.31 or DLNA
      note: No programming needed.
      action: { text: Open the user guide, link: /user/start/what-is-zilloscope }
    - guide: dev
      title: Developer guide
      who: For anyone who wants to program a display, or design a new one.
      points:
        - The repository, the simulator and its tools
        - Writing your own modes, effects and screens in C++
        - Building a display of any size, with WS2812 or HUB75
        - The base's architecture, the reference, contributing
      note: C++, ESPHome YAML and a little command line.
      action: { text: Open the developer guide, link: /dev/start/overview }
---

<ZsGuides />
