# Le canal web et la page de l’afficheur

Chaque afficheur sert sa propre page web, embarquée dans son firmware : la page d’accueil, le dessin, l’onglet Setup,
l’interface d’ESPHome. Ce que l’utilisateur en voit : [La page web](/fr/user/web/overview). Cette page dit comment elle
est servie, et le **canal web** par lequel elle parle à l’afficheur.

## Sur le serveur web d’ESPHome

Le composant `zilloscope_web` s’appuie sur `web_server_base` d’ESPHome, **sans le forker** :

| Adresse | Ce qu’elle sert |
|---|---|
| `/` | notre page (`page.html` et les vues des onglets de l’afficheur, compressées ensemble dans le firmware), avant le gestionnaire de `web_server` |
| `/zilloscope/info` | la description de l’afficheur : sa taille, ses fonctions, ses onglets, la version du canal |
| `/zilloscope/mirror.js`, `/zilloscope/assets/<nom>-<condensé>` | avec `mirror: true` : le module miroir, et les paquets de ressources qu’il demande ; envoyés par morceaux de 8 Ko, avec une pause après chacun, pour ne pas figer l’animation |
| `/zilloscope/tabs/<onglet>/<script>.js` | un script que la vue d’un onglet charge elle-même, produit à la compilation du firmware ([Sa vue](/fr/dev/custom/component-extension#sa-vue)) |
| `POST /zilloscope/<nom>` | ce à quoi répond une extension, comme les fichiers de la carte mémoire (`files`) : [Les routes](/fr/dev/custom/component-extension#les-routes) |
| un second serveur HTTP d’ESP-IDF, port 81 (`ws_port`) | la **WebSocket** du canal web |
| un repli HTTP | le même canal en requêtes HTTP, quand la WebSocket ne passe pas |

Avec `esphome_ui: true`, `web_server` est chargé pour son C++ seulement (les états par `/events`, le REST des entités,
les journaux) : les onglets Logs et ESPHome de la page les lisent. C’est utile pour un afficheur sans Home Assistant.
L’interface d’origine d’ESPHome est un composant à part, `zilloscope_web_original` : son script, pris à la compilation
dans la page embarquée de l’ESPHome installé, et son onglet ne sont que dans un afficheur qui a son bloc.

```yaml
zilloscope_web:
  esphome_ui: true
  ws_port: 81
  brightness_light: matrix_light   # la luminosité de l’afficheur est celle de cette lumière
  mirror: true                     # l’afficheur en direct dans l’onglet Home (le module miroir embarqué)
  gallery: http://homeassistant.local:8771/gallery/megazillo
  storage: 512KB                   # des images gardées sur l’afficheur
```

## Le canal web

Le canal (`components/zilloscope_web/protocol.h`) porte des messages binaires, en petit-boutiste :

| Octet | Contenu |
|---|---|
| 0 | la version du protocole (2) |
| 1 | le type du message |
| 2 | un numéro de requête (1 à 255) que la réponse reprend ; 0 pour ce que l’appareil envoie de lui-même |
| la suite | le contenu propre au type |

Un message fait au plus 1 024 octets. Les types de base : `HELLO_REQUEST` (le premier message du client), `HELLO` (la
taille, puis chaque fonction avec sa plage de types), `PING` / `PONG`, `ERROR` (un code : `TRUNCATED`, `VERSION`,
`UNKNOWN_TYPE`, `TOO_LONG`, `REFUSED`, `BUSY`). Un message d’une autre version reçoit `ERROR VERSION`.

Les messages sont traités dans la boucle de l’appareil, un à la fois : une fonction peut changer le contrôleur depuis
son gestionnaire.

## Les fonctions

Chaque **fonction** du canal possède une plage de types, annoncée par `HELLO` :

| Fonction | Types | Rôle |
|---|---|---|
| `paint` | 16 à 20 | le dessin : les opérations, le canevas, « dessiné » (attachée par `zilloscope_paint`) |
| `home` | 24 à 29 | l’onglet Home : informations, état, appel d’un service, alimentation, luminosité |
| `storage` | 32 à 39 | les images gardées : liste, enregistrement par morceaux, lecture, suppression ([Le stockage des images](/fr/dev/architecture/image-storage)) |
| `live` | 40 à 42 | les effets live, pour le relais de l’add-on ([Les effets live](/fr/dev/architecture/live-effects)) |
| `setup` | 48 à 55 | les assistants de mise en place |

Une fonction est attachée par le composant qui en a besoin, et son onglet est déclaré par une extension
(`registry.Tab`). La page lit les onglets dans `/zilloscope/info` (`web/embed/src/tabs.ts`, `views.ts`).

## Une seule source pour les numéros

Les numéros du canal (version, en-tête, taille maximale, types, codes d’erreur, plage de chaque fonction) viennent d’un
seul fichier, `components/zilloscope_web/protocol.json`. `tools/gen_protocol.py` en écrit les trois copies :

| Fichier écrit | Pour |
|---|---|
| `protocol_types.h` | l’appareil et le simulateur |
| `web/common/protocol.ts` | la page |
| `addon/relay/src/protocol.rs` | le relais de l’add-on |

`gen_protocol.py --check` et les vecteurs partagés (`tests/web-channel/vectors.txt`) vérifient qu’ils disent la même
chose ([Les fichiers générés](/fr/dev/reference/generated-files)).

## La sécurité

- La WebSocket n’accepte un navigateur que **depuis la page de l’afficheur** (son origine).
- Quand `web_server` demande un mot de passe (`auth:`), la WebSocket demande en plus un **jeton**, tiré au démarrage et
  donné par `/zilloscope/info`, qui est derrière le mot de passe ; le port 81, lui, ne l’est pas.

## La page

La page est construite depuis `web/embed` (`npm run embed`) en un seul fichier, `page.html`. `zilloscope_web` y met les
vues construites des onglets de l’afficheur et compresse le tout dans le firmware. Le simulateur sert la même page. La construire et l’essayer :
[La page de l’afficheur](/fr/dev/tools/web-page).
