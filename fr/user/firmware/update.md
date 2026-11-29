# Mettre à jour

Une fois flashé, l’afficheur se met à jour par le réseau (OTA), sans câble : après une nouvelle version du dépôt
Zilloscope, ou après avoir [personnalisé son YAML](../customize/modes).

::: warning Pas encore essayé sur un appareil
Comme le premier flash, la mise à jour n’a pas encore été faite sur un vrai afficheur : voir
[Flasher l’afficheur](./flash).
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

## Après la mise à jour : la carte

La carte de Home Assistant dessine l’afficheur avec le module de son projet (`megazillo.js`). Ce module doit venir du
même code et de la même configuration que le firmware : après une mise à jour, copiez le module construit avec ce
firmware dans `/config/www/zilloscope/`, comme à l’[installation de la carte](../home-assistant/card#installer-la-carte).

Sinon, la carte le dit :

```text
megazillo: the card's module (…) was built from another configuration or code than the device (…): copy the new module to Home Assistant
```

Si `zilloscope-card.js` elle-même a changé, montez aussi le numéro de version de sa ressource (`?v=2`, puis `?v=3`…),
pour que les navigateurs la rechargent.

## Une mise à jour interrompue

Une mise à jour coupée en route (réseau, compilation arrêtée) affiche `FAILED` : l’afficheur garde son firmware
d’avant et revient à son mode après quelques secondes. Relancez simplement la mise à jour.
