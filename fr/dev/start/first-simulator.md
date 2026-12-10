# Votre premier simulateur

Le simulateur fait tourner le firmware d’un afficheur sur votre PC, compilé en WebAssembly : mêmes modes, mêmes
effets, mêmes pixels que l’appareil. Il sert une page pour le voir et le piloter, la page web de l’afficheur, et
l’API native d’ESPHome, comme un vrai appareil.

## Avec l’agent

Demandez-le simplement :

```text
Lance le simulateur de Megazillo.
```

Le skill `simulator` se charge : l’agent construit le WebAssembly s’il manque ou date, lance l’instance et vous donne
l’adresse de sa page. Les instances tournent détachées : elles survivent à la session de Claude Code. D’autres
demandes du même skill :

```text
Où en sont les simulateurs ?
Reconstruis le simulateur de la Zillominee et relance-le.
Lance les tests du miroir de Megazillo.
Arrête tous les simulateurs.
```

## Ce que vous voyez

Chaque afficheur a ses ports, fixés dans `projects/<nom>/esphome/devices/<nom>.simulator.json` :

| Afficheur | Page du simulateur | Page de l’afficheur | API native | E1.31 |
|---|---|---|---|---|
| `megazillo` | 8773 | 8783 | 6054 | 5588 |
| `zillominee` | 8771 | 8781 | 6055 | 5568 |
| `testbed` | 8772 | 8782 | 6056 | 5578 |

- **La page du simulateur** (`http://localhost:8773/` pour Megazillo) : l’afficheur au rendu LED, et des cartes pour
  le piloter : **Modes**, **Effects**, **Notification**, les entrées Home Assistant de chaque mode (météo…),
  **Device**, **Tests**, et, selon le YAML, **Capabilities** et **Extensions**. Elle est décrite dans
  [La page du simulateur](/fr/dev/tools/simulator-page).
- **La page de l’afficheur** (`http://localhost:8783/`) : celle que sert l’appareil, la même que dans le
  [guide utilisateur](/fr/user/web/overview).

Pour changer de mode, cliquez sur `clock`, `weather` ou `effects` dans la carte **Modes** : l’afficheur passe au mode
choisi, comme quand Home Assistant appelle son service.

## À la main

Tout passe par `tools/simulator.py`, depuis la racine du dépôt :

```sh
python3 tools/simulator.py megazillo build     # la configuration vérifiée, puis le WebAssembly
python3 tools/simulator.py megazillo run       # en arrière-plan ; affiche l’adresse de la page
python3 tools/simulator.py status              # les instances en marche : mode, images par seconde, Home Assistant
python3 tools/simulator.py megazillo logs      # la fin de son journal
python3 tools/simulator.py megazillo stop
```

`python3 tools/simulator.py list` donne les afficheurs, leurs ports et la date de leur construction. Avec
`run --watch`, l’instance redémarre seule quand `build` refait le WebAssembly : après un changement du C++ ou du YAML,
`build` suffit.

Avec `ZS_TOOLCHAIN=docker`, la construction se fait dans l’image et l’instance tourne dans un conteneur
`zs-sim-<nom>`.

Le détail des commandes : [Le simulateur](/fr/dev/tools/simulator).

La suite : [le simulateur dans Home Assistant](/fr/dev/start/simulator-in-ha).
