# Memory card

The `sd` capability gives the display a microSD card for the images of its web page, next to those of the flash.

## Day to day

The **Images** drawer of the [Paint](../web/paint#keeping-images) tab lists, in its **Display** tab, the images of
the flash and those of the card, each marked **Flash** or **SD**, with the room taken on each. **Save** and **Import**
go to the card while it is in, to the flash otherwise: the tab says which.

The capability is **present** while a card is in: the display looks for it every 2 s.

## The card

- **FAT32** only: a card formatted on a computer. exFAT, common on cards of 64 GB and more, is not read.
- The display **never formats** it.
- Before taking it out, eject it from the assistant (below).

## The binding

ESPHome has no component for memory cards: `zilloscope_sd` drives the card itself, in a task of its own, so that
writing an image never slows the display down. Its binding takes the pins of a microSD slot in SDMMC mode, 1 line,
and needs `zilloscope_web` (the display's page). From Megazillo's hardware YAML:

```yaml
zilloscope_sd:
  clk_pin: 1
  cmd_pin: 44
  d0_pin: 17
  d3_pin: 14          # held high: the card stays in SD mode
```

## The assistant

The **SD** assistant, in the [Setup](../web/setup) tab of the display's page, checks the card, keeping nothing: none,
mounted, or in but unreadable (not FAT32), its file system, its size and free room.

- **Write and read a witness file** writes a witness file of 256 kB, reads it back, compares it and removes it, and
  gives the speeds.
- **Eject** unmounts the card cleanly, before taking it out: it leaves the list of volumes, and the display does not
  mount it again until it has been taken out and put back.
