# Questions fréquentes

## Faut-il Home Assistant ?

Oui. L’afficheur prend son heure dans Home Assistant : sans elle, il reste sur son écran d’attente. Home Assistant
apporte aussi la météo, les notifications, les automatisations et la carte. Voir
[Ajouter l’appareil](../home-assistant/device).

## L’add-on Zilloscope Cast est-il obligatoire ?

Non. Il sert seulement à diffuser des vidéos et des images par DLNA, et à montrer les flux de pixels dans la carte.
Un afficheur marche sans lui. Voir [L’add-on Cast](../home-assistant/cast-addon).

## L’add-on marche-t-il sur un Raspberry Pi ?

Pas encore : il n’existe que pour les processeurs amd64 (un PC, une machine virtuelle). L’afficheur, la carte et
les automatisations marchent avec n’importe quel Home Assistant.

## Les images passent-elles par le réseau pour la carte ?

Non. La carte recalcule elle-même les images de l’afficheur, à partir de son état publié dans Home Assistant : elle
montre exactement les mêmes pixels, sans les transporter. Seuls les flux de pixels, qui viennent de l’extérieur,
passent par le relais. Voir [La carte](../home-assistant/card).

## Pourquoi mes accents disparaissent-ils dans une notification ?

L’afficheur dessine les lettres sans accent : les accents sont retirés (`É` devient `E`). Le signe degré `°` est
gardé ; les guillemets, les tirets et les espaces insécables deviennent leurs formes simples ; un emoji ou une lettre
d’un autre alphabet devient `?`. Voir [Les notifications](../home-assistant/notifications).

## Combien de notifications peuvent attendre ?

Seize. Elles passent une à une ; au-delà, la plus ancienne en attente est oubliée.

## L’afficheur fait-il du son ?

Non. Une vidéo ou un morceau diffusés par DLNA ne montrent que leurs images, ou la pochette du morceau.

## L’écran éteint, l’afficheur continue-t-il ?

Oui. **Display** éteint l’écran, pas l’afficheur : il garde son mode et son heure, et repart sur l’image du moment
quand l’écran se rallume.

## Puis-je essayer sans afficheur ?

Oui, avec le simulateur : l’afficheur reproduit sur un PC, que Home Assistant voit comme un vrai appareil. Voir
[Ajouter le simulateur](/fr/dev/simulator-ha/simulator) dans le guide développeur.

## Puis-je construire mon propre afficheur ?

Oui. Le guide développeur explique comment créer un projet pour une autre matrice de LED, et
[Ajouter votre projet](../projects/add-your-project) comment le faire figurer ici.
