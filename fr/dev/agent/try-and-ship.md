# Essayer et livrer

Un changement passe par quatre endroits, du plus sûr au plus réel. L’agent fait les premiers de lui-même ; le dernier
attend toujours votre demande.

```text
simulateur ─► carte (Home Assistant) ─► add-on Cast ─► appareil
```

## Le simulateur

```text
Reconstruis le simulateur de Megazillo et lance les tests du miroir.
```

Le skill `simulator` reconstruit le WebAssembly, relance l’instance si besoin, et rejoue le miroir en temps virtuel.
C’est là que se voit tout ce qui dessine : un effet, un écran, une vue. Rien ne sort de votre PC.
Le détail : [Le simulateur](/fr/dev/tools/simulator).

## La carte

```text
Déploie la carte.
```

Le skill `card-deploy` construit la carte et les modules miroirs des projets, puis copie dans Home Assistant ceux qui
ont changé, par la méthode choisie à `/setup` ; avec `manual`, il vous dit quels fichiers copier où. Quand la carte
elle-même a changé, il monte la version de sa ressource dans le tableau de bord, pour que les navigateurs la
rechargent.

Un module miroir porte l’empreinte de la configuration et du code qui dessine : après un changement d’un écran ou d’un
effet, il faut le recopier, sinon la carte signale un module « built from another configuration or code ». Le détail :
[La carte](/fr/dev/tools/card).

## L’add-on Cast

```text
Mets à jour l’add-on Cast.
Ajoute la Zillominee aux afficheurs de l’add-on.
```

Le skill `cast-addon` reconstruit les deux binaires de l’add-on (le relais E1.31 et la diffusion DLNA) en montant sa
version, les copie dans Home Assistant, installe la mise à jour et vérifie le relais. Il ne sert qu’après un
changement de `addon/`, ou pour ajouter un afficheur. Le détail : [L’add-on Cast](/fr/dev/tools/cast-addon).

## L’appareil

Compiler et flasher un firmware se fait **seulement à votre demande explicite** (`CLAUDE.md`) :

```text
Compile le firmware de Megazillo.
Flashe Megazillo par OTA.
```

L’agent compile par `tools/toolchain.py run esphome compile <yaml>`, sur votre machine ou dans l’image. Quelques
conseils :

- **Groupez les flashs** : finissez d’abord tous les changements qui touchent le firmware, puis flashez une fois.
- **Après un flash d’essai**, reflashez le firmware officiel : sinon l’empreinte de l’appareil ne correspond plus au
  module de la carte.
- **Une nouvelle table des partitions** (le stockage des images, par exemple) demande un flash par USB, une fois.

Le détail : [Compiler et flasher](/fr/dev/build/compile-and-flash).

## Ce qui reste à vous

| Quoi | Pourquoi |
|---|---|
| Regarder l’appareil | ni le simulateur ni la carte ne voient la lumière réelle, le scintillement ou la chaleur |
| Accepter un changement visible dans Home Assistant | selon votre réponse à `/setup` |
| Brancher, débrancher, flasher par USB | l’agent ne touche pas au matériel |

La suite : [tenir la documentation à jour](/fr/dev/agent/docs).
