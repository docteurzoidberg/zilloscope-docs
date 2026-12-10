# Flux de test et API

Deux outils pour essayer un afficheur de l’extérieur : envoyer un flux E1.31, et contrôler ce que voit Home
Assistant.

## `stream.ts`

```sh
cd web
npx tsx simulator/tools/stream.ts pattern universes                  # une couleur par univers
npx tsx simulator/tools/stream.ts pattern plasma --fps 30
npx tsx simulator/tools/stream.ts file clip.gif --host 192.0.2.50
npx tsx simulator/tools/stream.ts pattern solid --color ff0000 --priority 150 --source-name alert
```

Il envoie de l’E1.31 à un afficheur ou à un simulateur : une mire (`universes`, `gradient`, `grid`, `plasma`, `chase`,
`solid`), ou un GIF ou une vidéo lus par ffmpeg. Les images sont placées comme l’afficheur les attend : 170 pixels par
univers, l’indice d’un pixel valant `y × largeur + x`.

| Option | Défaut | Rôle |
|---|---|---|
| `--host`, `--port` | `127.0.0.1`, 5568 | la destination, en unicast |
| `--multicast` | | chaque univers à `239.255.<hi>.<lo>` |
| `--universe` | 1 | le premier univers |
| `--width`, `--height` | 192 × 64 | la taille |
| `--fps`, `--duration` | 30, sans fin | la cadence, la durée |
| `--priority`, `--cid`, `--source-name` | 100, au hasard, `zilloscope-stream` | l’identité de la source, pour l’arbitrage |
| `--preview` | | des paquets `Preview_Data`, qu’un récepteur conforme ignore |
| `--no-terminate` | | s’arrêter sans les paquets de fin (le récepteur attend 2,5 s) |
| `--stale <n>` | | toutes les n images, un paquet noir hors séquence, qui doit être ignoré |

**Deux sources à la fois**, pour essayer l’arbitrage : deux `stream.ts` avec des `--priority` différentes, ou la même
priorité et des `--cid` choisis (le plus petit l’emporte). La page du simulateur a aussi deux sources intégrées
([La page du simulateur](/fr/dev/tools/simulator-page)).

**`pixel-cast`** est un outil à part, en Rust, plus complet (mires, images, GIF, vidéos, sortie JSON) :

```sh
cargo install --git https://github.com/docteurzoidberg/pixel-cast
```

## `api_check.py`

```sh
~/esphome/venv/bin/python web/simulator/tools/api_check.py --port 6054 [--psk CLÉ] --reference tests/api-reference/megazillo.json
```

Il parle à l’API native d’un simulateur (ou d’un appareil) avec `aioesphomeapi`, la bibliothèque de Home Assistant :
il lit l’appareil, liste ses entités et ses services, s’abonne aux états, et peut appeler un service (`--call SERVICE
clé=valeur`). `--psk` donne la clé de chiffrement (celle d’un simulateur est dans
`web/simulator/.state/<projet>/api_key`).

**Les listes de référence** (`tests/api-reference/`) gardent ce que Home Assistant voit de chaque afficheur : chaque
entité (plateforme, identifiant, nom, chaque option) et chaque service avec ses arguments.

| Fichier | Contre |
|---|---|
| `<projet>.json` | le simulateur |
| `<projet>-device.json` | l’appareil |

| Option | Effet |
|---|---|
| `--reference FICHIER` | compare ; code de sortie 1 sur une différence ; attendu : `identical` |
| `--write-reference FICHIER` | écrit la liste, après un changement voulu, dans le même commit |

Ce que voit Home Assistant ne doit changer que par un changement voulu : une entité renommée casse les automatisations
et les tableaux de bord de l’utilisateur.
