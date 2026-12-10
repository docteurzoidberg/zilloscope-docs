# Une capability ou une extension

Tout ce qu’un composant apporte en plus des types (des entités et des services pour Home Assistant, des réglages, des
règles appliquées à chaque pas, un onglet de la page de l’afficheur) passe par une **extension**. Une **capability** est
une extension liée à un matériel : l’horloge, la lumière, le mouvement, la présence, la carte SD, le haut-parleur, le
micro.

## Ce qu’on demande

```text
Ajoute un capteur de luminosité BH1750 à la Zillominee.
Une capability pour un capteur de température.
Une extension qui compte les notifications du jour, avec une entité dans Home Assistant.
```

Pour du matériel nouveau, l’agent propose d’abord une étude : le composant ESPHome qui le lit, ce que la capability
donne aux effets, ses entités, et s’il lui faut un assistant de mise en place.

## La règle

**Jamais une entité, un service ni un onglet écrit à la main**, ni dans une liaison, ni dans le simulateur. Une
extension se déclare **une fois, en Python**, dans le composant qui l’apporte ; le socle la fait ensuite sur l’appareil
et dans le simulateur, à l’identique. L’agent l’applique de lui-même : c’est une règle du `CLAUDE.md`.

| Ce qu’on ajoute | Où |
|---|---|
| Une capability existante sur un afficheur | sa **liaison** dans le YAML du matériel : un composant ESPHome ordinaire (un capteur, une puce), lié à la capability |
| Une capability nouvelle | un composant `zilloscope_<nom>` du socle : la déclaration (`capability.declare`), le C++ de l’extension, la liaison |
| Une extension sans matériel | un composant (du socle ou d’un projet) qui la déclare (`register_extension`) |
| Un assistant de mise en place | décrit en données dans l’extension (`setup.h`) : la page de l’afficheur le dessine sans code propre |

Les effets, les vues et les modes **utilisent** une capability (`extensions=`), ils n’en déclarent jamais.

## L’essayer

Dans le simulateur, sans matériel :

- la carte **Capabilities** de sa page rend chaque capability présente ou absente, et en règle les valeurs (lux,
  inclinaison, présence, niveau du micro, carte SD insérée) ;
- la carte **Extensions** montre leurs entités comme Home Assistant les voit, et en règle les réglages ;
- l’onglet **Setup** de la page de l’afficheur mène l’assistant de mise en place.

Puis Home Assistant : `api_check.py` compare ses entités à la liste de référence, mise à jour avec le changement.

## Ce qu’il faut vérifier

- Le simulateur et l’appareil ont les mêmes entités et services.
- Une garantie de `SPECS.md` touchée (un message, un état partagé) a son contrôle mis à jour dans le même commit.
- Sans le matériel, l’afficheur continue : la capability est absente, et l’effet qui l’exige montre l’écran **NO**.

Pour le faire à la main : [Une extension](/fr/dev/custom/component-extension),
[Extensions et capabilities](/fr/dev/architecture/extensions),
[Les assistants de mise en place](/fr/dev/architecture/setup-assistants). Les capabilities vues de l’utilisateur :
[Matériel en option](/fr/user/capabilities/overview).
