# Configuration et WebAssembly

Le simulateur et les miroirs font tourner le même contrôleur que l’appareil, avec la même configuration. Deux outils
les fabriquent depuis le YAML partagé du projet.

```text
<projet>.yaml ──► gen_config.py ──► build/generated/<projet>/zilloscope_config.h ─┐
  (partagé)            │                                    config.json             │
                       └── --check : main.cpp de l’appareil, en mémoire             ▼
                                                     build_wasm.py ──► build/wasm/<projet>_sim.mjs
                                                                   └─► build/wasm/<projet>_web.mjs
```

## `gen_config.py`

```sh
python3 tools/gen_config.py projects/megazillo/esphome/devices/megazillo.yaml [--check]
```

Le YAML partagé (`zilloscope:`, `zilloscope_mode:`, `zilloscope_effects:`, sans matériel) est validé par ESPHome
lui-même, avec les schémas du socle et du projet, dans un matériel de remplacement construit en mémoire : rien n’est
écrit à côté du YAML. Le résultat va dans `build/generated/<projet>/` :

| Fichier | Contenu | Pour |
|---|---|---|
| `zilloscope_config.h` | les mêmes appels que la liaison ESPHome (`set_screen`, `add_mode`, `add_effect`, les fonctions d’enregistrement) | compilé dans le simulateur et les miroirs |
| `config.json` | la taille, les entités qu’annonce le simulateur (celles des extensions comprises), l’empreinte, le catalogue du banc de test, les fonctions de la page de l’afficheur | le serveur Node |
| `assets/<nom>-<condensé>.zsp` | les paquets de ressources des effets | servis aux miroirs, copiés avec la carte |

**`--check`** fait aussi générer par ESPHome le `main.cpp` de l’appareil, en mémoire : ses appels doivent être ceux du
fichier généré, et ses réglages (taille, graine…) ceux de la configuration du contrôleur. Sinon, le simulateur ne
ferait pas ce que fait l’appareil. `simulator.py build` et `test config` le lancent.

**L’empreinte** identifie la configuration et la version du code qui la dessine : `registry.code_digest`, un condensé
de toutes les sources C et C++ partagées, hors des liaisons. Un miroir construit depuis un autre YAML ou d’autres
sources que l’appareil le voit.

## `build_wasm.py`

```sh
python3 tools/build_wasm.py [projet…] [sim|web]
```

Pour chaque afficheur nommé (ou tous, plus le `testbed` du socle) : la configuration d’abord (`gen_config.py
--check`), puis le WebAssembly, avec Emscripten :

| Construction | Pour | Mémoire |
|---|---|---|
| `<projet>_sim.mjs` | l’appareil simulé, dans Node ; il lit les fichiers de l’hôte (les images gardées) | 8 Mo, fixe |
| `<projet>_web.mjs` | le miroir, dans le navigateur : un seul module, son WebAssembly inclus | 2 Mo, jusqu’à 32 Mo pour un paquet de ressources |

La mémoire du simulateur est **fixe**, sans croissance : un débordement doit se voir ici, pas sur l’appareil. Celle du
miroir grandit pour le paquet de ressources de l’effet montré : le module est compilé sans les paquets et les demande
([Simulateur et miroir](/fr/dev/architecture/simulator-and-mirror#le-miroir)). Le WebAssembly est construit en
`-Oz` : le module miroir peut être embarqué dans le firmware (`mirror: true`), il doit être petit (environ 740 Ko
compressé pour Megazillo).

`npm run firmware` (dans `web/`) lance le même script. La date de construction est celle du dernier commit. Emscripten
vient du `PATH`, sinon de `EMSDK_DIR` ou `~/sdk/emsdk`.
