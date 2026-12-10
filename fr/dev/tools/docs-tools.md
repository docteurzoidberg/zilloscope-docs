# Les outils de la documentation

Ce site est un dépôt à part, `zilloscope-docs`, construit avec VitePress et publié sur GitHub Pages à chaque push sur
`main`. Ses outils tiennent sa table, ses deux langues et ses illustrations. Le travail avec l’agent :
[Tenir la documentation à jour](/fr/dev/agent/docs).

```sh
npm install
npm run dev        # le site en local, rechargé à chaque changement
npm test           # les deux langues ensemble, la carte des illustrations
npm run build      # le site dans .vitepress/dist ; les liens morts y sont refusés
```

## La table

`.vitepress/toc.ts` est la table du site : chaque section, chaque page, son titre et sa description dans les deux
langues. La barre latérale, l’accueil et les pages de section en sont tirés.

Une page pas encore écrite est servie quand même, **en construction** : sa description, et la liste de ce qu’elle
contiendra (`planned`). Une page se décrit donc dans `toc.ts` avant d’être écrite.

## Les deux langues

L’anglais est à la racine, le français sous `fr/`, avec **les mêmes noms de fichiers**. Les pages se rédigent en
français, puis se traduisent.

| Commande | Effet |
|---|---|
| `npm run check` | refuse une page sans sa jumelle, et une page qui a changé sans l’autre depuis que la paire a été acceptée |
| `npm run languages:accept` | accepte toutes les paires dont les deux pages ont changé |
| `npm run languages:accept -- guide/x.md` | accepte ces paires, même si une seule page a changé (une coquille) |

L’état accepté est dans `.vitepress/translations.json` : le condensé des deux pages de chaque paire. Une page pas
encore traduite tient le texte de l’autre langue et `untranslated: true` dans son en-tête : un bandeau le dit au
lecteur.

## Les illustrations

Megazillo est l’afficheur de référence : ses images illustrent tout le site. Elles se dessinent depuis
`zilloscope-sdk` ([Les enregistrements](/fr/dev/tools/recording)) et se commitent dans `public/media/` :

```sh
cd ../zilloscope-sdk/web && npm run illustrate -- megazillo
```

**`illustrations/MAP.md`** liste chaque illustration du site : ce qu’elle montre, les pages qui s’en servent, comment
la refaire, et ce dont elle dépend dans `zilloscope-sdk`. `npm run illustrations:check` (lancé par `npm test`) vérifie
que la carte correspond au site : chaque image a sa ligne, chaque page qui montre une image est listée.

Une illustration ne porte pas de texte propre à une langue : les mêmes images servent aux deux. Les captures de Home
Assistant, elles, existent dans chaque langue (`scripts/ha-dashboard.py`), comme les cartes sociales
(`scripts/social-card.py`).
