# Travailler avec l’agent

Le socle a été construit avec Claude Code, et c’est la façon de travailler que ce guide recommande : vous dites ce que
vous voulez, l’agent lit les règles du dépôt, charge le skill qui convient, fait le travail et le vérifie ; vous
relisez et vous décidez. Cette page dit ce que l’agent sait du dépôt, comment lui demander, et ce qu’il ne fait jamais
sans vous.

Il faut d’abord avoir lancé `/setup` une fois ([/setup](/fr/dev/start/setup)).

## Ce que l’agent lit

Claude Code lit de lui-même les consignes du dépôt à chaque session, et le reste quand la tâche le demande :

| Fichier | Ce qu’il apprend à l’agent |
|---|---|
| `CLAUDE.md` | les noms, l’anglais dans le code, les règles du socle, les skills à charger avant chaque tâche, la règle de la documentation |
| `CLAUDE.local.md` | vos réponses à `/setup` : vos afficheurs, votre Home Assistant, votre langue, ce que vous permettez ; hors de git, et à vous d’y ajouter vos propres consignes |
| `ARCHITECTURE.md` | où va une chose nouvelle |
| `SPECS.md` | ce qui doit rester vrai, et le contrôle de chaque garantie |
| `components/zilloscope_fx/PERFORMANCE.md` | ce qui rend un effet rapide sur l’ESP32 |
| les skills | la marche à suivre de chaque tâche ([Les skills du dépôt](/fr/dev/agent/skills)) |

Ce sont aussi ces fichiers qu’il faut changer pour changer le comportement de l’agent : une règle du dépôt dans
`CLAUDE.md`, une habitude à vous dans `CLAUDE.local.md`, la marche d’une tâche dans son skill.

## Demander

Demandez en vos mots, dans votre langue : « Crée un afficheur de 64 × 32 », « Le feu rame sur Megazillo, accélère-le »,
« Ajoute un capteur de luminosité à la Zillominee ». L’agent charge le skill que sa description désigne ; vous pouvez
aussi en nommer un.

Pour un travail qui dépasse quelques fichiers, une façon de faire a fait ses preuves sur ce dépôt :

```text
étude ─► plan ─► une étape ─► relecture ─► commit ─► étape suivante
```

1. **Une étude d’abord** : « étudie comment ajouter une carte SD, ne code rien ». L’agent lit le code, compare les
   options, recommande, et finit par des questions numérotées.
2. **Un plan** : vos réponses deviennent des décisions, le travail est découpé en étapes, chacune vérifiable seule.
3. **Une étape à la fois** : « go étape 3 ». L’agent ne fait que cette étape, la vérifie, puis vous la montre.
4. **Un commit par étape**, quand elle est relue.

Les plans et les études restent hors de git : le dossier `plans/` du dépôt est ignoré, prévu pour eux. Ils sont la
mémoire du travail : une nouvelle session les relit pour reprendre où la précédente s’est arrêtée.

## Vérifier

Ce que l’agent vérifie de lui-même, et que vous pouvez lui demander :

| Quoi | Comment |
|---|---|
| Le code se construit, les tests passent | `tools/run_tests.py`, le build du simulateur ([Les tests](/fr/dev/tools/tests)) |
| Le simulateur fait ce que fait l’appareil | `simulator.py <nom> build` compare leurs configurations |
| Les miroirs dessinent les mêmes pixels | `npm run test:mirror` : `0 / N steps differ` attendu |
| Home Assistant voit les mêmes entités | `api_check.py` contre la liste de référence |
| Une garantie de `SPECS.md` est touchée | son contrôle est mis à jour dans le même commit |

Regardez aussi vous-même : le simulateur ([Votre premier simulateur](/fr/dev/start/first-simulator)), la carte dans
Home Assistant, puis l’appareil.

## Ce qu’il ne fait pas sans vous

| Action | Règle |
|---|---|
| Compiler ou flasher un firmware | jamais sans demande explicite (`CLAUDE.md`) ; vous pouvez permettre les compilations d’essai dans `CLAUDE.local.md` |
| Un changement visible dans Home Assistant | selon votre réponse à `/setup` : seulement quand vous le demandez, ou dans les tâches que vous lancez |
| Annoncer un simulateur en mDNS | selon votre réponse à `/setup` : par défaut, il vous demande d’abord |
| Lire ou écrire un secret | jamais : vous collez vous-même le jeton et les mots de passe dans `.env` |
| Commiter, pousser | quand vous le demandez |

La suite : [les skills du dépôt](/fr/dev/agent/skills).
