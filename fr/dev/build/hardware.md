# Le matériel

Un afficheur Zilloscope est une matrice de LED pilotée par un ESP32 sous ESPHome. Le socle ne suppose ni une taille ni
un type de LED : le projet les déclare, et le YAML du matériel les relie. Les deux afficheurs du dépôt servent
d’exemples :

| | Zillominee | Megazillo |
|---|---|---|
| Taille | 35 × 25 | 192 × 64 |
| LED | 875 WS2815 (12 V, le protocole des WS2812), en serpentin | 6 dalles HUB75 64 × 32, P2,5 |
| Carte | ESP32 DevKit (`esp32doit-devkit-v1`) | Waveshare ESP32-S3-RGB-Matrix (ESP32-S3, 32 Mo de flash et 16 Mo de PSRAM octales) |
| Sortie ESPHome | `esp32_rmt_led_strip` + `addressable_light` | `hub75` ([La sortie HUB75](/fr/dev/build/hub75)) |
| Capabilities | aucune | horloge (RTC), son, micro, mouvement (IMU), carte SD |

## Des bandes de LED adressables

Une matrice de bandes WS2812 (ou compatibles) est une **lumière adressable** d’ESPHome, puis un **affichage**
`addressable_light` de la taille de l’afficheur :

```yaml
light:
  - platform: esp32_rmt_led_strip
    id: matrix_leds
    chipset: WS2812
    pin: GPIO25
    num_leds: 875
display:
  - platform: addressable_light
    id: matrix
    addressable_light_id: matrix_leds
    width: 35
    height: 25
    rotation: 180
    auto_clear_enabled: false   # the core writes whole frames
    update_interval: 60s        # the core pushes a frame at each step
    pixel_mapper: |-
      return x % 2 == 0 ? x * 25 + (24 - y) : x * 25 + y;
```

**Le câblage reste dans le matériel.** Le serpentin (`pixel_mapper`) et la rotation ne concernent que l’appareil : le
simulateur et les miroirs dessinent l’image telle quelle. C’est la seule lambda admise, dans le YAML du matériel, que
le simulateur ne lit pas.

## Des dalles HUB75

Des dalles HUB75 en chaîne, pilotées par le composant `hub75` d’ESPHome : voir [La sortie HUB75](/fr/dev/build/hub75).

## La carte

| Puce | Pour |
|---|---|
| ESP32 | un petit afficheur (quelques centaines de LED) ; le firmware tient en 1,5 Mo par partition |
| ESP32-S3 avec PSRAM | un grand afficheur, des dalles HUB75 ; la PSRAM tient les images |

**Avec la PSRAM** (`psram:` dans le YAML), le socle y place de lui-même les blocs de 16 Ko et plus : ses images (un
canevas de 192 × 64 fait 36 Ko), les gros effets, la copie de l’image pour les dalles. La mémoire interne reste aux
pilotes, au Wi-Fi et au son. Le budget de dessin de chaque puce : [Rapide sur l’ESP32](/fr/dev/custom/component-performance).

Les fonctions matérielles optionnelles (horloge, lumière, micro, mouvement, présence, carte SD, haut-parleur) se
branchent comme **capabilities** ([Extensions et capabilities](/fr/dev/architecture/extensions)).

## L’alimentation

Le bloc `zilloscope:` estime la puissance tirée par chaque image, et borne la luminosité :

| Option | Rôle |
|---|---|
| `max_brightness` | la luminosité des dalles à 100 % dans Home Assistant (100 % = 255, le maximum du pilote) |
| `full_white_watts` | la puissance estimée d’une image blanche à pleine luminosité ; 0 : pas d’estimation |
| `power_gamma` | le gamma qu’applique le pilote des LED (1 : aucun), pour l’estimation |
| `max_watts` | le plus que le pilote laisse tirer, en watts (une limite de courant ; 0 : aucune) |

L’estimation de chaque image (`power_w` dans le simulateur) aide à choisir l’alimentation et `max_brightness` avant de
câbler. Mesurez ensuite la consommation réelle : Megazillo garde `max_brightness: 60%` en attendant la sienne. Côté
ESPHome, une limite de courant du pilote (`power_estimation` de la Zillominee) s’ajoute à celle du socle.

Le YAML du matériel d’un afficheur : [Les fichiers YAML](/fr/dev/build/yaml-layout).
