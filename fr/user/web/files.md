# L’onglet Files

L’onglet **Files** gère la [carte mémoire](../capabilities/sd) de l’afficheur depuis un navigateur, sans sortir la
carte : y envoyer des fichiers, les récupérer, les ranger. Il est là tant qu’une carte est insérée. Une adresse qui finit
par `#files` l’ouvre directement : `http://megazillo.local/#files`.

![L’onglet Files de la page de Megazillo : des dossiers et des fichiers, avec leur taille et leur date](/media/web/files-dark.webp){.zs-dark}
![L’onglet Files de la page de Megazillo : des dossiers et des fichiers, avec leur taille et leur date](/media/web/files-light.webp){.zs-light}

## S’y retrouver

Les dossiers viennent d’abord, puis les fichiers, chacun avec sa taille et sa date. Un clic sur le titre d’une colonne
trie selon elle. Le chemin, en haut, ramène aux dossiers du dessus, à côté de la place libre sur la carte.

Un clic sur un fichier le **montre**, si c’est une image, un texte ou un dessin de l’onglet [Paint](./paint), jusqu’à
2 Mo. Tout autre fichier peut être téléchargé.

## Ce qu’il fait

| Bouton | Ce qu’il fait |
|---|---|
| **Send** | envoie des fichiers dans le dossier ouvert, plusieurs à la fois ; on peut aussi les déposer sur la page. Un dossier ne s’envoie pas : créez-le, puis envoyez ses fichiers |
| **New folder** | crée un dossier dans celui qui est ouvert |
| **Download** | récupère les fichiers cochés |
| **Rename** | donne un autre nom au fichier ou au dossier coché |
| **Move** | ouvrez le dossier d’arrivée, puis **Move here** |
| **Delete** | supprime ce qui est coché, les dossiers avec tout leur contenu, après avoir dit combien de fichiers cela fait. Sans retour possible |

Un fichier dont le nom est déjà pris n’est jamais remplacé sans demander : **Replace** ou **Skip**.

## Les gros fichiers

Un fichier passe par le Wi-Fi de l’afficheur : sur Megazillo, 10 Mo s’envoient en 20 s environ et se récupèrent en 45 s.
Au-delà de 50 Mo, la page dit combien de temps cela prendra avant de commencer. Gardez-la ouverte pendant ce temps. Un
transfert coupé reprend là où il en était avec **Try again**. Un fichier fait 2 Go au plus.

En mode `effects`, un fichier de 300 Ko ou plus **prend l’écran** pendant sa réception, si l’afficheur a un écran pour
cela, comme Megazillo : son nom, où il en est, le résultat. L’effet redémarre ensuite. Dans les autres modes, l’afficheur
continue comme d’habitude.

![L’écran de transfert de Megazillo : une carte mémoire qui se remplit, le nom du fichier et sa progression](/media/megazillo/screens/transfer.webp)

## Les fichiers de l’afficheur

L’afficheur garde ses propres fichiers sur la carte, dans le dossier `zilloscope` : les images enregistrées depuis Paint,
les icônes des tuiles, les images des effets. L’onglet **ne montre pas ce dossier**, sauf si le YAML de l’afficheur le
demande :

```yaml
zilloscope:
  capabilities:
    sd:
      files: all
```

| `files` | Ce que montre l’onglet |
|---|---|
| `own` (par défaut) | vos fichiers, sans le dossier de l’afficheur |
| `all` | toute la carte. Les fichiers du dossier `zilloscope` peuvent être téléchargés et supprimés, rien d’autre |
| `none` | pas d’onglet Files |

**Clean up** apparaît quand la carte a des fichiers dont ce firmware ne se sert plus, comme les images d’un effet d’avant
une mise à jour. Vous cochez ceux à supprimer. Gardez-les si vous pensez revenir à l’ancien firmware.

## Qui peut s’en servir

Toute personne qui peut ouvrir la page de l’afficheur peut lire, envoyer et supprimer des fichiers : voir
[Qui peut s’y connecter](./overview#qui-peut-s-y-connecter). Ne gardez rien de privé sur la carte d’un afficheur sans mot
de passe.
