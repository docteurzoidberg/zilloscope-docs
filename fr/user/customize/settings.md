# Noms et réglages

Le reste de ce qui se règle sans code : les noms vus par Home Assistant, la luminosité, le démarrage, l’E1.31, les
capabilities. Les réglages sont dans la section `zilloscope:` du YAML partagé du projet, sauf le nom de l’appareil,
dans son YAML matériel.

## Le nom de l’appareil

```yaml
esphome:
  name: megazillo
  friendly_name: Megazillo
```

`name` est le nom ESPHome : il donne l’adresse de l’afficheur (`megazillo.local`), le préfixe de ses services
(`esphome.megazillo_mode`) et celui de ses entités. `friendly_name` est le nom affiché dans Home Assistant.

## Les entités

Chaque entité est facultative : sans sa ligne, elle n’existe pas. Son `name` donne son nom dans Home Assistant.

| Clé | Entité |
|---|---|
| `mode_sensor`, `effect_sensor` | le mode et l’effet montrés |
| `display_state_sensor` | l’état d’affichage, que lit la [carte](../home-assistant/card) : à garder |
| `display_notification_sensor` | le texte de la notification montrée |
| `brightness_number` | la luminosité, de 0 à 100 % |
| `display_switch` | l’écran allumé ou éteint |
| `notification_text`, `notification_type`, `notification_button` | une notification envoyée à la main ; les trois ensemble, ou aucun |
| `mode_next_button`, `mode_prev_button`, `next_effect_button`, `previous_effect_button` | des boutons pour passer au mode ou à l’effet suivant ou précédent |

```yaml
zilloscope:
  mode_sensor:
    name: Current Display Mode
  brightness_number:
    name: Brightness
```

Un nom changé change l’identifiant de l’entité dans Home Assistant : pensez aux tableaux de bord et aux
automatisations qui s’en servent.

## La luminosité

| Clé | Rôle |
|---|---|
| `max_brightness` | la luminosité réelle des LED quand Home Assistant demande 100 % ; 60 % sur Megazillo |
| `full_white_watts` | la puissance estimée d’une image toute blanche à pleine luminosité, pour estimer la consommation |
| `power_gamma` | pour cette estimation, le gamma qu’applique le pilote des LED (1 : aucun, par défaut ; 1,8 sur la Zillominee) |
| `max_watts` | pour cette estimation, le plus que le pilote des LED laisse tirer à l’afficheur, en watts, quand il plafonne le courant (0 : aucun plafond, par défaut) |

`max_brightness` protège l’alimentation et les yeux : 100 % dans Home Assistant ne dépasse jamais ce plafond.

## Le démarrage

| Clé | Rôle |
|---|---|
| `splash` | l’écran de démarrage à la mise sous tension ; `false` pour s’en passer (oui par défaut) |
| `waiting_min_ms` | sans écran de démarrage, la durée minimale de l’écran d’attente, en millisecondes (3000 par défaut) |

## L’E1.31

| Clé | Rôle |
|---|---|
| `e131_universe` | le premier univers des flux de pixels (1 par défaut) : voir [Envoyer des pixels](../streaming/e131) |

## Les capabilities

Les fonctions matérielles optionnelles d’un afficheur, activées à la compilation dans la section `zilloscope:` du
YAML partagé :

```yaml
zilloscope:
  capabilities:
    sd: {}
    motion: {}
```

| Clé | Fonction |
|---|---|
| `clock` | une horloge temps réel sur pile |
| `light` | un capteur de luminosité |
| `motion` | un capteur de mouvement (accéléromètre, gyroscope) |
| `presence` | un capteur de présence |
| `sd` | une carte microSD |
| `speaker` | un haut-parleur |
| `mic` | le niveau sonore d’un micro |

Un effet qui exige une capability, ou une de ses options qui en a besoin, est refusé par `esphome config` sur un
afficheur qui ne l’a pas.

Une capability activée a aussi besoin, dans le YAML matériel, de sa **liaison** : le composant qui dit à l’afficheur
ce que le matériel mesure, par un composant ESPHome générique (n’importe quel capteur de luminosité, n’importe quelle
IMU…). Sans elle, la capability reste absente, et les effets qui l’exigent montrent leur écran « NO … ». Une liaison
sans sa capability activée est refusée par `esphome config`.

