# Plusieurs sources

Plusieurs émetteurs peuvent viser le même afficheur en même temps : xLights pour un spectacle, une diffusion DLNA
depuis Home Assistant, pixel-cast pour un essai… L’afficheur n’en montre qu’un, choisi par sa **priorité**.

## La priorité

Chaque paquet E1.31 porte la priorité de son émetteur, de 0 à 200. Les règles, univers par univers :

| Cas | Ce qui est montré |
|---|---|
| plusieurs sources | la plus haute priorité |
| des priorités égales | toujours la même des deux, d’après leur identifiant (le CID de l’émetteur) |
| une priorité au-dessus de 200 | rien : le paquet est ignoré |
| un paquet d’aperçu (« preview ») | rien : il est ignoré |

| Émetteur | Priorité par défaut |
|---|---|
| pixel-cast, la plupart des logiciels | 100 (la valeur de la norme) |
| une diffusion DLNA de l’add-on Zilloscope Cast | 150 (option `priority`) |

Une diffusion DLNA passe donc devant un spectacle xLights resté à 100. Pour l’inverse, montez la priorité de
l’émetteur, ou baissez celle de l’add-on.

## La fin d’un flux

Une source s’en va :

- **tout de suite**, quand elle annonce sa fin (un paquet `Stream_Terminated`, que pixel-cast et l’add-on envoient
  en s’arrêtant) ;
- **après 2,5 secondes** sans paquet, quand elle s’arrête sans prévenir (un logiciel fermé, un réseau coupé).

Si une autre source attendait derrière, la meilleure des sources restantes prend la main, sans passer par le mode
d’avant. Quand il n’en reste aucune, l’afficheur revient au mode qu’il montrait avant le flux.

## Un essai avec pixel-cast

Dans deux terminaux, une mire à la priorité 100, puis une couleur à 150 :

```bash
pixel-cast --host megazillo.local --size 192x64 --universe 1 pattern plasma
pixel-cast --host megazillo.local --size 192x64 --universe 1 --priority 150 pattern color ff0000
```

Le rouge remplace la mire. Arrêtez le second (Ctrl+C) : la mire revient tout de suite. Arrêtez le premier :
l’afficheur revient à son mode.

## Partout les mêmes règles

L’afficheur, son simulateur et le relais de l’add-on choisissent la source de la même façon, avec les règles du
composant `e131` d’ESPHome. Le relais montre les sources de chaque afficheur et leur priorité : voir
[Relais et DLNA](./relay-and-dlna#l-etat-du-relais).
