# Un mode, une vue, un écran

Le socle sépare **ce que fait** un mode (ses données, ses entrées Home Assistant) de **ce qu’il dessine** : chaque
projet dessine la vue de chaque mode, et tous ses écrans, pour sa taille. Ce qu’on demande dépend de ce qu’on change.

## Ce qu’on demande

| Vous voulez | Une demande | Où va le travail |
|---|---|---|
| Redessiner la vue d’un mode | « Refais la vue de la météo de Megazillo, avec la prévision sur trois jours. » | le projet : sa vue du mode `weather` |
| Un nouvel écran d’emplacement | « Un écran de démarrage animé pour la Zillominee. » | le projet : un type d’écran pour l’emplacement `splash` |
| Une notification à votre façon | « Une notification qui défile pour hallway. » | le projet : un type de notification |
| Un nouveau mode | « Un mode compte à rebours, réglé depuis Home Assistant. » | le socle (un mode pour tous) ou un projet, puis une vue dans chaque projet qui l’utilise |

Pour un nouveau mode, l’agent propose d’abord une étude : ses données, ses entrées et ses entités, s’il va dans le
socle ou dans un projet, et la vue de chaque projet.

## Ce que l’agent écrit

- **Une vue ou un écran** : une classe C++ dans un composant à elle, dans le projet, enregistrée deux fois sous le
  même nom, en Python (`register_view`, `register_screen`, `register_notification`, avec ses tailles et le schéma de
  ses options) et en C++. Le YAML du projet le choisit.
- **Un mode** : une plateforme de mode (`register_mode_platform`), ses entrées Home Assistant, et ses entités ou ses
  services par une **extension**, jamais écrits à la main ([Une capability ou une extension](/fr/dev/agent/extensions)).

La règle qui ne bouge pas : **rien de propre à une résolution dans le socle**. Un mode du socle ne dessine rien ; ses
vues sont dans les projets.

## Ce qu’il faut vérifier

- Le simulateur montre la vue ou l’écran ; la carte **Tests** de sa page rejoue les écrans d’emplacement (démarrage,
  attente, OTA, hors ligne).
- Le banc de test de la page essaie les options, et refuse une valeur hors des bornes.
- Le miroir rejoué n’a aucune différence.
- Après le changement, le module miroir change d’empreinte : il faut le recopier dans Home Assistant (skill
  `card-deploy`).

Pour le faire à la main : [Un mode et sa vue](/fr/dev/custom/component-mode), [Un écran](/fr/dev/custom/component-screen),
[Écrans, modes et vues](/fr/dev/architecture/screens-modes-views).
