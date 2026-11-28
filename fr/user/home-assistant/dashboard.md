# Le tableau de bord

Un tableau de bord rassemble la carte de l’afficheur et ses commandes : l’écran et la luminosité, une notification
à envoyer, les modes et les effets. Cette page en donne un complet pour Megazillo, à coller tel quel puis à
adapter.

## Le tableau de Megazillo

Il tient en une vue à sections :

| Section | Contenu |
|---|---|
| en haut, sur toute la largeur | la carte de l’afficheur |
| Afficheur | l’interrupteur de l’écran, la luminosité |
| Notification | le type, le texte, le bouton d’envoi |
| Modes | le mode courant, un bouton par mode |
| Effets | l’effet courant, un bouton par effet, un bouton pour arrêter |

Pour l’installer :

1. **Paramètres → Tableaux de bord → Ajouter un tableau de bord**, en partant d’un tableau vide.
2. Ouvrez-le, puis **⋮ → Modifier le tableau de bord → ⋮ → Éditeur de configuration**.
3. Remplacez tout le contenu par ce YAML, puis enregistrez.

```yaml
title: Megazillo
views:
  - title: Megazillo
    path: megazillo
    type: sections
    max_columns: 3
    sections:
      - type: grid
        column_span: 3
        cards:
          - type: custom:zilloscope-card
            device: Megazillo
            frame: false
      - type: grid
        cards:
          - type: heading
            heading: Afficheur
            icon: mdi:led-strip-variant
          - type: entities
            entities:
              - entity: switch.megazillo_display
                name: Écran
              - entity: number.megazillo_brightness
                name: Luminosité
          - type: heading
            heading: Notification
            icon: mdi:message-text-outline
          - type: entities
            entities:
              - entity: select.megazillo_notification_type
                name: Type
              - entity: text.megazillo_notification_text
                name: Texte
              - entity: button.megazillo_send_notification
                name: Envoyer
      - type: grid
        cards:
          - type: heading
            heading: Modes
            icon: mdi:view-carousel
          - type: tile
            entity: sensor.megazillo_current_display_mode
            name: Mode
          - type: button
            name: Horloge
            icon: mdi:clock-outline
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_mode
              data:
                name: clock
          - type: button
            name: Météo
            icon: mdi:weather-partly-cloudy
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_mode
              data:
                name: weather
          - type: button
            name: Effets
            icon: mdi:auto-fix
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_mode
              data:
                name: effects
      - type: grid
        cards:
          - type: heading
            heading: Effets
            icon: mdi:auto-fix
          - type: tile
            entity: sensor.megazillo_current_display_effect
            name: Effet
          - type: button
            name: fire
            icon: mdi:fire
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: fire
          - type: button
            name: aurora
            icon: mdi:weather-night
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: aurora
          - type: button
            name: plasma
            icon: mdi:blur
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: plasma
          - type: button
            name: Arrêter
            icon: mdi:stop-circle-outline
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_stop_effect
```

## L’adapter

| Pour… | Changez… |
|---|---|
| un autre afficheur | `device:` de la carte, le préfixe des entités (`megazillo_`) et celui des services (`esphome.megazillo_`) : voir [Ajouter l’appareil](./device) |
| d’autres effets | un bouton par effet, avec son nom dans `data: name:` ; les effets de Megazillo sont listés dans [Au quotidien](../start/everyday-use#les-effets) |
| voir les flux de pixels | l’option `relay:` de la carte : voir [La carte](./card#les-flux-de-pixels) |
| l’allure des LED | l’option `led:` de la carte |

Les boutons appellent les services de l’afficheur ; le même appel marche dans une automatisation. Voir
[Les services](./services).

::: tip Le tableau des projets
Chaque projet du dépôt a un script, `projects/<projet>/home-assistant/dashboard.py`, qui écrit son tableau de bord
avec tous ses effets. Il sert surtout pendant le développement, avec le simulateur : voir le
[guide développeur](/fr/dev/start/overview).
:::
