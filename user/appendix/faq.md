# FAQ

## Is Home Assistant needed?

Yes. The display takes its time from Home Assistant: without it, it stays on its waiting screen. Home Assistant also
brings the weather, the notifications, the automations and the card. See [Adding the device](../home-assistant/device).

## Is the Zilloscope Cast add-on required?

No. It is only used to cast videos and pictures by DLNA, and to show pixel streams in the card. A display works
without it. See [The Cast add-on](../home-assistant/cast-addon).

## Does the add-on run on a Raspberry Pi?

Not yet: it only exists for amd64 processors (a PC, a virtual machine). The display, the card and the automations
work with any Home Assistant.

## Do the frames go over the network for the card?

No. The card computes the display's frames by itself, from its state published in Home Assistant: it shows exactly
the same pixels, without carrying them. Only pixel streams, which come from outside, go through the relay. See
[The card](../home-assistant/card).

## Why do my accents disappear in a notification?

The display draws letters without accents: accents are removed (`É` becomes `E`). The degree sign `°` is kept;
typographic quotes, dashes and no-break spaces become their plain forms; an emoji or a letter of another alphabet
becomes `?`. See [Notifications](../home-assistant/notifications).

## How many notifications can wait?

Sixteen. They go one by one; beyond that, the oldest waiting is dropped.

## Does the display make sound?

No. A video or a song cast by DLNA only shows its frames, or the song's cover.

## With the screen off, does the display keep running?

Yes. **Display** turns off the screen, not the display: it keeps its mode and its time, and starts again on the
current frame when the screen comes back on.

## Can I try without a display?

Yes, with the simulator: the display reproduced on a PC, which Home Assistant sees as a real device. See
[Adding the simulator](/dev/simulator-ha/simulator) in the developer guide.

## Can I build my own display?

Yes. The developer guide explains how to create a project for another LED matrix, and
[Add your project](../projects/add-your-project) how to have it listed here.