| Capability | Liaison | Prend |
|---|---|---|
| `clock` | `zilloscope_clock` | `time_id` : une source d’heure ESPHome d’une puce (PCF85063, PCF8563, DS1307…), qui garde l’heure sans le réseau |
| `light` | `zilloscope_light` | `sensor_id` : un capteur ESPHome en lux (BH1750, VEML7700, un capteur d’un autre appareil…) |
| `motion` | `zilloscope_motion` | `motion_id` : le composant motion d’ESPHome (QMI8658, BMI270, LSM6DS…, ses axes ramenés à ceux de l’afficheur par son propre `axis_map`) ; `tap_threshold` : la secousse qui fait une tape (0,5 g par défaut) |
| `presence` | `zilloscope_presence` | `binary_sensor_id` : un capteur binaire ESPHome, allumé tant que quelqu’un est là (la présence d’un radar : LD2410, LD2450… ; un PIR ; un capteur d’un autre appareil) |
| `sd` | `zilloscope_sd` | les broches d’un lecteur microSD en mode SDMMC, 1 ligne : `clk_pin`, `cmd_pin`, `d0_pin`, `d3_pin` (tenue haute) ; demande `zilloscope_web` |
| `speaker` | `zilloscope_speaker` | `media_player_id` : un lecteur multimédia ESPHome à haut-parleur (`media_player: platform: speaker`) ; `sounds` : pour chaque type de notification, un `file` (un id des `files:` du lecteur) ou une `url` |
| `mic` | `zilloscope_mic` | `sensor_id` : un capteur ESPHome en dBFS, d’ordinaire le `rms` d’un capteur `sound_level` sur un micro |

```yaml
zilloscope_light:
  sensor_id: room_lux
  present:  # facultatif : une entité de diagnostic, allumée tant que la capability est présente
    name: Light sensor present
```

### clock

Présente une fois que sa source d’heure a donné une heure valide : pas avec un oscillateur arrêté (pas de pile, ou une
pile morte), qu’ESPHome refuse de lire. L’afficheur démarre alors à l’heure sans le Wi-Fi ni Home Assistant ; quand
l’heure de Home Assistant arrive, les scènes continuent où elles en étaient. La source d’heure est lue au démarrage
(`esphome: on_boot:` avec son action `read_time`), et l’heure de Home Assistant y est écrite à chaque synchronisation
(`on_time_sync:` avec son action `write_time`), comme le fait le YAML du matériel de Megazillo.

L’**assistant de mise en place**, dans l’onglet **Setup** de la page de l’afficheur, vérifie la puce, sans rien
garder : en marche, ou arrêtée (sa pile ?), son heure, son écart avec l’heure du système à la dernière lecture (à la
seconde près : la puce compte en secondes entières), et l’heure du système, avec sa provenance (le réseau, ou la
puce). **Read it again** relit la puce ; si son écart dépasse une seconde, l’heure du système devient la sienne, puis
l’afficheur redemande celle de Home Assistant. **Write the time now** écrit l’heure du réseau dans la puce, ce qui
relance aussi un oscillateur arrêté ; refusé tant que l’heure du système n’est pas celle du réseau (jamais l’heure de
la puce réécrite en elle-même). L’écriture existe pour les puces `pcf85063`, `pcf8563`, `ds1307`, `bm8563` et
`rx8130`.

### light

Présente tant que son capteur a une valeur ; un capteur qui cesse d’envoyer peut être rendu absent au bout d’un temps
par son propre filtre `timeout:`. Avec une **courbe** (`curve`), l’éclairement règle la luminosité, et le nombre
Brightness de Home Assistant en devient le plafond : l’afficheur prend la plus basse des deux. Sans son capteur, le
nombre seul de nouveau.

```yaml
zilloscope:
  capabilities:
    light:
      curve:                 # par lux croissants, 8 points au plus
        - { lux: 0, brightness: 10% }
        - { lux: 50, brightness: 40% }
        - { lux: 500, brightness: 100% }
      smoothing: 10s         # l’éclairement moyenné sur ce temps (10s par défaut)
      hysteresis: 5%         # la luminosité ne bouge que pour autant (5% par défaut)
      floor: 5%              # jamais plus bas, sauf si le nombre l’est (0% par défaut)
```

Entre deux points, et dans le lissage, l’éclairement suit une échelle logarithmique, comme l’œil le voit.
L’hystérésis empêche un capteur bruité de faire vaciller l’afficheur ; placez le capteur là où l’afficheur ne
l’éclaire pas, sinon sa lumière le ferait baisser, puis remonter. Une dalle HUB75 perd ses nuances à faible
luminosité : un plancher (`floor`) les garde.

