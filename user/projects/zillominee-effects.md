# The Zillominee’s effects

Every effect of [the Zillominee](/user/projects/zillominee), one by one: what it shows, its image, and what sets it.

The Zillominee has 39 effects, made from 22 effect types drawn for its size: one type gives several effects with
different options. In brackets, the options of each one in the YAML.

Two come from the original display: `feu` and `matrice_origine`. The others are new, often taken from Megazillo and
redrawn for 35 × 25.

::: info The images are excerpts
The animations on this page do not show everything. Each one is cut to a few seconds, some join several moments, and the
effects have too many variants (places, styles, colours, random draws) to show them all. They can also have fewer frames
per second than the display, which draws 30, so that the page stays light: on the display, the movement is smoother.
:::

## Fire

**`feu`**: the original display’s fire, frame for frame: red, yellow and white flames (type `fire`).

![The feu effect](/media/zillominee/effects/feu.webp)

## The aquarium

**`aquarium`** (`speed: 1.5`): a trip under water, which loops in 50 seconds: a lit reef, with its corals, its anemone
and its clownfish, a slope of kelp, then the abyss, with its glowing jellyfish, a crab and a chest letting out
bubbles.

![The aquarium effect](/media/zillominee/effects/aquarium.webp)

## The Christmas tree

**`sapin`**: a lit fir in the snow, at night, with its star and three presents. Santa’s sleigh and its three reindeer,
the sprites of the original firmware, cross the sky every 18 seconds. This effect is the Zillominee’s own.

![The sapin effect](/media/zillominee/effects/sapin.webp)

## Snow

**`neige`**: five crystals with six arms, of three sizes, spin and sway as they fall, in front of a fine snowfall, on
a night-blue sky (type `snow`). A glint lights up in their heart now and then.

![The neige effect](/media/zillominee/effects/neige.webp)

## Aliens

**`aliens`**: the camera strolls over a purple planet, where creatures hop, walk or float. Every 20 seconds, it makes
a detour to see a saucer light the ground with its beam.

![The aliens effect](/media/zillominee/effects/aliens.webp)

## Northern lights

**`aurora`**: a green curtain whose rays end in violet, and a paler one above it, over the whole screen, with stars
and a line of pines at the bottom.

![The aurora effect](/media/zillominee/effects/aurora.webp)

## The rain of characters

Green columns falling, each at its own speed (type `matrix`).

**`matrice`**: one LED per character, a white head and a twinkling green trail.

![The matrice effect](/media/zillominee/effects/matrice.webp)

**`matrice_glyphes`** (`style: glyphs`): real characters, of 3 × 4 LEDs, which change in the trail.

![The matrice_glyphes effect](/media/zillominee/effects/matrice-glyphes.webp)

**`matrice_origine`** (`style: origin`): the original effect: lines falling over a dark green background.

![The matrice_origine effect](/media/zillominee/effects/matrice-origine.webp)

## Plasma

Shapes of colour that slowly change (type `plasma`).

**`plasma`**: Megazillo’s plasma, waves in the colours of the rainbow.

![The plasma effect](/media/zillominee/effects/plasma.webp)

**`plasma_arc_en_ciel`** (`style: rainbow`): the classic plasma, slower and softer.

![The plasma_arc_en_ciel effect](/media/zillominee/effects/plasma-arc-en-ciel.webp)

**`plasma_lave`** (`style: lava`): a lava lamp: six blobs of wax rise, sink and merge in a dark red glass.

![The plasma_lave effect](/media/zillominee/effects/plasma-lave.webp)

**`plasma_neon`** (`style: neon`): only the outlines, in neon lines from magenta to cyan, on black.

![The plasma_neon effect](/media/zillominee/effects/plasma-neon.webp)

## Hyperspace

A flight through the stars (type `warp`). Every 14 seconds, a jump into hyperspace stretches them into streaks and
tints the view blue.

**`warp`**: with a head-up display: a sight in the middle and the speed at the bottom left.

![The warp effect](/media/zillominee/effects/warp.webp)

**`hyperespace`** (`hud: false`): the stars alone, slightly more of them.

![The hyperespace effect](/media/zillominee/effects/hyperespace.webp)

**`warp_tunnel`** (`hud: false`, `tunnel: true`): during the jump, rings rush past, from blue to violet.

