# L’add-on Cast

L’add-on Zilloscope Cast se construit sur le PC, puis se copie dans Home Assistant, qui construit son image. Ce qu’il
fait : [L’add-on Cast](/fr/dev/architecture/addon) ; son usage : [L’add-on Cast](/fr/user/home-assistant/cast-addon).

## Construire

```sh
python3 tools/build_addon.py [--quick] [--bump]
```

Il construit les deux programmes, le relais E1.31 et le cast (l’espace de travail Cargo de `addon/`, construit dans
`build/rust/`), en binaires statiques (musl, x86_64), puis rassemble l’add-on tel que Home Assistant le lit dans
`build/addon/zilloscope_cast/` : les fichiers de `addon/zilloscope_cast/` et les binaires dans `bin/`.

| Option | Effet |
|---|---|
| (aucune) | les tests et `clippy` d’abord |
| `--quick` | sans les tests |
| `--bump` | monte d’abord la version de `config.yaml` : Home Assistant ne propose la mise à jour que si elle change |

## Copier dans Home Assistant

```sh
python3 tools/deploy_addon.py
```

Il copie `build/addon/zilloscope_cast/` dans `/addons/zilloscope_cast/` de Home Assistant, jamais les sources Rust.
Seuls les fichiers qui ont changé partent, dans un ordre fixé : **les binaires d’abord, `config.yaml` en dernier**.
C’est la version de `config.yaml` qui fait reconstruire l’add-on : une copie coupée en route laisse l’ancienne version
entière. La copie passe par `ZS_HA_COPY`, comme pour la carte.

Ensuite, dans Home Assistant : l’installer la première fois, ou le mettre à jour. `ha_api.py` le fait aussi, avec le
jeton de `ZS_HA_TOKEN` :

```sh
python3 tools/ha_api.py addon info              # version, état, afficheurs
python3 tools/ha_api.py addon logs [lignes]
python3 tools/ha_api.py addon update            # recharge le Supervisor, puis installe la nouvelle version
python3 tools/ha_api.py addon restart | rebuild
```

## L’option `displays`

Chaque afficheur a, dans l’option `displays` de l’add-on, une entrée pour l’appareil et une pour son simulateur : leur
taille, leur univers E1.31, leurs ports, la galerie. `addon_options.py` les écrit depuis les fichiers des projets, sans
rien recopier à la main :

```sh
python3 tools/addon_options.py [projet…]          # les entrées, en JSON : l’option d’une nouvelle installation
python3 tools/addon_options.py check [projet…]    # compare avec les options de l’add-on dans Home Assistant
```

| Valeur | Vient de |
|---|---|
| la taille, l’univers de l’appareil | le YAML partagé (`width`, `height`, `e131_universe`) |
| les ports du simulateur | `<projet>.simulator.json` (`e131_port`, `web_port`), sur l’adresse `ZS_PC_HOST` |
| la galerie | `zilloscope_web: gallery:` du YAML de l’appareil |

Les entrées se nomment `<projet>` et `<projet>_sim` : les adresses qu’ouvrent les cartes (`ws://<ha>:8771/ws/<nom>`).
`check` lit seulement ; pour remplacer les options : `ha_api.py addon options --write FICHIER`.

Le skill `cast-addon` mène tout cela.
