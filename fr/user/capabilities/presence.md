# La présence

La capability `presence` éteint l’écran quand personne n’est là, et le rallume quand quelqu’un revient.

## Au quotidien

Avec une **règle** dans le YAML partagé, l’afficheur s’éteint au bout d’un temps sans personne, et se rallume dès
que quelqu’un revient :

```yaml
zilloscope:
  capabilities:
    presence:
      when_absent:
        after: 10min         # sans personne aussi longtemps (1 s au moins)
        action: screen_off   # la seule action pour l’instant
```

Cette extinction est celle de la règle, à part de l’interrupteur **Display** de Home Assistant, qui reste allumé :

- quelqu’un qui revient ne rallume jamais un afficheur éteint à la main ;
- allumer l’interrupteur pendant l’extinction rallume l’afficheur, et l’absence se compte de nouveau à partir de là.

La capability est **présente** une fois que son capteur a un état. Sans lui, pas de règle : l’afficheur reste
allumé. Les cartes de Home Assistant et la page du simulateur montrent l’afficheur éteint quand la règle l’éteint.

## La liaison

Dans le YAML du matériel, la liaison prend `binary_sensor_id` : n’importe quel capteur binaire ESPHome, allumé tant
que quelqu’un est là (la présence d’un radar : LD2410, LD2450, LD6004… ; un PIR ; un capteur d’un autre appareil ; un
capteur de Home Assistant).

```yaml
zilloscope_presence:
  binary_sensor_id: room_presence
```

## L’assistant

L’assistant **PRESENCE**, dans l’onglet [Setup](../web/setup) de la page de l’afficheur, montre l’état du capteur en
direct, pour le vérifier : sortez de la pièce, puis revenez, et il dit quand il a vu les deux. Rien ne s’éteint
pendant la séance.

Son curseur règle le délai d’extinction, en minutes (0 : jamais) ; ce délai remplace le `when_absent: after` du YAML,
qui reste la valeur par défaut. L’afficheur le garde ; pour le garder aussi après un effacement de la flash, recopiez
dans la liaison la ligne que donne la page (en secondes, ou une durée comme `5min`) :

```yaml
zilloscope_presence:
  binary_sensor_id: room_presence
  calibration: { after: 300 }
  setup_state:  # facultatif : d’où vient le réglage (set 2026-12-07, from YAML, not set)
    name: Presence setup
```
