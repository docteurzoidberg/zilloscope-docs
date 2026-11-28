---
layout: page
markdownStyles: false
title: Quel guide ?
guides:
  title: Quel guide ?
  text: La documentation tient en deux guides, selon ce que vous voulez faire de votre afficheur.
  cards:
    - guide: user
      title: Guide utilisateur
      who: Pour qui a un afficheur, ou va en monter un, et veut s’en servir avec Home Assistant.
      points:
        - Ce qu’il vous faut, flasher l’afficheur et le mettre à jour
        - L’ajouter à Home Assistant, sa carte, ses services et ses notifications
        - Choisir ses modes, ses effets et ses réglages, sans écrire de code
        - Lui envoyer des images en E1.31 ou en DLNA
      note: Aucune programmation nécessaire.
      action: { text: Ouvrir le guide utilisateur, link: /fr/user/start/what-is-zilloscope }
    - guide: dev
      title: Guide développeur
      who: Pour qui veut programmer un afficheur, ou en concevoir un nouveau.
      points:
        - Le dépôt, le simulateur et ses outils
        - Écrire ses modes, ses effets et ses écrans en C++
        - Construire un afficheur de toute taille, en WS2812 ou en HUB75
        - L’architecture du socle, la référence, contribuer
      note: Du C++, du YAML ESPHome et un peu de ligne de commande.
      action: { text: Ouvrir le guide développeur, link: /fr/dev/start/overview }
---

<ZsGuides />
