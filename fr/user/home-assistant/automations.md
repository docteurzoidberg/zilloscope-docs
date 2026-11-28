# Automatisations

Quelques automatisations à copier, pour Megazillo. Elles se collent dans **Paramètres → Automatisations et scènes →
Créer une automatisation**, menu **⋮ → Modifier en YAML**.

Les entités de la maison (`binary_sensor.doorbell`, `sensor.washing_machine_power`…) sont des exemples :
remplacez-les par les vôtres. Pour un autre afficheur, remplacez `megazillo` dans le nom des services et des
entités par le sien.

## La sonnette

Une notification quand on sonne. L’écran est allumé d’abord : écran éteint, la notification passerait sans être
vue.

```yaml
alias: Sonnette sur Megazillo
triggers:
  - trigger: state
    entity_id: binary_sensor.doorbell
    to: "on"
actions:
  - action: switch.turn_on
    target:
      entity_id: switch.megazillo_display
  - action: esphome.megazillo_notify
    data:
      type: 0
      content: "DING DONG ! QUELQU'UN SONNE"
```

![La notification de la sonnette sur Megazillo](/media/megazillo/notifications/doorbell-fr.webp)

## La fin du lave-linge

Le lave-linge a fini quand sa prise mesure moins de 5 W pendant 3 minutes. Le déclencheur `numeric_state` ne part
qu’au passage sous le seuil : la notification n’est pas répétée tant que la machine reste à l’arrêt.

```yaml
alias: Fin du lave-linge
triggers:
  - trigger: numeric_state
    entity_id: sensor.washing_machine_power
    below: 5
    for: "00:03:00"
actions:
  - action: esphome.megazillo_notify_timed
    data:
      type: 1
      content: "LINGE PRET"
      timeout: 10
```

Avec `notify_timed`, le texte reste 10 secondes au lieu de 4.

## La météo du matin

Le mode `weather` de 7 h à 9 h, puis l’horloge. Les deux déclencheurs portent un `id`, que l’action lit pour choisir
le mode.

```yaml
alias: Météo du matin
triggers:
  - trigger: time
    at: "07:00:00"
    id: weather
  - trigger: time
    at: "09:00:00"
    id: clock
actions:
  - action: esphome.megazillo_mode
    data:
      name: "{{ trigger.id }}"
```

![La vue météo de Megazillo](/media/megazillo/views/weather.webp)

## Un effet le soir

Au coucher du soleil, l’effet `sunset` et une luminosité plus douce.

```yaml
alias: Coucher de soleil sur Megazillo
triggers:
  - trigger: sun
    event: sunset
actions:
  - action: esphome.megazillo_start_effect
    data:
      name: sunset
  - action: number.set_value
    target:
      entity_id: number.megazillo_brightness
    data:
      value: 30
```

![L’effet sunset sur Megazillo](/media/megazillo/effects/sunset.webp)

## L’écran éteint la nuit

L’écran s’éteint à 23 h 30 et se rallume à 7 h. L’afficheur continue de tourner : au matin, il montre l’heure du
moment.

```yaml
alias: Megazillo la nuit
triggers:
  - trigger: time
    at: "23:30:00"
    id: night
  - trigger: time
    at: "07:00:00"
    id: morning
actions:
  - if:
      - condition: trigger
        id: night
    then:
      - action: switch.turn_off
        target:
          entity_id: switch.megazillo_display
    else:
      - action: switch.turn_on
        target:
          entity_id: switch.megazillo_display
```

## Une valeur de la maison

Le texte d’une notification peut venir d’un modèle (template) : ici la température dehors, toutes les heures.

```yaml
alias: Température dehors
triggers:
  - trigger: time_pattern
    minutes: 0
conditions:
  - condition: template
    value_template: "{{ has_value('sensor.outdoor_temperature') }}"
actions:
  - action: esphome.megazillo_notify
    data:
      type: 4
      content: "{{ states('sensor.outdoor_temperature') | float | round | int }}°C"
```

La condition évite d’afficher une valeur absente, quand le capteur est indisponible. Le type `text` montre la valeur
seule, sans bandeau ; un texte court, comme « 21°C », reste 4 secondes à l’écran.

## Pour aller plus loin

- [Les services](./services), avec leurs arguments et les cas où ils sont refusés ;
- [Les entités](./entities), pour les déclencheurs et les conditions sur le mode ou l’effet ;
- [Les notifications](./notifications), pour leur durée et leur file d’attente.
