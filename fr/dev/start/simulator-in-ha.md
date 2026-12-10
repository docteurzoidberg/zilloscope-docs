# Le simulateur dans Home Assistant

Le simulateur répond à l’API native d’ESPHome : Home Assistant l’ajoute comme un appareil, avec ses entités et ses
services, et sa carte le montre comme un vrai afficheur. C’est la façon de mettre au point un tableau de bord ou une
automatisation sans matériel.

## Avec l’agent

```text
Ajoute le simulateur de Megazillo à Home Assistant.
Fais le tableau de bord du simulateur de la Zillominee.
```

L’agent suit vos réponses à `/setup` : il n’annonce un simulateur en mDNS qu’avec votre accord, et ne change votre
Home Assistant que dans les limites que vous avez fixées.

## L’ajouter

Deux façons :

- **Par mDNS** : le simulateur s’annonce sur le réseau sous le nom `<nom>-sim` (`megazillo-sim`), et Home Assistant le
  propose dans ses appareils découverts. L’annonce se règle par `"mdns"` dans `<nom>.simulator.json`, ou à chaque
  lancement par `run --mdns` ou `--no-mdns` (`ZS_MDNS` passe devant). Elle n’est pas possible dans un conteneur de
  Docker Desktop.
- **Par son adresse** : dans Home Assistant, ajoutez l’intégration ESPHome avec l’adresse de votre PC et le port de
  l’API du simulateur (6054 pour Megazillo).

Le reste se passe comme pour un appareil : [Ajouter l’appareil](/fr/user/home-assistant/device).

> [!WARNING]
> Le simulateur démarre sans clé de chiffrement : Home Assistant en pose une à l’ajout, gardée ensuite dans
> `web/simulator/.state/<nom>/api_key`. Tant qu’aucune clé n’est posée, n’importe quel client du réseau peut en poser
> une, ou s’y connecter en clair. Ajoutez-le depuis un réseau de confiance.

**Une MAC à lui.** Home Assistant reconnaît un appareil à sa MAC. Sans `"mac"` dans son `simulator.json`, un
simulateur prend la MAC par défaut, celle de la Zillominee simulée : un autre simulateur ajouté avec elle reprendrait
son entrée. Donnez à chaque nouveau simulateur la sienne (Megazillo : `"mac": "02:4D:5A:00:00:01"`). De même, Home
Assistant retient le port de l’API : ne le changez pas pour un appareil déjà ajouté.

## Ce que voit Home Assistant

L’appareil s’appelle « Megazillo Simulator » (`"friendly_name"` pour un autre nom). Il a **les mêmes entités et
services que l’appareil réel** : toutes celles du socle que déclare le YAML, celles des extensions et des capabilities,
avec les mêmes catégories. Les entrées sont réelles : le mode météo lit l’entité météo de votre Home Assistant.

`api_check.py` compare ce que voit Home Assistant à une liste de référence du dépôt
([Flux de test et API](/fr/dev/tools/stream-and-api)).

## La carte et son banc de test

La [carte](/fr/user/home-assistant/card) montre le simulateur comme un appareil. Avec l’option `simulator:`, elle
reçoit aussi le banc de test de la page du simulateur, replié sous l’afficheur.

La carte joint alors le simulateur par l’adresse de votre PC (`ZS_PC_HOST`). Le simulateur n’accepte d’être piloté
que par sa propre page et par celles de Home Assistant à l’adresse `ZS_HA_HOST` (http et https, port 8123). Si vous
ouvrez Home Assistant par une autre adresse, ajoutez-la à `ZS_SIM_ORIGINS` dans `.env` (ou `"origins"` dans
`<nom>.simulator.json`), puis relancez le simulateur.

## Simulateur et appareil ensemble

Le simulateur et l’appareil réel peuvent être dans Home Assistant en même temps : leurs noms diffèrent (« Megazillo »
et « Megazillo Simulator »), leurs entités aussi (`*.megazillo_*` et `*.megazillo_simulator_*`).

Chaque projet écrit son tableau de bord, avec une vue pour l’appareil et une pour son simulateur :

```sh
python3 projects/megazillo/home-assistant/dashboard.py --lang fr
```

Le tableau de bord est écrit dans `build/dashboards/megazillo.yaml` (`--json` pour le JSON), libellés en français ou
en anglais selon `--lang`, sinon `ZS_LANG`. Collez-le dans un tableau de bord de Home Assistant, en mode YAML.

La suite : [et ensuite](/fr/dev/start/next-steps).
