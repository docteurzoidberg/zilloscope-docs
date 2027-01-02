# La page de l’afficheur

La page que sert l’afficheur est écrite en TypeScript et Lit dans `web/embed/`, et construite en un seul fichier :
`components/zilloscope_web/page.html`. Les onglets Paint et Files ne sont pas dans ce fichier : chacun est un fichier de
son composant, que `zilloscope_web` ajoute à la page quand il construit le firmware d’un afficheur qui a l’onglet. Comment la page parle à l’afficheur :
[Le canal web](/fr/dev/architecture/web-channel).

## La construire

```sh
cd web && npm run embed
```

Cette commande construit aussi les vues des onglets des composants (`components/zilloscope_paint/paint.js`,
`components/zilloscope_sd/files.js`, `components/zilloscope_web_original/original.js`) : [Sa vue](/fr/dev/custom/component-extension#sa-vue).

Ces fichiers sont **commités** : construire un firmware n’a pas besoin de Node. La page est minifiée de bout en bout (les gabarits
HTML et CSS de Lit, les scripts et les styles inclus, la page elle-même), sur le modèle de la page de `web_server`
d’ESPHome, puis `zilloscope_web` le compresse dans le firmware. Un test (`embed.test.ts`) vérifie que chacun est bien la
construction de ses sources : après un changement de `web/embed/` ou du dossier `web/` d’un composant, relancez `npm run embed`.

| Dossier de `web/embed/src/` | Contenu |
|---|---|
| `channel.ts` | le canal web, WebSocket ou repli HTTP |
| `tabs.ts`, `views.ts` | les onglets, lus dans `/zilloscope/info` |
| `home/`, `setup/`, `esphome/` | les onglets Home, Setup, ESPHome |
| `page.ts` | ce que la page partage avec les vues des autres onglets |
| `elements/` | les éléments partagés |

## Le miroir embarqué

Avec `mirror: true` dans le bloc `zilloscope_web:` du YAML de l’appareil, le module miroir du projet est embarqué dans
le firmware et servi sur `/zilloscope/mirror.js` : l’onglet Home montre l’afficheur en direct. Il pèse environ 740 Ko
compressé pour Megazillo ([Configuration et WebAssembly](/fr/dev/tools/config-and-wasm)), sans les images des effets :
il les demande à l’afficheur, sous `/zilloscope/assets/`, quand un effet qui en a démarre.

Le navigateur garde la page, le module et ces images. À chaque ouverture, il demande seulement si la page et le module ont
changé (un ETag, le condensé de leur contenu) : l’afficheur ne les renvoie qu’après une mise à jour du firmware.

## L’essayer

**Sur le simulateur.** Le simulateur sert la page de l’afficheur sur son `web_port` (8783 pour Megazillo), depuis ses
sources, par Vite : elle se recharge à chaque changement. `ZS_WEB_PAGE=built` sert plutôt le `page.html` construit,
comme le firmware. Les messages passent par le canal web de l’appareil simulé : la page dessine sur le simulateur
comme sur l’afficheur.

**Sur un afficheur.** Pour essayer les sources contre un vrai afficheur, sans le reflasher :

```sh
cd web && ZS_DEVICE=<adresse> npx vite --config embed/vite.config.ts
```

Vite sert les sources et passe à l’afficheur ses routes (ses informations, le repli HTTP, l’interface d’ESPHome) ; la
WebSocket va droit à l’afficheur.

## Ses tests

`npm test` dans `web/` lance les tests de la page : ses messages face aux vecteurs partagés avec l’appareil et le relais
(`vectors.test.ts`), le canal, les onglets, les journaux, et la page construite. `run_tests.py` les lance aussi.