![The warp_tunnel effect](/media/zillominee/effects/warp-tunnel.webp)

**`warp_arc_en_ciel`** (`hud: false`, `colors: true`): during the jump, each streak takes the colour of its direction.

![The warp_arc_en_ciel effect](/media/zillominee/effects/warp-arc-en-ciel.webp)

## Sunset

A striped sun, in the style of the 1980s, under a sky going from violet to orange (type `sunset`).

**`sunset`**: the sun behind two mountain ranges, and a magenta grid rolling toward you.

![The sunset effect](/media/zillominee/effects/sunset.webp)

**`sunset_coucher`** (`cycle: true`): the sun goes down behind the horizon and rises again, in 90 seconds; in between,
it is night.

![The sunset_coucher effect](/media/zillominee/effects/sunset-coucher.webp)

**`sunset_ville`** (`background: city`): a city in place of the mountains, with windows that light up and go out.

![The sunset_ville effect](/media/zillominee/effects/sunset-ville.webp)

**`sunset_mer`** (`foreground: sea`): the sea in place of the grid, with the sun’s reflection.

![The sunset_mer effect](/media/zillominee/effects/sunset-mer.webp)

## The brick breaker

A brick breaker that plays by itself (type `bricks`). A new wall falls into place every 45 seconds; it is always
cleared in time.

**`briques`**: a paddle at the bottom, and four walls in turn.

![The briques effect](/media/zillominee/effects/briques.webp)

**`briques_duel`** (`style: duel`): two paddles at the sides, the wall between them; each one’s score shows behind the
game.

![The briques_duel effect](/media/zillominee/effects/briques-duel.webp)

**`briques_images`** (`style: pictures`): the wall is one large picture, eight in turn: a heart, an invader, a cat, a
duck, a fish, a ghost, a rocket and a mushroom.

![The briques_images effect](/media/zillominee/effects/briques-images.webp)

## The Game of Life

Conway’s Game of Life: cells are born and die according to the number of their neighbours (type `life`). Every 15
seconds, a ring of light clears the board and another one begins.

**`vie`**: three colonies of colour grow, meet and take land from each other.

![The vie effect](/media/zillominee/effects/vie.webp)

**`vie_mandala`** (`style: mandala`): a rosette, whose colours flow from the middle.

![The vie_mandala effect](/media/zillominee/effects/vie-mandala.webp)

**`vie_machines`** (`style: machines`): the famous patterns, in four scenes in turn: a glider gun, the word ZILLO
dissolving, a fleet of spaceships, a pulsar hit by gliders.

![The vie_machines effect](/media/zillominee/effects/vie-machines.webp)

## The dance floor

**`piste_de_danse`** (type `dancefloor`): three dancers on a floor whose tiles light up on the beat, 121 a minute, under
a small mirror ball and its three beams. They dance together, then each on their own.

![The piste_de_danse effect](/media/zillominee/effects/piste-de-danse.webp)

## The mirror ball

**`boule_a_facettes`** (type `mirror_ball`): a large mirror ball that turns, its spots of light running along the walls,
and four coloured beams.

![The boule_a_facettes effect](/media/zillominee/effects/boule-a-facettes.webp)

## The champagne cork

**`bouchon`** (type `cork`): a bottle of champagne that shakes harder and harder, then pops. The cork bounces
off the edges, the foam falls back and rises from the bottom.

![The bouchon effect](/media/zillominee/effects/bouchon.webp)

## The DJ

**`dj`** (type `dj`): a DJ in a cap behind two decks, a wall of equaliser behind, the crowd in front. Every other time, all
hands go up. The beat is made up: no microphone is used.

![The dj effect](/media/zillominee/effects/dj.webp)

## The conga line

**`chenille`** (type `conga`): a conga line under the garlands, in pointed hats, with a dog at the end. It comes back
the other way with other people.

![The chenille effect](/media/zillominee/effects/chenille.webp)

## The jukebox

**`jukebox`** (type `jukebox`): an old jukebox, its neon running along the arch, the bubbles in its tubes, its record
turning, notes that fly away.

![The jukebox effect](/media/zillominee/effects/jukebox.webp)

## The party

**`cotillons`** (type `party`): balloons that rise and burst, curled streamers, and two people who blow their party
blowers at each other.

![The cotillons effect](/media/zillominee/effects/cotillons.webp)

