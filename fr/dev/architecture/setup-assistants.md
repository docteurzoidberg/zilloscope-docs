# Les assistants de mise en place

Un **assistant de mise en place** guide l’utilisateur en quelques étapes pour régler une extension sur place : il
mesure, laisse l’utilisateur agir, puis garde un résultat. Chaque capability a le sien (calibrer le micro, orienter la
centrale inertielle…). Ce que l’utilisateur en voit : [L’onglet Setup](/fr/user/web/setup).

## Décrit en données

Une extension qui a un assistant le rend par `Extension::setup()`, un `SetupProcedure` (`setup.h`). Sa **description**
(`SetupInfo`) est faite de données, pour que la page de l’afficheur le dessine sans code propre à chaque extension :

| Champ | Contenu |
|---|---|
| `title` | le titre, tel que l’afficheur le montre |
| `steps` | une étape au moins : sa consigne (`instruction`), ses valeurs en direct (`values`), ses commandes (`controls` : un bouton, ou un curseur borné) |
| `results` | les clés du résultat gardé ; aucune pour une simple vérification |
| `version` | la version de la forme du résultat |

## La logique

La logique reste celle de l’extension :

| Méthode | Rôle |
|---|---|
| `begin(context)` | une séance commence |
| `on_step(index, context, live)` | à chaque pas de l’afficheur : mesurer, donner les valeurs en direct |
| `on_command(index, key, value)` | une commande de l’étape |
| `ready(index)` | la condition de l’étape est-elle remplie ? La séance ne continue qu’alors |
| `result()` | le résultat à garder, après la dernière étape |
| `use(kept)` | le résultat en usage : celui gardé, ou aucun (les valeurs du YAML) |

Pour mesurer, l’assistant voit les valeurs **brutes** (`StepContext::raw`, avant les corrections de l’extension) et les
pics que la plateforme mesure plus vite que les pas (`peaks`, comme `motion.jolt`).

## La séance

Le contrôleur mène **une séance à la fois**, sur l’appareil et dans le simulateur ; un miroir les refuse. La page la
pilote :

```text
setup_begin ─► setup_command … ─► setup_next ─► … ─► appliquer
                                   setup_cancel : le résultat d’avant revient
                                   setup_reset  : le résultat effacé (les valeurs du YAML)
```

Chaque changement prend effet au pas suivant, comme un service. Pendant la séance, l’afficheur montre l’**écran de
consigne** (`setup_screen.h`) : l’extension, l’étape et sa consigne, dessinés depuis le seul état d’affichage
(`setup` : `<extension>:<étape>`), donc pareils dans les miroirs. Le mode continue de tourner dessous.

## Le résultat

Appliquer garde le résultat dans le **magasin des réglages** (`settings_store.h`), sous la version de la procédure :
un résultat gardé sous une autre version n’est pas relu. Le résultat agit dans l’extension, avant les valeurs que
voient les effets (`correct`), ou par ce que le contrôleur publie déjà (la luminosité) : les miroirs ne le recalculent
jamais.

| D’où vient le résultat | Ce que dit l’entité `setup_state` |
|---|---|
| appliqué par l’assistant | `set YYYY-MM-DD` |
| donné par le YAML du matériel (`calibration:`) | `from YAML` |
| aucun | `not set` |

`calibration:` dans la liaison d’une capability donne les valeurs à utiliser tant que rien n’est gardé : celles
qu’un assistant garderait, recopiées pour survivre à un effacement de la mémoire.

L’écrire : [Une extension](/fr/dev/custom/component-extension).
