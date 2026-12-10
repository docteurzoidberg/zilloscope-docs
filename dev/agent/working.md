# Working with the agent

The core was built with Claude Code, and it is the way of working this guide recommends: you say what you want, the
agent reads the repository’s rules, loads the skill that fits, does the work and checks it; you review and you
decide. This page says what the agent knows about the repository, how to ask it, and what it never does without you.

Run `/setup` once first ([/setup](/dev/start/setup)).

## What the agent reads

Claude Code reads the repository’s instructions by itself at each session, and the rest when the task calls for it:

| File | What it teaches the agent |
|---|---|
| `CLAUDE.md` | the names, English in the code, the rules of the core, the skills to load before each task, the documentation rule |
| `CLAUDE.local.md` | your answers to `/setup`: your displays, your Home Assistant, your language, what you allow; out of git, and yours to add your own instructions to |
| `ARCHITECTURE.md` | where a new thing goes |
| `SPECS.md` | what must stay true, and the check of each guarantee |
| `components/zilloscope_fx/PERFORMANCE.md` | what makes an effect fast on the ESP32 |
| the skills | how each task is done ([The repository’s skills](/dev/agent/skills)) |

These are also the files to change to change how the agent behaves: a rule of the repository in `CLAUDE.md`, a habit
of yours in `CLAUDE.local.md`, the way a task is done in its skill.

## Asking

Ask in your own words, in your own language: “Create a 64 × 32 display”, “The fire effect stutters on Megazillo,
speed it up”, “Add a light sensor to the Zillominee”. The agent loads the skill its description points to; you can
also name one.

For work that goes beyond a few files, one way of working has proven itself on this repository:

```text
study ─► plan ─► one step ─► review ─► commit ─► next step
```

1. **A study first**: “study how to add an SD card, write no code”. The agent reads the code, compares the options,
   recommends one, and ends with numbered questions.
2. **A plan**: your answers become decisions, the work is cut into steps, each one checkable on its own.
3. **One step at a time**: “go step 3”. The agent does only that step, checks it, then shows it to you.
4. **One commit per step**, once it is reviewed.

Plans and studies stay out of git: the repository’s `plans/` folder is ignored, meant for them. They are the memory
of the work: a new session reads them again to pick up where the previous one stopped.

## Checking

What the agent checks by itself, and what you can ask it to check:

| What | How |
|---|---|
| The code builds, the tests pass | `tools/run_tests.py`, the simulator’s build ([Tests](/dev/tools/tests)) |
| The simulator does what the device does | `simulator.py <name> build` compares their configurations |
| The mirrors draw the same pixels | `npm run test:mirror`: `0 / N steps differ` expected |
| Home Assistant sees the same entities | `api_check.py` against the reference list |
| A guarantee of `SPECS.md` is touched | its check is updated in the same commit |

Look for yourself too: the simulator ([Your first simulator](/dev/start/first-simulator)), the card in Home
Assistant, then the device.

## What it does not do without you

| Action | Rule |
|---|---|
| Compiling or flashing a firmware | never without an explicit request (`CLAUDE.md`); you can allow trial compiles in `CLAUDE.local.md` |
| A change visible in Home Assistant | according to your answer to `/setup`: only when you ask for it, or within the tasks you start |
| Announcing a simulator by mDNS | according to your answer to `/setup`: by default, it asks you first |
| Reading or writing a secret | never: you paste the token and the passwords into `.env` yourself |
| Committing, pushing | when you ask |

Next: [the repository’s skills](/dev/agent/skills).
