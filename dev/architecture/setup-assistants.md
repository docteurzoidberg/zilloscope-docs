# Setup assistants

A **setup assistant** guides the user in a few steps to set up an extension in place: it measures, lets the user act,
then keeps a result. Each capability has its own (calibrating the microphone, orienting the inertial unit…). What the
user sees of it: [The Setup tab](/user/web/setup).

## Described as data

An extension that has an assistant returns it from `Extension::setup()`, a `SetupProcedure` (`setup.h`). Its
**description** (`SetupInfo`) is data, so that the display’s page draws it without code of its own for each
extension:

| Field | Content |
|---|---|
| `title` | the title, as the display shows it |
| `steps` | one step at least: its instruction (`instruction`), its live values (`values`), its commands (`controls`: a button, or a bounded slider) |
| `results` | the keys of the result kept; none for a mere check |
| `version` | the version of the result’s form |

## The logic

The logic stays the extension’s:

| Method | Role |
|---|---|
| `begin(context)` | a session starts |
| `on_step(index, context, live)` | at each step of the display: measure, give the live values |
| `on_command(index, key, value)` | a command of the step |
| `ready(index)` | is the step’s condition met? The session goes on only then |
| `result()` | the result to keep, after the last step |
| `use(kept)` | the result in use: the one kept, or none (the YAML’s values) |

To measure, the assistant sees the **raw** values (`StepContext::raw`, before the extension’s corrections) and the
peaks the platform measures faster than the steps (`peaks`, such as `motion.jolt`).

## The session

The controller runs **one session at a time**, on the device and in the simulator; a mirror refuses them. The page
drives it:

```text
setup_begin ─► setup_command … ─► setup_next ─► … ─► apply
                                   setup_cancel: the result before comes back
                                   setup_reset:  the result erased (the YAML's values)
```

Each change takes effect at the next step, like a service. During the session, the display shows the **setup
screen** (`setup_screen.h`): the extension, the step and its instruction, drawn from the display state alone
(`setup`: `<extension>:<step>`), hence the same in the mirrors. The mode keeps running underneath.

## The result

Applying keeps the result in the **settings store** (`settings_store.h`), under the procedure’s version: a result kept
under another version is not read back. The result acts in the extension, before the values the effects see
(`correct`), or through what the controller already publishes (the brightness): the mirrors never compute it again.

| Where the result comes from | What the `setup_state` entity says |
|---|---|
| applied by the assistant | `set YYYY-MM-DD` |
| given by the hardware YAML (`calibration:`) | `from YAML` |
| none | `not set` |

`calibration:` in a capability’s binding gives the values to use while nothing is kept: those an assistant would
keep, copied there to survive an erase of the memory.

Writing one: [An extension](/dev/custom/component-extension).
