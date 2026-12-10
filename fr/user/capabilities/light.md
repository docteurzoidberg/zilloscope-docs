# La luminosité automatique

La capability `light` règle la luminosité de l’afficheur d’après la lumière de la pièce, mesurée par un capteur.

## Au quotidien

L’afficheur baisse dans le noir et monte au grand jour. Le nombre **Brightness** de Home Assistant en devient le
plafond : l’afficheur prend la plus basse des deux. Sans son capteur, le nombre seul de nouveau.

La capability est **présente** tant que son capteur a une valeur ; un capteur qui cesse d’envoyer peut être rendu
absent au bout d’un temps par son propre filtre `timeout:`.

## La courbe

Dans le YAML partagé, une **courbe** dit quelle luminosité donner à quel éclairement :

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
L’hystérésis empêche un capteur bruité de faire vaciller l’afficheur. Une dalle HUB75 perd ses nuances à faible
luminosité : un plancher (`floor`) les garde.

Placez le capteur là où l’afficheur ne l’éclaire pas, sinon sa lumière le ferait baisser, puis remonter.

## La liaison

Dans le YAML du matériel, la liaison prend `sensor_id` : n’importe quel capteur ESPHome en lux (BH1750, VEML7700,
TSL2591, un capteur d’un autre appareil, un capteur de Home Assistant…).

```yaml
zilloscope_light:
  sensor_id: room_lux
```

## Apprendre la courbe

Plutôt que d’écrire la courbe, on peut l’**apprendre** avec l’assistant **LIGHT**, dans l’onglet
[Setup](../web/setup) de la page de l’afficheur. Mettez le nombre **Brightness** de Home Assistant à 100 % pendant la
séance : il reste le plafond.

1. À la lumière du moment, réglez au curseur la luminosité qui convient : l’afficheur la prend aussitôt.
2. **Keep this point** : le point s’ajoute à la courbe, ou remplace celui d’une lumière proche (moins du double ou de
   la moitié). Le dernier choix l’emporte : un point qui le contredit (plus sombre mais plus lumineux, plus clair mais
   moins lumineux) s’en va.
3. Deux points au moins (une pièce sombre, une pièce claire), puis **Apply**.

Une autre fois, à une autre heure, l’assistant repart de la courbe en service pour en ajouter. Les points appris
remplacent ceux du YAML ; le lissage, l’hystérésis et le plancher restent ceux du YAML (10 s, 5 % et 0 % sans
courbe).

L’afficheur garde les points ; pour les garder aussi après un effacement de la flash, recopiez dans la liaison la
ligne que donne la page :

```yaml
zilloscope_light:
  sensor_id: room_lux
  calibration: { points: "3:8,120:35,800:80" }
  setup_state:  # facultatif : d’où vient le réglage (set 2026-12-07, from YAML, not set)
    name: Light setup
```
