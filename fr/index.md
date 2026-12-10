---
layout: home
markdownStyles: false
home:
  hero:
    badges:
      - { label: Construit sur, name: ESPHome, link: "https://esphome.io" }
      - { label: Fait pour, name: Home Assistant, link: "https://www.home-assistant.io" }
    title: BONJOUR, MAISON.
    text: Des afficheurs à matrice de LED pour Home Assistant, sur ESPHome. Derrière ce texte, un véritable enregistrement d’un afficheur.
    next: Voir avec Home Assistant
    features:
      title: CE QU’IL FAIT
      groups:
        - title: Sur l’afficheur
          items:
            - { name: Modes d’affichage, text: "Horloge, météo, effets, chacun avec sa vue.", visual: modes }
            - { name: Effets, text: "Une dizaine d’effets animés, avec leurs options.", visual: effects }
            - { name: Notifications, text: "Information, avertissement, alerte ; durée et file d’attente.", visual: doorbell }
            - { name: Streaming LED, text: "Réception E1.31 (sACN), avec des priorités entre sources.", visual: stream }
            - { name: Écrans système, text: "Démarrage, heure, progression de l’OTA, hors ligne.", visual: system }
        - title: Avec Home Assistant
          items:
            - { name: Intégration native, text: "Un appareil ESPHome : des entités et 11 services.", visual: entities }
            - { name: Carte de tableau de bord, text: "Un miroir en direct de l’afficheur.", visual: card }
            - { name: Add-on Cast, text: "Diffusion depuis un téléphone (DLNA), relais E1.31.", visual: cast }
        - title: Pour construire le vôtre
          items:
            - { name: Simulateur, text: "Les mêmes pixels que l’appareil, dans Home Assistant aussi.", visual: simulator }
            - { name: Votre code, text: "Modes, effets et écrans en composants C++.", visual: code }
            - { name: Lambdas YAML, text: "Des effets rapides, écrits dans le YAML.", soon: bientôt, visual: lambda }
            - { name: Toutes tailles, text: "WS2812 ou HUB75 ; OTA, luminosité et consommation.", visual: sizes }
    actions:
      - { text: Utiliser un afficheur, link: /fr/user/start/what-is-zilloscope, kind: primary }
      - { text: Construire le vôtre, link: /fr/dev/start/overview }
  story:
    title: Vos automatisations, au mur.
    text: Un afficheur Zilloscope est un appareil ESPHome. Home Assistant le découvre, lit ses capteurs et appelle ses services. La sonnette sonne, l’afficheur le dit.
    actions:
      - { text: Intégration à Home Assistant, link: /fr/user/home-assistant/overview, kind: primary }
      - { text: Les services, link: /fr/user/home-assistant/services }
    automation:
      name: Sonnette sur l’afficheur
      state: Active
      when_label: QUAND
      when: on appuie sur la sonnette
      then_label: ALORS
      content: "DING DONG ! QUELQU'UN SONNE"
    steps:
      - { title: Le simulateur sur son PC, text: "Les mêmes pixels que l’appareil, dans le navigateur." }
      - { title: L’ajouter à Home Assistant, text: "Découvert comme tout appareil ESPHome, avec sa carte." }
      - { title: Flasher le vrai, text: "Le même YAML, vos LED, par USB puis par OTA." }
    next: Construire le vôtre
  build:
    title: À VOUS DE JOUER.
    text: Tout est dans le dépôt, et tout est documenté. Commencez par le simulateur, puis faites de l’afficheur le vôtre.
    points:
      - { title: Votre afficheur, text: "Des WS2812 ou des dalles HUB75, de toute taille : un nouveau projet tient en quelques commandes.", visual: terminal }
      - { title: Vos effets et vos écrans, text: "En C++ dans un composant, dessinés pareil sur l’appareil, le simulateur et la carte.", visual: editor }
      - { title: Votre Home Assistant, text: "Des entités, des services, une carte et un add-on pour l’E1.31 et le DLNA.", visual: card }
      - { title: Avec votre LLM préféré, link: /fr/dev/agent/working, text: "Une commande, /setup, écrit pour votre agent de code des skills adaptés à votre poste : un nouvel afficheur, le simulateur, la carte, l’add-on. Bientôt : piloter l’afficheur lui-même par MCP.", visual: agent }
    action: { text: Lire la documentation, link: /fr/guides }
---

<ZsHome />
