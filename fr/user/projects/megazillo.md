# Megazillo

Megazillo est un afficheur mural de 192 × 64 pixels, fait de six dalles de LED HUB75, pour Home Assistant. C’est
l’afficheur de référence de ce site : les images de tous les guides viennent de lui.

![Le coucher de soleil de Megazillo](/media/megazillo/effects/sunset.webp)

| | |
|---|---|
| **Créateur** | DrZoid |
| **Écran** | 192 × 64 pixels (12 288 LED), 480 × 160 mm |
| **LED** | six dalles HUB75 de 64 × 32 au pas de 2,5 mm |
| **Carte** | Waveshare ESP32-S3-RGB-Matrix (ESP32-S3, 32 Mo de flash, 16 Mo de PSRAM octale) |
| **Boîtier** | 502 × 182 × 48 mm, imprimé en 3D, accroché au mur par deux trous de serrure |
| **Alimentation** | 5 V pris sur l’alimentation d’un PC, environ 40 W au pire |
| **Matériel et boîtier** | [docteurzoidberg/megazillo](https://github.com/docteurzoidberg/megazillo) |
| **Firmware** | [zilloscope-sdk, `projects/megazillo/`](https://github.com/docteurzoidberg/zilloscope-sdk/tree/main/projects/megazillo) |

## Son histoire

::: info À compléter
L’histoire de l’afficheur, racontée par son créateur.
:::

## Le matériel

Les six dalles forment trois colonnes sur deux rangées. La carte est placée derrière la dalle en haut à droite, et
une seule chaîne de nappes relie les dalles, en serpentin :

```
  haut gauche ◄── haut milieu ◄── haut droite ◄── carte
       │
       ▼
  bas gauche  ──► bas milieu  ──► bas droite
```

La rangée du bas est montée à l’envers. Ainsi, chaque nappe va d’une dalle à sa voisine, et des nappes courtes
suffisent. Le firmware remet l’image à l’endroit.

Deux particularités de ces dalles sont réglées dans le YAML de l’appareil :

- le vert et le bleu y sont échangés (ordre RBG) : les broches du vert et du bleu le sont aussi ;
- l’horloge HUB75 est à 16 MHz, soit 77 rafraîchissements par seconde. À 20 MHz, les effets les plus lourds
  laissaient les dalles noires jusqu’au redémarrage.

La carte apporte aussi des fonctions que Megazillo utilise :

| Fonction | Ce que Megazillo en fait |
|---|---|
| **Horloge sauvegardée** (puce RTC) | l’heure juste dès le démarrage, avant le réseau, quand sa pile est en place |
| **Carte microSD** | de la place pour les images de la page de l’afficheur |
| **Capteur de mouvement** (IMU) | les billes de l’effet `marbles` roulent quand on penche l’afficheur ; une tape sur le cadre passe à l’effet suivant |
| **Haut-parleur** | un son pour les notifications d’avertissement et d’alerte, sauf entre 22 h et 8 h |
| **Microphones** | le niveau sonore de la pièce, pour les effets et pour Home Assistant |

## Le boîtier

![Megazillo accroché au mur : cadre kaki, façade fumée](https://raw.githubusercontent.com/docteurzoidberg/megazillo/main/docs/images/render-hero.webp)

Le boîtier est imprimé en 3D sur une Snapmaker U1, dans un style rétro militaire :

- un cadre en PETG kaki, en quatre pièces assemblées par des languettes et des clés en queue d’aronde, sans aucune
  vis visible en façade ;
- une façade en acrylique fumé, posée contre les LED ;
- les dalles vissées sur un fond en PETG noir, en trois pièces, lui-même vissé au cadre ;
- l’entrée de l’alimentation sur le flanc droit, une embase LP-16 à quatre pôles.

Il a été conçu dans Fusion. Sa description technique (cotes, pièces, montage) et les fichiers d’impression sont
dans le [dépôt de Megazillo](https://github.com/docteurzoidberg/megazillo).

La [maquette 3D du boîtier](https://docteurzoidberg.github.io/megazillo/?lang=fr) se regarde dans le navigateur,
assemblée ou éclatée, chaque pièce nommée.

![Vue éclatée du boîtier, depuis l’arrière](https://raw.githubusercontent.com/docteurzoidberg/megazillo/main/docs/images/render-exploded.webp)

*Rendus Blender du design Fusion : « Megazillo » par DrZoid,
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr), tirés du
[dépôt de Megazillo](https://github.com/docteurzoidberg/megazillo).*

## L’alimentation

Megazillo prend son 5 V sur deux câbles Molex de l’alimentation d’un PC, par l’embase LP-16. Un fusible protège
chaque paire de fils, puis deux borniers WAGO répartissent le courant en étoile : trois câbles en Y vers les dalles,
deux dalles par câble, et un vers la carte. Il consomme environ 40 W au pire. Son YAML plafonne la luminosité à
60 % (`max_brightness`), et le pourcentage réglé dans Home Assistant s’applique à ce plafond.

## Ses écrans

| L’horloge | La météo |
|---|---|
| ![L’horloge](/media/megazillo/views/clock.webp) | ![La météo](/media/megazillo/views/weather.webp) |

| Le démarrage | Une mise à jour |
|---|---|
| ![Le titre qui tombe au démarrage](/media/megazillo/screens/splash.webp) | ![La mise à jour par le réseau](/media/megazillo/screens/ota.webp) |

Les modes de Megazillo sont l’horloge (`clock`, au démarrage), la météo (`weather`), les effets (`effects`) et le
dessin (`paint`). Les modes communs à tous les afficheurs sont décrits dans [Les modes](/fr/user/customize/modes).

## Ses effets

Megazillo a 26 effets, tirés de 13 types d’effets. Un même type donne plusieurs effets avec des options
différentes : `sunset` donne par exemple un coucher de soleil derrière une ville, au-dessus de la mer, ou un soleil
qui se couche et se lève en boucle.

| Feu | Aurore | Distorsion |
|---|---|---|
| ![Feu](/media/megazillo/effects/fire.webp) | ![Aurore](/media/megazillo/effects/aurora.webp) | ![Distorsion](/media/megazillo/effects/warp.webp) |

| Plasma | Matrice | Neige |
|---|---|---|
| ![Plasma](/media/megazillo/effects/plasma.webp) | ![Matrice](/media/megazillo/effects/matrix.webp) | ![Neige](/media/megazillo/effects/snow.webp) |

| Type | Effets |
|---|---|
| `fire` | `fire`, `fire_fine`, `fire_coarse` |
| `bubbles` | `bubbles` |
| `aquarium` | `aquarium`, `aquarium_full` |
| `snow` | `snow` |
| `crystals` | `crystals` |
| `matrix` | `matrix`, `matrix_origin` |
| `trees` | `trees` |
| `aliens` | `aliens` |
| `aurora` | `aurora` |
| `warp` | `warp`, `hyperspace`, `warp_tunnel`, `warp_rainbow` |
| `sunset` | `sunset`, `sunset_cycle`, `sunset_city`, `sunset_sea`, `sunset_all` |
| `plasma` | `plasma`, `plasma_lava`, `plasma_neon` |
| `marbles` | `marbles` |

Choisir, ajouter ou régler un effet : [Les effets](/fr/user/customize/effects).
