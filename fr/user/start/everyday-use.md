# Au quotidien

Ce que fait un afficheur une fois branché et ajouté à Home Assistant : son démarrage, ses modes et ses effets, la
luminosité, les notifications et le flux de pixels. Les noms d’entités de cette page sont ceux de Megazillo ; chaque
afficheur choisit les siens.

## Au démarrage

À la mise sous tension, l’afficheur joue son écran de démarrage. Il attend ensuite d’avoir le Wi-Fi, Home Assistant
et l’heure, et montre un écran d’attente tant qu’il lui manque l’un d’eux. Puis il passe à son mode par défaut,
l’horloge sur Megazillo.

![Le démarrage de Megazillo : le titre, puis le radar d’attente](/media/megazillo/scenarios/boot.webp)

Après un redémarrage, l’afficheur reprend toujours son mode par défaut. Il garde en revanche sa luminosité et l’état
de son écran, allumé ou éteint.

## Les modes

L’afficheur montre un mode à la fois.

| Mode | Ce qu’il montre |
|---|---|
| `clock` | l’heure et la date, données par Home Assistant |
| `weather` | la météo d’une entité de Home Assistant (`weather.home` sur Megazillo) |
| `effects` | un effet animé, choisi parmi ceux de l’afficheur |

Le mode courant se lit dans l’entité **Current Display Mode**. Pour en changer, Home Assistant appelle un service
de l’afficheur : `mode` avec le nom du mode, ou `mode_next` et `mode_prev` pour passer au suivant ou au précédent.

![La vue météo de Megazillo](/media/megazillo/views/weather.webp)

## Les effets

Le mode `effects` joue un effet à la fois. Megazillo en a vingt-six : `fire`, `bubbles`, `aquarium`, `aquarium_full`, `snow`, `crystals`, `matrix`, `matrix_origin`, `trees`,
`aliens`, `aurora`, `warp`, `sunset`, `plasma`, deux variantes du feu, `fire_fine` et `fire_coarse`, trois du warp,
`hyperspace`, `warp_tunnel` et `warp_rainbow`, quatre du coucher de soleil, `sunset_cycle`, `sunset_city`,
`sunset_sea` et `sunset_all`, deux styles du plasma, `plasma_lava` et `plasma_neon`, et `marbles`, des billes de verre
qui roulent quand on incline l’afficheur et sautent quand on tape sur le cadre (il lui faut l’IMU de la carte, la
capability motion).

![L’effet aliens sur Megazillo](/media/megazillo/effects/aliens.webp)

| Service | Ce qu’il fait |
|---|---|
| `start_effect` | lance l’effet nommé, et passe au mode `effects` s’il n’y était pas |
| `next_effect`, `previous_effect` | passe à l’effet suivant ou précédent, dans le mode `effects` seulement |
| `stop_effect` | arrête l’effet en cours : l’écran reste noir jusqu’au prochain effet |

L’effet courant se lit dans l’entité **Current Display Effect**. Un effet repart du début quand on le relance, ou
quand on revient au mode `effects` : il montre toujours la même animation depuis son départ.

## Luminosité et écran

| Entité | Rôle |
|---|---|
| **Brightness** | la luminosité, de 0 à 100 % |
| **Display** | un interrupteur qui allume ou éteint l’écran |

100 % correspond à la luminosité maximale réglée pour l’afficheur, pas forcément à la pleine puissance des LED :
Megazillo s’arrête à 60 % de ses dalles pour limiter sa consommation. Écran éteint, l’afficheur continue de
tourner ; rallumé, il montre l’heure du moment et l’effet là où il en est.

## Les notifications

Une notification interrompt le mode : son texte s’affiche, puis le mode revient. Un texte qui tient sur l’écran
reste 4 secondes ; un texte plus long défile une fois. Si plusieurs notifications arrivent ensemble, elles
attendent leur tour.

![Une notification de sonnette sur Megazillo](/media/megazillo/notifications/doorbell-fr.webp)

| Type | Numéro | Sur Megazillo |
|---|---|---|
| `info` | 0 | un bandeau INFO |
| `warning` | 1 | un bandeau WARNING |
| `alert` | 2 | un bandeau ALERT, avec des rayures |
| `text` | 4 | le texte seul, sans bandeau |

Deux façons d’en envoyer une :

- **depuis une automatisation**, avec le service `notify` (un type et un texte), ou `notify_timed`, qui ajoute une
  durée d’affichage en secondes ;
- **à la main**, depuis les entités de l’afficheur : écrire le texte dans **Notification Text**, choisir le type
  dans **Notification Type**, puis appuyer sur **Send Notification**.

Sous une notification, un effet continue de tourner : à la fin du texte, il reprend là où il en est.

## Le flux de pixels

Un programme peut envoyer des images à l’afficheur en E1.31 (sACN), un protocole d’éclairage : un logiciel
d’animation de LED, un lecteur vidéo, l’add-on Zilloscope Cast. Dès qu’un flux arrive, l’afficheur passe tout seul
au mode `stream` et montre ces images. Quand le flux s’arrête, le mode d’avant revient.

![Un flux de pixels reçu par Megazillo](/media/megazillo/scenarios/stream.webp)

| Service | Ce qu’il fait |
|---|---|
| `start_stream` | garde le mode `stream`, avec un écran d’attente tant qu’aucun flux n’arrive, et après la fin du flux |
| `stop_stream` | quitte le mode `stream`, et ignore le flux en cours jusqu’à ce qu’il s’arrête |

Choisir un autre mode pendant un flux fait comme `stop_stream`. La section
[Diffuser des images](/fr/user/streaming/e131) en dit plus.

## Les mises à jour

Pendant une mise à jour du firmware par le réseau (OTA), l’afficheur montre sa progression, puis redémarre. Si la
mise à jour échoue, il revient au mode qu’il montrait.

![La progression d’une mise à jour sur Megazillo](/media/megazillo/screens/ota.webp)

## Pour aller plus loin

- [Les entités](/fr/user/home-assistant/entities) et [les services](/fr/user/home-assistant/services) de
  l’afficheur, en détail ;
- [Les notifications](/fr/user/home-assistant/notifications) et
  [des exemples d’automatisations](/fr/user/home-assistant/automations) ;
- [La carte](/fr/user/home-assistant/card), pour voir l’afficheur dans un tableau de bord.
