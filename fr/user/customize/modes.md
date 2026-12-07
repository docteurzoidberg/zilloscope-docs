# Les modes

Les modes d’un afficheur se choisissent dans le YAML partagé de son projet, sans écrire de code :
`projects/megazillo/esphome/devices/megazillo.yaml` pour Megazillo. Après un changement, [mettez à
jour](../firmware/update) l’afficheur, puis copiez le nouveau module de la carte dans Home Assistant.

## Choisir les modes

```yaml
zilloscope:
  default_mode: clock

zilloscope_mode:
  - platform: zilloscope_mode_clock
    name: clock
    view: megazillo_clock
  - platform: zilloscope_mode_weather
    name: weather
    entity_id: weather.home
    view: megazillo_weather
  - platform: zilloscope_mode_effects
    name: effects
```

| Réglage | Rôle |
|---|---|
| l’ordre de la liste | l’ordre de `mode_next` et `mode_prev` |
| `name` | le nom du mode dans Home Assistant (services, entité **Current Display Mode**) |
| `default_mode` | le mode montré au démarrage ; sans lui, le premier de la liste |
| `view` | le dessin du mode, propre au projet |

Un nom s’écrit en minuscules, chiffres et `_`, 24 caractères au plus. `stream` et `none` sont réservés. Retirer un
mode de la liste le retire de l’afficheur ; il en faut au moins un.

## L’horloge

Le mode `zilloscope_mode_clock` n’a pas d’option à lui : l’heure vient de Home Assistant, et sa vue la dessine. La
vue de Megazillo n’a pas d’option non plus. Celle de la Zillominee en a :

```yaml
  - platform: zilloscope_mode_clock
    name: time
    view: { type: zillominee_clock, style: analog }
```

| Option de `zillominee_clock` | Rôle |
|---|---|
| `style` | `digital` (par défaut) ou `analog` |
| `hour_color`, `min_color`, `date_color`, `second_color` | les couleurs, en `0xRRGGBB` ; `date_color` pour le style `digital` |
| `scroller` | la ligne de couleurs en bas de l’écran (oui par défaut) |

## La météo

| Option | Rôle |
|---|---|
| `entity_id` | l’entité météo de Home Assistant (`weather.…`) : le temps et la température |
| `low_entity_id`, `high_entity_id` | en option, deux capteurs pour la température la plus basse et la plus haute du jour |

L’entité doit exister dans votre Home Assistant, sinon le mode affiche « -- ». La vue de la Zillominee règle en plus
la vitesse des icônes (`speed`) et la couleur de la température par paliers (`temp_colors`).

## Les effets

Le mode `zilloscope_mode_effects` montre la liste des effets : voir [Les effets](./effects).

## Le dessin

Le mode `zilloscope_mode_paint` montre un dessin que l’afficheur garde jusqu’à son redémarrage, dessiné depuis sa
[page web](./web-page#l-onglet-paint), ou une image qu’il garde, montrée par le service `paint_show`. Il vient avec
l’extension paint : le bloc `zilloscope_paint:` est nécessaire, sinon le mode est refusé. Dessiner depuis la page, ou
`paint_show`, fait passer l’afficheur dans ce mode.