## The fireworks

**`feu_d_artifice`** (type `fireworks`): fireworks over a small town whose roofs light up at each burst, with a finale
every 24 seconds.

![The feu_d_artifice effect](/media/zillominee/effects/feu-d-artifice.webp)

## The glass of champagne

**`champagne`** (type `bubbly`): the display is the glass. It fills, foams, settles and sparkles, then empties
after 40 seconds.

![The champagne effect](/media/zillominee/effects/champagne.webp)

## The New Year

Three effects for one evening (type `midnight`).

**`compte_a_rebours`**: a countdown of 10 minutes, in minutes and seconds, with a rocket at each whole minute. The last
minute takes the whole height, and the last ten digits burst into sparks. At zero it goes on to the finale by itself.

![The compte_a_rebours effect](/media/zillominee/effects/compte-a-rebours.webp)

**`apotheose`** (`part: finale`): a white flash, a volley of fireworks, then the new year in gold under fireworks and
confetti.

![The apotheose effect](/media/zillominee/effects/apotheose.webp)

**`celebration`** (`part: celebration`): BONNE ANNÉE lands letter by letter, two flutes clink, and the new year comes
back.

![The celebration effect](/media/zillominee/effects/celebration.webp)

::: tip Being on time at midnight
The countdown runs from the moment it starts, whatever the time. Have a Home Assistant automation start
`compte_a_rebours` at 23:50:00, with the display’s `start_effect` action. Turn off any automation that changes the
effect during those ten minutes: it would interrupt the countdown.
:::

## Type options

All options are optional. `speed` sets the pace of the whole effect: from `0.25` (four times slower) to `4` (four times
faster), `1` by default, unless stated otherwise.

| Type | Options |
|---|---|
| `aliens` | `speed` |
| `aquarium` | `speed` |
| `aurora` | `speed` |
| `bricks` | `style`: `classic` (a paddle at the bottom, the default), `duel` (two paddles at the sides, the wall between them, each one’s bricks counted) or `pictures` (the wall is one large picture); `speed` (at `1`, a new wall every 45 s) |
| `bubbly` | `speed` (at `1`, a glass every 40 s) |
| `conga` | `speed` (at `1`, a pass every 11 s) |
| `cork` | `speed` (at `1`, a bottle every 12 s) |
| `dancefloor` | `speed` (at `1`, 121 beats a minute) |
| `dj` | `speed` (at `1`, 121 beats a minute) |
| `fire` | `speed`: another scale, the original display’s, a whole number from `1` to `100` (`10` by default) |
| `fireworks` | `speed` (at `1`, a finale every 24 s) |
| `jukebox` | `speed` (at `1`, 121 beats a minute) |
| `life` | `style`: `colonies` (three colours that grow, meet and take land from each other, the default), `mandala` (a rosette) or `machines` (the famous patterns, four scenes in turn); `speed` (at `1`, a new board every 15 s) |
| `matrix` | `style`: `rain` (Megazillo’s rain, one LED per character, the default), `glyphs` (its glyphs, in 3 × 4 LEDs) or `origin` (the original effect, lines falling over a dark green background); `speed` |
| `midnight` | `part`: `countdown` (it goes on to the finale by itself, the default), `finale` or `celebration`; `countdown`: seconds before midnight, from `10` to `3600` (`600` by default); `year`: the year shown (by default, that of the nearest New Year, from the display’s clock) |
| `mirror_ball` | `speed` (at `1`, a turn every 13 s) |
| `party` | `speed` |
| `plasma` | `style`: `megazillo` (Megazillo’s plasma, the default), `rainbow` (a slower, softer plasma), `lava` (a lava lamp) or `neon` (the contour lines of a plasma, in neon); `speed` |
| `sapin` | `speed` |
| `snow` | `speed` |
| `sunset` | `cycle`: the sun sets and rises again over 90 s (`false` by default); `background`: `mountains` (default) or `city`; `foreground`: `grid` (default) or `sea` (they combine freely); `speed` |
| `warp` | `hud`: Megazillo’s HUD, made smaller (`true` by default); `tunnel`: rings rushing past during the jump; `colors`: rainbow streaks during the jump (`false` by default; they combine freely); `speed` |

## Choosing them

Choosing the display’s effects, their names and their order: [Effects](/user/customize/effects).