Plutôt que d’écrire la courbe, on peut l’**apprendre** avec l’assistant de mise en place, dans l’onglet **Setup** de
la page de l’afficheur. À la lumière du moment, régler au curseur la luminosité qui convient : l’afficheur la prend
aussitôt. Puis **Keep this point** : le point s’ajoute à la courbe, ou remplace celui d’une lumière proche (moins du
double ou de la moitié). Le dernier choix l’emporte : un point qui le contredit (plus sombre mais plus lumineux, plus
clair mais moins lumineux) s’en va. Deux points au moins (une pièce sombre, une pièce claire), puis **Apply** ; une
autre fois, à une autre heure, l’assistant repart de la courbe en service pour en ajouter. Mettre le nombre
« Brightness » de Home Assistant à 100 % pendant la séance : il reste le plafond.

Les points appris remplacent ceux du YAML ; le lissage, l’hystérésis et le plancher restent ceux du YAML (10 s, 5 % et
0 % sans courbe). L’afficheur les garde (sa NVS) ; pour les garder aussi après un effacement de la flash, recopier la
ligne que donne la page dans la liaison :

```yaml
zilloscope_light:
  sensor_id: room_lux
  calibration: { points: "3:8,120:35,800:80" }
  setup_state:  # facultatif : d’où vient le réglage (set 2026-12-07, from YAML, not set)
    name: Light setup
```

### motion

Présente tant que son IMU donne des mesures. Les effets qui s’inclinent prennent son accélération ; un coup sur le cadre
est une **tape**, que l’appareil voit comme une secousse qui s’écarte de la gravité moyenne de plus de `tap_threshold`.
Ce que fait une tape est partagé :

```yaml
zilloscope:
  capabilities:
    motion:
      on_tap: next_effect   # dans le mode effects (facultatif : sans lui, une tape ne fait rien)
```

Un effet qui se sert de la capability motion (`marbles` de Megazillo) prend les tapes pour lui : tant qu’il tourne,
`on_tap` attend un autre effet.

Les axes de l’afficheur sont ceux d’un téléphone : x vers la droite de l’image, y vers son haut, z hors de l’image vers
celui qui la regarde ; la mesure est celle de l’accéléromètre, (0, 1, 0) pour un afficheur debout, (0, 0, 1) pour un
afficheur posé à plat, face en haut. L’`axis_map` du composant motion ramène les axes de l’IMU à ceux-ci, d’après la
place de la carte derrière les dalles.

L’`update_interval` du composant motion règle la fréquence de lecture de l’IMU ; une tape n’est vue que si une mesure
tombe dedans : le garder à un pas d’affichage (33 ms) ou presque. La secousse qui fait une tape dépend du cadre : monter
`tap_threshold` si l’afficheur change d’effet tout seul (une porte qui claque, des pas), le baisser si un coup n’est
pas vu.

Plus simple : l’**assistant de mise en place**, dans l’onglet **Setup** de la page de l’afficheur. Il règle les deux
d’un coup, en trois étapes que l’afficheur montre aussi :

1. l’afficheur droit et immobile pendant 2 s : la petite pente du meuble devient le zéro ;
2. l’afficheur penché un peu vers la droite, immobile : le sens de son axe x (une pente de moins de 5° ne compte pas) ;
3. trois tapes sur le cadre : le seuil, à mi-chemin entre le bruit au repos et la plus faible des tapes.

Il en tire une rotation, qui corrige une carte montée de travers ou à l’envers, par-dessus l’`axis_map`, et le seuil
des tapes, qui remplace `tap_threshold`. L’afficheur les garde (sa NVS) ; pour les garder aussi après un effacement de
la flash, recopier la ligne que donne la page dans la liaison :

```yaml
zilloscope_motion:
  motion_id: imu
  calibration: { rotation: "0.99985,-0.01745,0.00000,0.01745,0.99985,0.00000,0.00000,0.00000,1.00000", tap_threshold: 0.31 }
  setup_state:  # facultatif : d’où vient le réglage (set 2026-12-07, from YAML, not set)
    name: Motion setup
```

### presence

Présente une fois que son capteur binaire a un état. Avec une **règle**, l’afficheur s’éteint au bout d’un temps sans
personne, et se rallume dès que quelqu’un revient :

```yaml
zilloscope:
  capabilities:
    presence:
      when_absent:
        after: 10min         # sans personne aussi longtemps (1 s au moins)
        action: screen_off   # la seule action pour l’instant
```

