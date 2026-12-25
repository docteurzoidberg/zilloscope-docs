# A mode, a view, a screen

The core separates **what a mode does** (its data, its Home Assistant inputs) from **what it draws**: each project
draws the view of each mode, and all its screens, for its size. What to ask depends on what you change.

## What to ask

| You want | A request | Where the work goes |
|---|---|---|
| To redraw a mode’s view | “Redo Megazillo’s weather view, with a three-day forecast.” | the project: its view of the `weather` mode |
| A new slot screen | “An animated start screen for the Zillominee.” | the project: a screen type for the `splash` slot |
| A notification your way | “A scrolling notification for hallway.” | the project: a notification type |
| A new mode | “A countdown mode, set from Home Assistant.” | the core (a mode for all) or a project, then a view in each project that uses it |

For a new mode, the agent offers a study first: its data, its inputs and its entities, whether it goes in the core or
in a project, and each project’s view.

## What the agent writes

- **A view or a screen**: a C++ class in a component of its own, in the project, registered twice under the same name,
  in Python (`register_view`, `register_screen`, `register_notification`, with its sizes and the schema of its
  options) and in C++. The project’s YAML chooses it.
- **A mode**: a mode platform (`register_mode_platform`), its Home Assistant inputs, and its entities or services
  through an **extension**, never written by hand ([A capability or an extension](/dev/agent/extensions)).

The rule that does not move: **nothing specific to a resolution in the core**. A mode of the core draws nothing; its
views are in the projects.

## What to check

- The simulator shows the view or the screen; the **Tests** card of its page replays the slot screens (start,
  waiting, OTA, offline).
- The page’s test bench tries the options, and refuses a value out of bounds.
- The replayed mirror has no difference.
- After the change, the mirror module’s fingerprint changes: it must be copied to Home Assistant again (`card-deploy`
  skill).

To do it by hand: [A mode and its view](/dev/custom/component-mode), [A screen](/dev/custom/component-screen),
[Screens, modes and views](/dev/architecture/screens-modes-views).
