# La page de l’afficheur

Chaque afficheur sert sa propre page : ouvrez `http://<afficheur>/` (`http://megazillo.local/`,
`http://zillominee.local/`, ou son adresse) dans un navigateur de votre réseau. Elle pilote l’afficheur sans Home
Assistant, et elle porte ce que la carte ne fait pas : dessiner sur l’afficheur, les images gardées dessus, les
journaux d’ESPHome.

## Les onglets

| Onglet | Ce qu’il fait |
|---|---|
| **Home** | l’afficheur en direct, quatre boutons rapides (allumage, luminosité, mode, effet), puis des sections qui se replient : les modes, les effets, la luminosité et l’allumage, une notification à envoyer, l’appareil |
| **Paint** | avec l’[extension paint](#l-onglet-paint) : dessiner sur l’afficheur depuis le navigateur (crayon, gomme, remplissage, pipette, ligne, rectangle, ellipse, annulation) ; les images gardées dans le navigateur, sur l’afficheur (`storage`) ou dans la galerie de l’add-on Cast (`gallery`), dans un tiroir |
| **Logs** | les journaux d’ESPHome, filtrés par niveau, mis en pause, téléchargés |
| **ESPHome** | l’interface d’ESPHome elle-même : les entités et leurs états, pour un afficheur utilisé sans Home Assistant |

Tous les navigateurs ouverts sur la page montrent le même afficheur, et le même dessin en mode paint. La page parle à
l’afficheur par une WebSocket (port 81) ; quand elle ne peut pas en ouvrir, elle continue en HTTP, un peu plus
lentement.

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

## L’onglet Paint

Il vient avec l’**extension paint**, déclarée dans le YAML partagé de l’afficheur par son bloc et son mode (la place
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

Un afficheur qui a la [capability](settings#les-capabilities) `sd` garde aussi des images sur sa **carte mémoire**, un
second volume. Le tiroir liste alors les images des deux, celles de la carte marquées **SD**, avec la place de
chacun ; **Save** va sur la carte tant qu’elle est là, sur la partition sinon. Carte retirée, ses images sortent de la
liste jusqu’à ce qu’elle revienne ; rien n’est copié d’un volume à l’autre. Sur l’appareil, la carte est liée par
`zilloscope_sd` ([réglages](settings#les-capabilities)), ses images dans un dossier `zilloscope` de la carte ; le
simulateur a la sienne (la carte **Capabilities** de sa page l’insère ou la retire).

## Qui peut s’y connecter

La page et ses requêtes HTTP sont celles du `web_server` d’ESPHome : son `auth:` (un mot de passe) et sa règle sur
les autres sites s’appliquent. La WebSocket du port 81 suit la même règle : un navigateur ne peut l’ouvrir que depuis
la page de l’afficheur elle-même (une page d’un autre site est refusée) ; un programme qui n’est pas un navigateur,
comme l’add-on Cast, le peut. Avec un mot de passe sur `web_server`, la page reçoit de l’afficheur un jeton, derrière
ce mot de passe, et la WebSocket le demande.

N’importe qui sur votre réseau peut toutefois joindre l’afficheur : gardez-le sur un réseau de confiance.
