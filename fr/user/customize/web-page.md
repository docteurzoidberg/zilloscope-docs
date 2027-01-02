# Les options de la page

Chaque afficheur sert sa propre page web, embarquée dans son firmware et servie par le serveur web intégré
d’ESPHome : voir [La page web](../web/overview). Cette page-ci dit comment la régler dans le YAML de l’afficheur : ses
options, l’extension paint, les images gardées sur l’afficheur.

## Les options

Dans le bloc `zilloscope_web:` du YAML de l’afficheur :

```yaml
zilloscope_web:
  esphome_ui: true        # the Logs and ESPHome tabs
  ws_port: 81             # the page's WebSocket
  brightness_light: matrix_leds  # the light whose brightness is the display's (else the brightness number)
  mirror: true            # the display live in the Home tab (the mirror module, built with Emscripten)
  gallery: http://homeassistant.local:8771/gallery/megazillo  # the add-on's gallery, for the Paint tab
  storage: 4MB            # images kept on the display itself
```

| Option | Par défaut | Sens |
|---|---|---|
| `esphome_ui` | `true` | les onglets **Logs** et **ESPHome** |
| `ws_port` | `81` | le port de la WebSocket de la page |
| `brightness_light` | — | une lumière dont la luminosité est celle de l’afficheur (le ruban de LED de la Zillominee) ; sinon le nombre de luminosité de l’afficheur |
| `mirror` | `false` | l’afficheur en direct dans l’onglet **Home** : le firmware embarque le module miroir du projet (Emscripten nécessaire à la compilation) |
| `gallery` | — | l’adresse de la galerie de l’afficheur dans l’[add-on Cast](../home-assistant/cast-addon), partagée par tous les navigateurs |
| `storage` | — | des images gardées sur l’afficheur : une partition de cette taille (`512KB`, `4MB`), prise sur les deux partitions du firmware |

## L’interface d’origine d’ESPHome

La page dessine elle-même les entités de l’afficheur, dans son onglet **ESPHome**. Pour avoir aussi l’interface
d’origine d’ESPHome, dans un onglet nommé **ESPHome v3**, ajoutez son bloc ; il prend environ 25 Ko du firmware :

```yaml
zilloscope_web_original:
```

Il demande `esphome_ui: true` (par défaut). Sans le bloc, rien de cette interface n’est dans le firmware.

## L’extension paint

L’onglet [Paint](../web/paint) de la page et le mode `paint` viennent avec l’**extension paint**, déclarée dans le YAML partagé de l’afficheur par son bloc et son mode (la place
du mode dans la liste est l’ordre de `mode_next`) :

```yaml
zilloscope_mode:
  - platform: zilloscope_mode_paint
    name: paint
zilloscope_paint:
  clear_button:
    name: Clear drawing   # a button that clears the drawing
  image_count_sensor:
    name: Paint images    # the number of images kept on the display
```

Les deux entités sont facultatives. L’extension apporte aussi deux [services](../home-assistant/services#le-dessin) :
`paint_show` montre une image gardée sur l’afficheur, par son nom ; `paint_clear` efface le dessin. Le mode sans le
bloc, ou le bloc sans le mode, est refusé à la compilation. Les firmwares d’avant cette version avaient `features:
[paint]` dans `zilloscope_web:` à la place : cette option est désormais refusée, avec un message qui nomme le bloc.

## Les images gardées sur l’afficheur

`storage` change la table des partitions de l’afficheur : le premier firmware qui l’a se flashe **par USB**, avec
l’image d’usine, comme le [premier flash](../firmware/flash). Les mises à jour par le réseau suivent comme avant. Sans
la partition (un firmware avec `storage` envoyé par le réseau), la page n’a simplement pas d’images sur l’afficheur.
512 Ko tiennent environ 120 dessins de la Zillominee, 4 Mo une centaine de Megazillo.

Un afficheur qui a la [capability](../capabilities/sd) `sd` garde aussi des images sur sa **carte mémoire**, un
second volume. Le tiroir liste alors les images des deux, celles de la carte marquées **SD**, avec la place de
chacun ; **Save** va sur la carte tant qu’elle est là, sur la partition sinon. Carte retirée, ses images sortent de la
liste jusqu’à ce qu’elle revienne ; rien n’est copié d’un volume à l’autre. Sur l’appareil, la carte est liée par
`zilloscope_sd` ([la carte mémoire](../capabilities/sd)), ses images dans un dossier `zilloscope` de la carte ; le
simulateur a la sienne (la carte **Capabilities** de sa page l’insère ou la retire).

Qui peut se connecter à la page : voir [La page web](../web/overview#qui-peut-s-y-connecter).
