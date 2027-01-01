# La carte mémoire

La capability `sd` donne à l’afficheur une carte microSD pour les images de sa page web, à côté de celles de la
flash.

## Au quotidien

Le tiroir **Images** de l’onglet [Paint](../web/paint#garder-des-images) liste, dans son onglet **Display**, les
images de la flash et celles de la carte, chacune marquée **Flash** ou **SD**, avec la place prise sur chacune.
**Save** et **Import** vont sur la carte tant qu’elle est là, dans la flash sinon : l’onglet dit laquelle.

La capability est **présente** tant qu’une carte est insérée : l’afficheur la cherche toutes les 2 s.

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
