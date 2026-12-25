# Un nouvel afficheur

`tools/new_display.py` crée le squelette d’un nouveau projet d’afficheur dans `projects/<nom>/` : tout ce que le socle
demande pour le valider, construire son simulateur et son miroir, et le montrer dans Home Assistant, avant qu’un seul
écran soit dessiné. Le chemin complet, avec l’agent : [Un nouvel afficheur](/fr/dev/agent/new-display).

```sh
python3 tools/new_display.py <nom> --size 64x32 [--title "Mon afficheur"] [--dry-run]
```

`--dry-run` montre ce qui serait écrit. Rien n’est écrasé : la commande s’arrête si `projects/<nom>/` existe.

## Ce qu’il écrit

| Fichier | Contenu |
|---|---|
| `esphome/components/<nom>_screens/<nom>_screen_placeholder/` | un écran provisoire pour chaque emplacement (son nom, une couleur, la ligne d’état, un point tiré par le générateur du pas) |
| `esphome/components/<nom>_screens/<nom>_screen_notification/` | un écran de notification |
| `esphome/components/<nom>_views/<nom>_view_clock/` | la vue du mode `clock` |
| `esphome/components/<nom>_effects/<nom>_effect_gradient/` | un effet d’exemple : son code, ses options, son icône et son test |
| `esphome/devices/<nom>.yaml` | le YAML partagé : les écrans, les modes `clock`, `effects` et `paint`, les entités du tableau de bord |
| `esphome/devices/<nom>.simulator.json` | des ports libres pour le simulateur (page, API, E1.31) et sa propre MAC, mDNS coupé |
| `CLAUDE.md`, `README.md` | les instructions du projet pour l’agent, et sa présentation |

Chaque écran, chaque vue et chaque effet est un composant à lui, pour cette taille seulement ; l’appareil ne compile que
ceux que son YAML nomme. Le projet se construit et tourne aussitôt dans le simulateur :

```sh
python3 tools/simulator.py <nom> build
python3 tools/simulator.py <nom> run
```

## Ce qui suit

Ce que le script n’écrit pas, à faire ensuite (le skill `new-display` le mène) :

1. **dessiner** les écrans, la vue d’horloge et les effets du projet à la place des provisoires
   ([Un écran](/fr/dev/custom/component-screen), [Un effet, pas à pas](/fr/dev/custom/component-effect)) ;
2. **le YAML du matériel**, `<nom>-<puce>.yaml`, qui inclut le YAML partagé
   ([Le matériel](/fr/dev/build/hardware), [Les fichiers YAML](/fr/dev/build/yaml-layout)) ;
3. **le simulateur dans Home Assistant**, la carte et le tableau de bord ([Le simulateur dans Home Assistant](/fr/dev/start/simulator-in-ha)) ;
4. **l’entrée de l’add-on** (`addon_options.py`) et les cibles d’envoi E1.31.
