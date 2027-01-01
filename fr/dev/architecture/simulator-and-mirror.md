# Simulateur et miroir

Le simulateur et les miroirs font tourner **le même contrôleur** que l’appareil, compilé en WebAssembly. Le simulateur
le mène comme un appareil ; un miroir le suit depuis l’état que publie l’appareil.

```text
            ┌──────────── état d’affichage (une ligne) ────────────┐
            │                                                       ▼
 appareil ou simulateur                                     miroir (carte, page)
 contrôleur qui mène                                        contrôleur qui suit
 le cycle de vie                                            les mêmes pixels au même pas
```

## Le simulateur

| Partie | Où | Rôle |
|---|---|---|
| l’appareil simulé | `sim/port/sim.cpp`, compilé en `<projet>_sim.wasm` | le contrôleur et sa configuration, la liaison du simulateur |
| le serveur Node | `web/simulator/server/` | fait tourner le WebAssembly, sert la page du simulateur et celle de l’afficheur, répond à l’API native d’ESPHome |
| l’API native | `web/simulator/server/api.ts`, `crypto.ts` | Home Assistant le prend pour un appareil ESPHome : entités, services, chiffrement |
| la page | `web/simulator/page/` | l’afficheur, ses commandes, le banc de test |

La configuration vient de `tools/gen_config.py` : `zilloscope_config.h` (la configuration compilée) et `config.json`
(les entités, le catalogue des types pour le banc de test). Le simulateur reçoit aussi l’E1.31, et fait les entités et
les services des extensions depuis leurs déclarations, comme l’appareil.

## Le miroir

Le **module miroir** (`sim/mirror/mirror.cpp`, compilé en `<projet>_web.mjs`) est le contrôleur en mode miroir, avec
la même configuration compilée. Il est nourri par l’état d’affichage publié par l’appareil, au lieu des services : il
dessine les mêmes pixels au même pas, **sans qu’aucune image ne voyage**.

| Où | Comment il reçoit l’état |
|---|---|
| la carte Home Assistant | l’entité `display_state` de l’appareil (et `display_notification` pour le texte) |
| la page du simulateur | sa WebSocket |
| l’onglet Home de la page de l’afficheur | le canal web, avec `mirror: true` |

**La version de ses appels.** Le module exporte `zsm_abi()` (5 aujourd’hui) ; `web/common/mirror.ts` connaît la sienne
(`MIRROR_ABI`), qui figure aussi dans l’adresse du module. Une carte refuse un module d’une autre version avec un
message, plutôt que d’échouer à chaque image.

**Les images des effets.** Le module est compilé **sans** les
[paquets de ressources](/fr/dev/custom/component-effect#un-effet-aux-donnees-lourdes) des effets : embarqué dans le firmware,
il les y mettrait une seconde fois. Quand un tel effet démarre, le miroir demande son paquet à côté de son module, sous
`assets/<nom>-<condensé>` :

| Où | L’adresse |
|---|---|
| la page de l’afficheur, celle du simulateur | `/zilloscope/assets/…` |
| la carte | `/local/zilloscope/assets/…` |

En l’attendant, il garde son image, 10 s au plus ; puis l’effet passe pour inconnu, jusqu’à l’arrivée du paquet. Le
paquet est contrôlé en entier, l’effet rattrapé, et le miroir dessine les mêmes pixels que l’appareil. Il n’en garde
qu’un à la fois (`components/zilloscope/asset_loader.h`, `web/common/assets.ts`).

## L’état d’affichage

Une ligne de texte de moins de 255 caractères (un état Home Assistant), qui commence par `2;` :

```text
2;project;width;height;fingerprint;at;state;since;mode;effect;effect_since;ntype;nsince;ntimeout;
brightness;seed;live;clock;shift;utc_offset;capabilities;setup
```

Elle dit tout ce qu’il faut à un miroir : le projet et l’empreinte, le pas où l’état s’applique, l’état du cycle de
vie, le mode, l’effet et leur pas de départ, la notification, la luminosité, la graine, le décalage des sauts de
temps, l’écart avec UTC (pour montrer l’heure de l’appareil dans tout fuseau), les capabilities présentes, l’assistant
en cours. Le détail de chaque champ : [L’état d’affichage](/fr/dev/reference/display-state).

## L’empreinte

L’afficheur publie une **empreinte** de sa configuration et du code d’où viennent ses pixels (`registry.code_digest` :
toutes les sources C et C++ partagées, sauf les liaisons). La carte charge `<projet>.js?v=<empreinte>` : un module
construit pour une autre empreinte est signalé (« built from another configuration or code »), et un module recompilé
change d’adresse, le cache du navigateur ne le cache pas.

## Ce qu’un miroir ne peut pas connaître

Le miroir sait dire quand son image n’est pas celle de l’appareil, et la carte montre alors une image d’attente :

| Cas | Pourquoi |
|---|---|
| le mode paint | le dessin n’est que sur l’appareil ; le relais de l’add-on le passe aux cartes |
| un effet live non suivi | ses valeurs ne sont pas arrivées ([Les effets live](/fr/dev/architecture/live-effects)) |
| un effet sans ses images | son paquet de ressources n’est pas encore là, ou n’a pas pu être chargé ; le miroir le redemande |
| une OTA | l’appareil ne publie rien pendant la mise à jour |
| un flux E1.31 | les images du flux viennent du relais ; sans lui, l’écran `stream_remote` |

## Le rattrapage

Un miroir qui arrive en route rejoue la dernière minute, étalée sur plusieurs images ; un saut de temps est appliqué
par le décalage publié ([Pas et déterminisme](/fr/dev/architecture/steps-and-determinism)).

Les outils : [Le simulateur](/fr/dev/tools/simulator), [Configuration et WebAssembly](/fr/dev/tools/config-and-wasm).
