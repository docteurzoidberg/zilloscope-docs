# Next steps

A simulator runs, Home Assistant sees it. What comes next depends on what you want to do.

| You want to | With the agent | To understand it or do it by hand |
|---|---|---|
| Know how to work with the agent | [Working with the agent](/dev/agent/working), [The repository’s skills](/dev/agent/skills) | |
| Create your own display, of another size | [Creating a display](/dev/agent/new-display) | [A new display](/dev/tools/new-display), [Build a display](/dev/build/hardware) |
| Write an effect | [Writing an effect](/dev/agent/new-effect) | [An effect, step by step](/dev/custom/component-effect), [Fast on the ESP32](/dev/custom/component-performance) |
| A mode, a view, a screen | [A mode, a view, a screen](/dev/agent/modes-and-screens) | [A mode and its view](/dev/custom/component-mode), [A screen](/dev/custom/component-screen) |
| Add hardware or a feature | [A capability or an extension](/dev/agent/extensions) | [An extension](/dev/custom/component-extension), [Extensions and capabilities](/dev/architecture/extensions) |
| Try it on Home Assistant, then on the device | [Trying and shipping](/dev/agent/try-and-ship) | [The card](/dev/tools/card), [The Cast add-on](/dev/tools/cast-addon), [Compile and flash](/dev/build/compile-and-flash) |
| Understand the core | | [Overview](/dev/architecture/overview), [Steps and determinism](/dev/architecture/steps-and-determinism) |
| The YAML options | | [YAML options](/dev/reference/yaml) |

Whatever you change, two rules of the repository follow you, and the agent applies them by itself:

- **The guarantees**: the device, the simulator and the mirrors draw the same pixels. The tests check it
  ([Guarantees](/dev/architecture/guarantees)).
- **The documentation**: a change that touches what it describes updates it in the same work
  ([Keeping the documentation up to date](/dev/agent/docs)).
