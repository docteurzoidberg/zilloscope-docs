# The Files tab

The **Files** tab manages the display's [memory card](../capabilities/sd) from a browser, without taking the card out:
sending files to it, fetching them back, tidying them up. It is there while a card is in. An address ending in `#files`
opens it straight away: `http://megazillo.local/#files`.

![The Files tab of Megazillo's page: folders and files, with their size and their date](/media/web/files-dark.webp){.zs-dark}
![The Files tab of Megazillo's page: folders and files, with their size and their date](/media/web/files-light.webp){.zs-light}

## Finding your way

The folders come first, then the files, each with its size and its date. A click on a column's title sorts by it. The
path at the top leads back to the folders above, beside the room left on the card.

A click on a file **shows** it, when it is a picture, a text, or a drawing of the [Paint](./paint) tab, up to 2 MB. Any
other file can be downloaded.

## What it does

| Button | What it does |
|---|---|
| **Send** | sends files to the open folder, several at once; they can be dropped on the page too. A folder is not sent: make it, then send its files |
| **New folder** | makes a folder in the open one |
| **Download** | fetches the ticked files |
| **Rename** | gives another name to the ticked file or folder |
| **Move** | open the destination folder, then **Move here** |
| **Delete** | deletes what is ticked, folders and all they hold, after saying how many files that is. There is no way back |

A file whose name is already taken is never replaced without asking: **Replace** or **Skip**.

## Large files

A file goes through the display's Wi-Fi: on Megazillo, 10 MB take about 20 s to send and 45 s to fetch. Beyond 50 MB,
the page says how long it will take before it starts. Keep it open meanwhile. A transfer that was cut goes on from where
it was with **Try again**. A file can be 2 GB at most.

In the `effects` mode, a file of 300 KB or more **takes the screen** while it is received, when the display has a screen
for it, as Megazillo does: its name, how far it is, the result. The effect then starts again. In the other modes, the
display goes on as usual.

![Megazillo's transfer screen: a memory card that fills up, the file's name and its progress](/media/megazillo/screens/transfer.webp)

## The display's own files

The display keeps its own files on the card, in the `zilloscope` folder: the images saved from Paint, the icons of the
tiles, the pictures of the effects. The tab **does not show this folder**, unless the display's YAML says so:

```yaml
zilloscope:
  capabilities:
    sd:
      files: all
```

| `files` | What the tab shows |
|---|---|
| `own` (the default) | your files, without the display's folder |
| `all` | the whole card. The files of the `zilloscope` folder can be downloaded and deleted, nothing else |
| `none` | no Files tab |

**Clean up** appears when the card holds files this firmware no longer uses, such as the pictures of an effect from before
an update. You tick those to delete. Keep them if you may go back to the older firmware.

## Who can use it

Whoever can open the display's page can read, send and delete files: see [Who can connect](./overview#who-can-connect).
Keep nothing private on the card of a display without a password.
