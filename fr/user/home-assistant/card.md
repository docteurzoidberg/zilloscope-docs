# La carte

La carte `zilloscope-card` montre un afficheur dans un tableau de bord de Home Assistant, en direct, avec ses LED.
Elle ne reçoit pas d’images : elle lit l’état publié par l’afficheur (l’entité `…_display_state`) et fait tourner
le même code que lui. Elle dessine donc les mêmes pixels, au même moment, sans charger le réseau.

Une seule carte sert pour tous les afficheurs. Elle charge, pour chacun, un module propre à son projet
(`megazillo.js`, `zillominee.js`) : ses écrans, ses effets, son allure.

## Installer la carte

La carte tient en deux sortes de fichiers, à copier dans le dossier `/config/www/zilloscope/` de Home Assistant :

| Fichier | Rôle |
|---|---|
| `zilloscope-card.js` | la carte elle-même, la même pour tous les afficheurs |
| `<projet>.js` | le module d’un afficheur : `megazillo.js`, `zillominee.js` |

Ces fichiers se construisent depuis le dépôt, dans `build/card/` : voir
[La carte, côté outils](/fr/dev/tools/card) dans le guide développeur.

Déclarez ensuite la carte comme ressource du tableau de bord :

1. Ouvrez **Paramètres → Tableaux de bord**, puis le menu **⋮ → Ressources**. Le menu n’apparaît qu’avec le
   **mode avancé**, à activer dans votre profil.
2. **Ajouter une ressource** : l’URL `/local/zilloscope/zilloscope-card.js?v=1`, de type **Module JavaScript**.
3. Rechargez la page du navigateur.

Quand `zilloscope-card.js` change, augmentez le numéro de version de la ressource (`?v=2`, puis `?v=3`…), sinon les
navigateurs gardent l’ancienne carte. Un module `<projet>.js` n’en a pas besoin : la carte le charge avec
l’empreinte de la configuration de l’afficheur.

## Ajouter la carte à un tableau de bord

Dans l’éditeur du tableau de bord, la carte s’appelle **Zilloscope display**. En YAML, seul l’afficheur est
obligatoire :

```yaml
type: custom:zilloscope-card
device: Megazillo
```

`device` est le nom de l’appareil dans Home Assistant (ou son identifiant). À la place, `entity` peut donner
directement son entité d’état : `sensor.megazillo_display_state`.

## Les options

| Option | Par défaut | Rôle |
|---|---|---|
| `device` | — | l’appareil, par son nom ou son identifiant |
| `entity` | — | à la place de `device` : l’entité `…_display_state` de l’afficheur |
| `notification_entity` | déduite de `entity` | l’entité `…_display_notification`, si son nom ne suit pas celui de `entity` |
| `led` | l’allure du projet | l’allure des LED : un préréglage et des réglages, voir plus bas |
| `frame` | `true` | le boîtier autour des LED |
| `frame_color` | — | la couleur du boîtier, en `#rrggbb` |
| `delay` | `500` | le retard minimal de l’affichage sur l’afficheur, en millisecondes ; la carte l’augmente toute seule si l’afficheur est en retard |
| `controls` | `false` | des boutons pour les services de l’afficheur, pour faire des essais |
| `services` | — | le nom ESPHome de l’afficheur pour ces boutons, si la carte ne le trouve pas seule |
| `relay` | — | l’adresse du relais de l’add-on, pour voir aussi les flux de pixels (voir plus bas) |
| `simulator` | — | pour les développeurs : la page d’un simulateur, dont le banc de test s’ouvre dans la carte |

## L’allure des LED

`led` part d’un préréglage et peut en changer chaque réglage :

```yaml
type: custom:zilloscope-card
device: Megazillo
led:
  preset: panel
  glow: 0.6
```

| Préréglage | Allure |
|---|---|
| `panel` | des dalles HUB75 derrière un acrylique fumé, comme Megazillo : LED carrées aux coins arrondis, noir entre elles, un léger halo |
| `diffuser` | des LED derrière une grille noire et des diffuseurs blancs, comme la Zillominee : chaque case éclairée de façon égale |

| Réglage | Valeurs | Rôle |
|---|---|---|
| `shape` | `square`, `round` | la forme de chaque LED |
| `size` | 0,3 à 1 | la taille de chaque LED, rapportée au pas de la grille |
| `grid` | `#rrggbb` | la couleur de la grille entre les LED |
| `surface` | `#rrggbb` | la couleur d’une case éteinte |
| `glow` | 0 à 1 | le halo autour des LED allumées |
| `smoke` | 0 à 1 | l’acrylique fumé par-dessus |

## Les flux de pixels

Un flux de pixels (E1.31) vient de l’extérieur : la carte ne peut pas calculer ses images. Avec l’option `relay`,
elle les reçoit du relais de l’add-on Zilloscope Cast :

```yaml
type: custom:zilloscope-card
device: Megazillo
relay: ws://homeassistant.local:8771/ws/megazillo
```

Le dernier élément de l’adresse est le nom de l’afficheur dans les options de l’add-on, en minuscules, les
espaces et la ponctuation remplacés par `_` : « Megazillo Sim » donne `megazillo_sim`. Sans `relay`, la carte
montre un écran qui annonce le flux. Voir [L’add-on Cast](./cast-addon).

![L’écran de la carte pendant un flux de pixels, sans relais](/media/megazillo/screens/stream-remote.webp)

Une page de Home Assistant servie en HTTPS refuse une adresse `ws://` : ouvrez alors le tableau de bord par
l’adresse HTTP locale de Home Assistant.

## Ce que la carte peut afficher

| Ce qu’on voit | Pourquoi |
|---|---|
| l’écran **hors ligne** de l’afficheur, avec l’heure depuis laquelle il l’est | l’appareil est indisponible dans Home Assistant |
| `waiting for the device's display state` | l’afficheur n’a pas encore publié son état |
| `… was built from another configuration or code than the device` | le module `<projet>.js` copié dans Home Assistant ne correspond pas au firmware de l’afficheur : copiez le module construit avec le même code |
| `… not found` | l’appareil ou l’entité de l’option `device` ou `entity` n’existe pas |

![L’écran hors ligne de Megazillo, dans la carte](/media/megazillo/screens/offline.webp)