Cette extinction est celle de la règle, à part de l’interrupteur **Display** de Home Assistant, qui reste allumé :
quelqu’un qui revient ne rallume jamais un afficheur éteint à la main, et l’allumer pendant l’extinction le rallume,
l’absence comptée de nouveau à partir de là. Sans son capteur, pas de règle : l’afficheur allumé. Les cartes et la page
du simulateur le montrent éteint, comme l’afficheur.

L’**assistant de mise en place**, dans l’onglet **Setup** de la page de l’afficheur, montre l’état du capteur en
direct, pour le vérifier : sortir de la pièce, puis revenir, et il dit quand il a vu les deux. Rien ne s’éteint pendant
la séance. Son curseur règle le délai d’extinction, en minutes (0 : jamais) ; ce délai remplace le `when_absent: after`
du YAML, qui reste la valeur par défaut. L’afficheur le garde (sa NVS) ; pour le garder aussi après un effacement de
la flash, recopier la ligne que donne la page dans la liaison (en secondes, ou une durée comme `5min`) :

```yaml
zilloscope_presence:
  binary_sensor_id: room_presence
  calibration: { after: 300 }
  setup_state:  # facultatif : d’où vient le réglage (set 2026-12-07, from YAML, not set)
    name: Presence setup
```

### sd

