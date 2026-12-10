# Les skills du dépôt

Un **skill** est une marche à suivre que Claude Code charge avant une tâche : les commandes, les règles, les pièges,
ce qu’il faut vérifier. Le dépôt en a de deux sortes : ceux qui sont dans git, les mêmes pour tous, et ceux que
`/setup` écrit pour votre machine, depuis des gabarits.

## Dans git

| Skill | Quand il se charge | Ce qu’il fait |
|---|---|---|
| `setup` | vous tapez `/setup` ou `/setup check` | prépare votre environnement et écrit les autres skills ([/setup](/fr/dev/start/setup)) |
| `new-effect` | écrire, porter, maquetter ou accélérer un effet | maquettes animées d’abord, puis le C++ sur les kits de dessin, le budget de dessin et la mesure ([Écrire un effet](/fr/dev/agent/new-effect)) |
| `zilloscope-review` | relire le dépôt par domaine | une revue en lecture seule, puis les corrections lot par lot ([Relire le dépôt](/fr/dev/agent/review)) |

## Écrits par `/setup`

Chacun n’est écrit que si votre machine et vos réponses le permettent ; `/setup` dit pourquoi il en laisse un de côté.

| Skill | Il lui faut | Ce qu’il fait |
|---|---|---|
| `simulator` | Node, emsdk, ESPHome (ou l’image Docker) | construire, lancer, arrêter, surveiller et tester les simulateurs |
| `card-deploy` | Home Assistant ; Node, emsdk, ESPHome | construire la carte et les modules miroirs, copier ceux qui ont changé, monter la version de la ressource du tableau de bord |
| `cast-addon` | Home Assistant avec un Supervisor (HA OS ou Supervised) ; Rust et sa cible musl (ou l’image) | reconstruire l’add-on Cast, le copier, installer la mise à jour, ajouter un afficheur à ses options |
| `new-display` | rien | créer un projet d’afficheur et le mener jusqu’à Home Assistant ([Créer un afficheur](/fr/dev/agent/new-display)) |

Ces skills portent les faits de votre installation : votre méthode de copie, votre Home Assistant, vos afficheurs. Ils
vivent dans `.claude/skills/`, hors de git.

## Les charger

L’agent charge un skill de lui-même quand votre demande correspond à sa description ; vous pouvez aussi le nommer
(« avec le skill simulator, … »). Un skill nouvellement écrit apparaît dans une nouvelle session de Claude Code.

## Les changer

| Vous voulez | Où |
|---|---|
| Changer un skill pour tout le monde | son gabarit, `.claude/setup/templates/<skill>/SKILL.md`, puis `/setup` pour le récrire chez vous ; un skill de git, directement dans `.claude/skills/<skill>/` |
| Changer un skill pour vous seul | votre copie dans `.claude/skills/<skill>/` : `/setup` refuse ensuite de l’écraser sans votre accord |
| Voir si vos skills sont à jour après un `git pull` | `/setup check` |

La suite : [essayer et livrer](/fr/dev/agent/try-and-ship).
