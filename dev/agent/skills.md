# The repository’s skills

A **skill** is a procedure Claude Code loads before a task: the commands, the rules, the pitfalls, what to check. The
repository has two kinds: those in git, the same for everyone, and those `/setup` writes for your machine, from
templates.

## In git

| Skill | When it loads | What it does |
|---|---|---|
| `setup` | you type `/setup` or `/setup check` | sets up your environment and writes the other skills ([/setup](/dev/start/setup)) |
| `new-effect` | writing, porting, mocking up or speeding up an effect | animated mock-ups first, then the C++ on the drawing kits, the render budget and the measurement ([Writing an effect](/dev/agent/new-effect)) |
| `zilloscope-review` | reviewing the repository by domain | a read-only review, then the corrections lot by lot ([Reviewing the repository](/dev/agent/review)) |

## Written by `/setup`

Each one is written only if your machine and your answers allow it; `/setup` says why it leaves one out.

| Skill | It needs | What it does |
|---|---|---|
| `simulator` | Node, emsdk, ESPHome (or the Docker image) | build, run, stop, watch and test the simulators |
| `card-deploy` | Home Assistant; Node, emsdk, ESPHome | build the card and the mirror modules, copy those that changed, raise the dashboard resource’s version |
| `cast-addon` | Home Assistant with a Supervisor (HA OS or Supervised); Rust and its musl target (or the image) | rebuild the Cast add-on, copy it, install the update, add a display to its options |
| `new-display` | nothing | create a display project and take it all the way to Home Assistant ([Creating a display](/dev/agent/new-display)) |

These skills carry the facts of your installation: your copy method, your Home Assistant, your displays. They live in
`.claude/skills/`, out of git.

## Loading them

The agent loads a skill by itself when your request matches its description; you can also name it (“with the
simulator skill, …”). A newly written skill shows in a new Claude Code session.

## Changing them

| You want to | Where |
|---|---|
| Change a skill for everyone | its template, `.claude/setup/templates/<skill>/SKILL.md`, then `/setup` to write it again on your machine; a skill in git, directly in `.claude/skills/<skill>/` |
| Change a skill for yourself only | your copy in `.claude/skills/<skill>/`: `/setup` then refuses to overwrite it without your agreement |
| See whether your skills are up to date after a `git pull` | `/setup check` |

Next: [trying and shipping](/dev/agent/try-and-ship).
