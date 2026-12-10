# Et ensuite

Un simulateur tourne, Home Assistant le voit. La suite dépend de ce que vous voulez faire.

| Vous voulez | Avec l’agent | Pour comprendre ou le faire à la main |
|---|---|---|
| Savoir comment travailler avec l’agent | [Travailler avec l’agent](/fr/dev/agent/working), [Les skills du dépôt](/fr/dev/agent/skills) | |
| Créer votre afficheur, d’une autre taille | [Créer un afficheur](/fr/dev/agent/new-display) | [Un nouvel afficheur](/fr/dev/tools/new-display), [Construire un afficheur](/fr/dev/build/hardware) |
| Écrire un effet | [Écrire un effet](/fr/dev/agent/new-effect) | [Un effet, pas à pas](/fr/dev/custom/component-effect), [Rapide sur l’ESP32](/fr/dev/custom/component-performance) |
| Un mode, une vue, un écran | [Un mode, une vue, un écran](/fr/dev/agent/modes-and-screens) | [Un mode et sa vue](/fr/dev/custom/component-mode), [Un écran](/fr/dev/custom/component-screen) |
| Ajouter du matériel ou une fonction | [Une capability ou une extension](/fr/dev/agent/extensions) | [Une extension](/fr/dev/custom/component-extension), [Extensions et capabilities](/fr/dev/architecture/extensions) |
| Essayer sur Home Assistant, puis sur l’appareil | [Essayer et livrer](/fr/dev/agent/try-and-ship) | [La carte](/fr/dev/tools/card), [L’add-on Cast](/fr/dev/tools/cast-addon), [Compiler et flasher](/fr/dev/build/compile-and-flash) |
| Comprendre le socle | | [Vue d’ensemble](/fr/dev/architecture/overview), [Pas et déterminisme](/fr/dev/architecture/steps-and-determinism) |
| Les options du YAML | | [Les options YAML](/fr/dev/reference/yaml) |

Quoi que vous changiez, deux règles du dépôt vous suivent, et l’agent les applique de lui-même :

- **Les garanties** : l’appareil, le simulateur et les miroirs dessinent les mêmes pixels. Les tests le vérifient
  ([Les garanties](/fr/dev/architecture/guarantees)).
- **La documentation** : un changement qui touche ce qu’elle décrit la met à jour dans le même travail
  ([Tenir la documentation à jour](/fr/dev/agent/docs)).
