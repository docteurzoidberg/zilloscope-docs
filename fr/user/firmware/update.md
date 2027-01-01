# Mettre à jour

Une fois flashé, l’afficheur se met à jour par le réseau (OTA), sans câble : après une nouvelle version du dépôt
Zilloscope, ou après avoir [personnalisé son YAML](../customize/modes).

::: info Essayé sur un appareil
La Zillominee se met à jour ainsi depuis novembre 2026, avec des mises à jour chiffrées.
:::

## Mettre à jour le firmware

Depuis la copie du dépôt, mise à jour d’abord :

```bash
git pull
~/esphome/bin/esphome run projects/megazillo/esphome/devices/megazillo-waveshare.yaml --device megazillo.local
```

ESPHome compile le firmware, puis l’envoie à l’afficheur par le réseau. La mise à jour est chiffrée avec la clé de
l’API, celle de `secrets.yaml`.

Pendant ce temps, l’écran montre `UPDATING` et la progression, puis `UPDATED` avant de redémarrer. L’afficheur
reprend ensuite son mode par défaut.

![L’écran de mise à jour de Megazillo](/media/megazillo/screens/ota.webp)

## Depuis un autre firmware ESPHome

Un afficheur qui tourne déjà avec un firmware ESPHome (son ancien firmware, par exemple) reçoit celui-ci par le réseau
lui aussi, sans câble USB. Mais un firmware plus ancien qu’ESPHome 2026.9, ou sans clé d’API, ne propose pas de mise à
jour chiffrée, et ESPHome refuse d’envoyer l’image en clair :

```text
ERROR An OTA encryption key is configured but the device did not offer encryption
```

Pour cette seule installation, autorisez-le dans le YAML de l’afficheur :

```yaml
ota:
  - platform: esphome
    encryption:
      allow_plaintext_upload: true
```

Lancez la mise à jour, puis remettez `encryption: {}` : le nouveau firmware propose le chiffrement, et les mises à
jour suivantes sont chiffrées.

Ajoutez ensuite l’afficheur à Home Assistant comme un nouvel appareil, avec sa clé d’API (voir
[Ajouter l’appareil](../home-assistant/device)). Si Home Assistant l’avait déjà connu à la même adresse, il peut lui
rendre son ancienne pièce et nommer les entités d’après elle (`sensor.salon_zillominee_mode`) : renommez-les avec les
noms attendus (`sensor.zillominee_mode`), ceux de la carte et des tableaux de bord.

## Après la mise à jour : la carte

Pendant la mise à jour, l’afficheur montre lui-même sa progression, mais ne publie plus rien jusqu’à son
redémarrage : la carte affiche « update » à la place de l’afficheur, puis le dessine de nouveau.

La carte de Home Assistant dessine l’afficheur avec le module de son projet (`megazillo.js`). Ce module doit venir du
même code et de la même configuration que le firmware : après une mise à jour, copiez le module construit avec ce
firmware, et le dossier `assets/` qui l’accompagne, dans
`/config/www/zilloscope/`, comme à l’[installation de la carte](../home-assistant/card#installer-la-carte).

Sinon, la carte le dit :

```text
megazillo: the card's module (…) was built from another configuration or code than the device (…): copy the new module to Home Assistant
```

Si `zilloscope-card.js` elle-même a changé, montez aussi le numéro de version de sa ressource (`?v=2`, puis `?v=3`…),
pour que les navigateurs la rechargent.

## Une mise à jour interrompue

Une mise à jour coupée en route (réseau, compilation arrêtée) affiche `FAILED` : l’afficheur garde son firmware
d’avant et revient à son mode après quelques secondes. Relancez simplement la mise à jour.