Présente tant qu’une carte est insérée : l’afficheur la cherche toutes les 2 s, et ne la formate jamais (une carte
formatée sur un ordinateur en FAT32 ; l’exFAT, courant sur les cartes de 64 Go et plus, n’est pas lu). ESPHome n’a pas
de composant pour les cartes mémoire : `zilloscope_sd` pilote la carte lui-même, dans une tâche à part, pour que
l’enregistrement d’une image ne ralentisse jamais l’afficheur. Ses images sont celles de la
[page web](web-page#les-images-gardees-sur-l-afficheur), à côté de celles de la flash.

L’**assistant de mise en place**, dans l’onglet **Setup** de la page de l’afficheur, vérifie la carte, sans rien
garder : absente, montée, ou présente mais illisible (pas en FAT32), son système de fichiers, sa taille et sa place
libre. **Write and read a witness file** écrit un fichier témoin de 256 ko, le relit, le compare et le supprime, et
donne les débits. **Eject** démonte la carte proprement, avant de la retirer : elle sort de la liste des volumes, et
l’afficheur ne la remonte pas tant qu’elle n’a pas été retirée puis remise. Il ne la formate jamais.

### speaker

Présente une fois son lecteur multimédia dans le firmware. Ce lecteur est aussi celui de Home Assistant : musique,
annonces et synthèse vocale, par ESPHome seul. Avec la capability, une notification joue son son en s’affichant, comme
une annonce (la musique en cours baisse pendant ce temps) :

```yaml
zilloscope:
  capabilities:
    speaker:
      notifications: [warning, alert]               # les types qui sonnent (par défaut : les quatre)
      quiet_hours: { from: "22:00", to: "08:00" }  # aucun son alors (facultatif ; peut passer minuit)
```

Ce que joue chaque type est propre à l’appareil, dans son YAML du matériel : un fichier intégré au firmware, ou une URL
que le lecteur télécharge (le dossier `/local/` de Home Assistant, par exemple). Un type sans son reste muet. Le volume
est celui du lecteur, réglé depuis Home Assistant.

```yaml
zilloscope_speaker:
  media_player_id: speaker_player
  sounds:
    alert: { file: sound_alert }   # un id des files: du lecteur
    info: { url: http://homeassistant.local:8123/local/zilloscope/info.flac }
```

Le YAML du matériel de Megazillo a toute la chaîne (codec, haut-parleur, lecteur, trois carillons courts, l’ampli coupé
quand rien ne joue). Deux leçons tirées de la carte, à garder pour une autre :

- un ampli allumé au démarrage du lecteur met un instant à s’éveiller : un fichier intégré au firmware démarre aussitôt,
  il doit donc commencer par environ 0,4 s de silence (une URL a d’abord son téléchargement) ;
- avec un codec ES8311, le volume du lecteur va droit dans son registre, où 75 % vaut 0 dB et au-delà un gain numérique
  qui écrête : `volume_min: 0.55` et `volume_max: 0.75` gardent le 0-100 % de Home Assistant entre -26 et 0 dB. Un son sur la carte mémoire ne se joue pas encore : le lecteur d’ESPHome ne lit que les fichiers
intégrés et les URL.

L’**assistant de mise en place**, dans l’onglet **Setup** de la page de l’afficheur, fait essayer le son de chaque type
de notification qui sonne (un bouton chacun, même pendant les heures calmes), et règle au curseur le **volume des
carillons**, les essais suivant le curseur. Ce volume ne vaut que pour eux : le volume du lecteur reste celui de Home
Assistant. Le lecteur prend ce volume d’annonce quand rien d’autre ne joue ; par-dessus une musique, un carillon garde
le volume de la musique, qu’il baisse le temps de sonner. Sans réglage, les carillons sonnent au volume d’annonce du
lecteur (son `announcement_volume`, sinon son volume). L’afficheur garde le volume (sa NVS) ; pour le garder aussi après
un effacement de la flash, recopier la ligne que donne la page dans la liaison :

```yaml
zilloscope_speaker:
  media_player_id: speaker_player
  calibration: { volume: 40 }
  setup_state:  # facultatif : d’où vient le réglage (set 2026-12-07, from YAML, not set)
    name: Speaker setup
```

### mic

Présente tant que son capteur a une valeur : le niveau sonore de la pièce, en dBFS (0 est le plus fort que le micro
accepte, plus bas est négatif : vers -70 dans une pièce calme). Il sert aux effets qui réagissent au son : aucune règle
du YAML partagé ne s’en sert, et les miroirs (la carte, la page du simulateur) ne le reçoivent pas, si bien qu’un tel
effet y montre sa propre image.

La liaison prend n’importe quel capteur en dBFS. Le capteur `sound_level` d’ESPHome mesure un micro sur une fenêtre de
50 ms ou plus ; 100 ms donne aux effets dix valeurs par seconde. Garder ce capteur `internal` et donner à Home
Assistant une copie plus lente :

```yaml
sensor:
  - platform: sound_level
    passive: false               # garde le micro en marche
    measurement_duration: 100ms
    microphone: board_microphone
    rms:
      id: room_sound
      internal: true
  - platform: copy
    source_id: room_sound
    name: Sound Level
    filters:
      - throttle_average: 5s

zilloscope_mic:
  sensor_id: room_sound
```

Sur une carte qui a aussi un haut-parleur (celle de Megazillo : un ES7210 pour les micros, un ES8311 pour le
haut-parleur, sur un même bus I2S), `full_duplex: true` sur le bus `i2s_audio` laisse le micro écouter pendant que le
haut-parleur joue ; tous deux prennent alors la même fréquence et la même taille d’échantillon.

Les effets reçoivent aussi le niveau **ramené entre 0 et 1**, entre le calme de la pièce (0) et un bruit fort (1) :
-60 et -20 dBFS par défaut. L’**assistant de mise en place**, dans l’onglet **Setup** de la page de l’afficheur, mesure
les vrais, en deux étapes que l’afficheur montre aussi :

1. le silence pendant 5 s : le plancher, la moyenne du niveau ;
2. un bruit fort (frapper dans les mains, parler fort) : le plafond, le niveau le plus fort, au moins 10 dB au-dessus
   du plancher.

L’afficheur les garde (sa NVS) ; pour les garder aussi après un effacement de la flash, recopier la ligne que donne la
page dans la liaison :

```yaml
zilloscope_mic:
  sensor_id: room_sound
  calibration: { floor: -58.5, ceiling: -18.0 }
  setup_state:  # facultatif : d’où vient le réglage (set 2026-12-07, from YAML, not set)
    name: Mic setup
```

### Dans le simulateur

La carte **Capabilities** de sa page a une case par capability que le YAML active (présente ou non), un curseur de
lux pour la capability light et une case « someone there » pour la capability presence, ainsi
que deux angles (**roll**, l’afficheur tourné dans le sens des aiguilles d’une montre ; **lean**, penché en arrière)
et un bouton **tap** pour la capability motion, et un curseur de niveau sonore (dBFS)
pour la capability mic. Avec la capability speaker
présente, une notification qui sonne joue un bref son dans la page (une fois la page cliquée : règle du navigateur) et
écrit `sound:` dans le journal du simulateur. Elles partent absentes.

## Après un changement

1. [Mettez à jour](../firmware/update) l’afficheur.
2. Copiez le nouveau module de la carte dans Home Assistant : un changement des écrans, des modes, des effets ou
   de leurs réglages change l’empreinte de la configuration, et la carte dirait sinon « built from another
   configuration ».

Les nouveaux écrans, les nouveaux effets et les nouvelles vues relèvent du guide développeur : voir
[Modes, effets et écrans personnalisés](/fr/dev/custom/choose).
