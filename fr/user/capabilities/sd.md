# La carte mémoire

La capability `sd` donne à l’afficheur une carte microSD : pour les images de sa page web, à côté de celles de la
flash, et pour les images de ses effets, si on le choisit.

## Au quotidien

Le tiroir **Images** de l’onglet [Paint](../web/paint#garder-des-images) liste, dans son onglet **Display**, les
images de la flash et celles de la carte, chacune marquée **Flash** ou **SD**, avec la place prise sur chacune.
**Save** et **Import** vont sur la carte tant qu’elle est là, dans la flash sinon : l’onglet dit laquelle.

La capability est **présente** tant qu’une carte est insérée : l’afficheur la cherche toutes les 2 s.

## Vos fichiers

L’onglet [Files](../web/files) de la page de l’afficheur gère la carte depuis un navigateur : envoyer, récupérer,
renommer, supprimer des fichiers, sans sortir la carte.

## Les images des effets

Certains effets ont des images lourdes, comme `fighters` sur Megazillo (environ 950 Ko). Elles sont **dans le firmware
par défaut** : rien à faire, et un afficheur sans carte marche ainsi. Avec la capability `sd`, elles peuvent être sur la
carte, ce qui laisse cette place au firmware :

```yaml
zilloscope_effects:
  - fighters: { name: fighters, assets: sd }
```

1. Compilez le firmware et mettez l’afficheur à jour.
2. Envoyez les images sur la carte par le réseau, depuis le dossier de `zilloscope-sdk` :

```sh
python3 tools/sd_assets.py megazillo.local --wait 60
```

L’outil demande à l’afficheur ce qui lui manque et n’envoie que cela ; `--wait` laisse à l’afficheur le temps de
redémarrer. Relancez-le **après chaque mise à jour du firmware** : elle peut apporter d’autres images. Quand rien ne
manque, il n’envoie rien.

Tant que ses images ne sont pas là, l’effet montre un écran d’**indisponibilité** qui dit pourquoi : `NO SD CARD`, ou
`NO FILE` avec le nom du fichier manquant. Il démarre de lui-même quand elles sont arrivées. Cet écran est celui de
l’afficheur (`screens: unavailable:`, que Megazillo a) : sans lui, `assets: sd` est refusé à la compilation.

Environ 4 Mo d’images sont chargés en mémoire dès que la carte est là, moins sur un afficheur qui a peu de mémoire ; les
autres quand leur effet est demandé, pendant que l’effet affiché continue. Carte retirée, les images déjà en mémoire
servent encore.

Pour revenir au firmware, enlevez `assets: sd` et mettez l’afficheur à jour : pas besoin de toucher à la carte.

## La carte

- **FAT32** seulement : une carte formatée sur un ordinateur. L’exFAT, courant sur les cartes de 64 Go et plus,
  n’est pas lu.
- L’afficheur ne la **formate jamais**.
- Avant de la retirer, l’éjecter depuis l’assistant (plus bas).

## La liaison

ESPHome n’a pas de composant pour les cartes mémoire : `zilloscope_sd` pilote la carte lui-même, dans une tâche à
part, pour que l’enregistrement d’une image ne ralentisse jamais l’afficheur. Sa liaison prend les broches d’un
lecteur microSD en mode SDMMC, 1 ligne, et demande `zilloscope_web` (la page de l’afficheur). Extrait du YAML du
matériel de Megazillo :

```yaml
zilloscope_sd:
  clk_pin: 1
  cmd_pin: 44
  d0_pin: 17
  d3_pin: 14          # tenue haute : la carte reste en mode SD
```

## L’assistant

L’assistant **SD**, dans l’onglet [Setup](../web/setup) de la page de l’afficheur, vérifie la carte, sans rien
garder : absente, montée, ou présente mais illisible (pas en FAT32), son système de fichiers, sa taille et sa place
libre.

- **Write and read a witness file** écrit un fichier témoin de 256 ko, le relit, le compare et le supprime, et donne
  les débits.
- **Eject** démonte la carte proprement, avant de la retirer : elle sort de la liste des volumes, et l’afficheur ne
  la remonte pas tant qu’elle n’a pas été retirée puis remise.
