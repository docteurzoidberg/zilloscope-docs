# Several sources

Several senders can aim at the same display at the same time: xLights for a show, a DLNA cast from Home Assistant,
pixel-cast for a test… The display shows only one, chosen by its **priority**.

## The priority

Each E1.31 packet carries its sender's priority, from 0 to 200. The rules, universe by universe:

| Case | What is shown |
|---|---|
| several sources | the highest priority |
| equal priorities | always the same of the two, from their identifier (the sender's CID) |
| a priority above 200 | nothing: the packet is ignored |
| a preview packet | nothing: it is ignored |

| Sender | Default priority |
|---|---|
| pixel-cast, most software | 100 (the standard's value) |
| a DLNA cast of the Zilloscope Cast add-on | 150 (`priority` option) |

A DLNA cast therefore goes before an xLights show left at 100. For the opposite, raise the sender's priority, or
lower the add-on's.

## The end of a stream

A source goes away:

- **at once**, when it announces its end (a `Stream_Terminated` packet, which pixel-cast and the add-on send when
  they stop);
- **after 2.5 seconds** without packets, when it stops without warning (software closed, network cut).

If another source was waiting behind, the best of the remaining sources takes over, without going through the mode
before. When none is left, the display comes back to the mode it showed before the stream.

## A test with pixel-cast

In two terminals, a pattern at priority 100, then a colour at 150:

```bash
pixel-cast --host megazillo.local --size 192x64 --universe 1 pattern plasma
pixel-cast --host megazillo.local --size 192x64 --universe 1 --priority 150 pattern color ff0000
```

The red replaces the pattern. Stop the second one (Ctrl+C): the pattern comes back at once. Stop the first one: the
display comes back to its mode.

## The same rules everywhere

The display, its simulator and the add-on's relay choose the source in the same way, with the rules of ESPHome's
`e131` component. The relay shows each display's sources and their priority: see
[Relay and DLNA](./relay-and-dlna#the-relay-s-state).
