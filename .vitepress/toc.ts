/* The table of contents of the site, in both languages: two guides, the user
   guide (a display at home, its Home Assistant integration: /user/) and the developer guide (the repository, its tools,
   the code: /dev/), every page planned with what it will cover. The navigation bar and the sidebar are built from it; a page not written yet is served as an
   "under construction" page (stubs.ts), so that the whole tree can be reviewed before it is written. Sections and
   pages marked toSort are still to be kept or dropped. */

type Text = { en: string; fr: string };

export interface TocPage {
  path: string;   // without the language prefix nor ".md": "guide/install"
  title: Text;
  about: Text;    // what the page will cover
  toSort?: boolean;
  // While the page is not written: the list of what will be added, shown on its "under construction" page
  planned?: { en: string[]; fr: string[] };
}

export type Guide = 'user' | 'dev';

export const GUIDES: Record<Guide, { title: Text }> = {
  user: { title: { en: 'User guide', fr: 'Guide utilisateur' } },
  dev: { title: { en: 'Developer guide', fr: 'Guide développeur' } },
};

export interface TocSection {
  key: string;
  guide: Guide;
  title: Text;
  toSort?: boolean;
  pages?: TocPage[];
  groups?: { title: Text; pages: TocPage[] }[];
}

const page = (path: string, en: string, fr: string, aboutEn: string, aboutFr: string, toSort = false): TocPage =>
  ({ path, title: { en, fr }, about: { en: aboutEn, fr: aboutFr }, toSort });

export const TOC: TocSection[] = [
  // ---- user guide
  {
    key: 'start',
    guide: 'user',
    title: { en: 'Getting started', fr: 'Prise en main' },
    pages: [
      page('user/start/what-is-zilloscope', 'What is Zilloscope?', 'Qu’est-ce que Zilloscope ?',
        'What a display is and does, the displays that exist, the two guides.',
        'Ce qu’est et ce que fait un afficheur, les afficheurs qui existent, les deux guides.'),
      {
        ...page('user/start/requirements', 'What you need', 'Ce qu’il vous faut',
          'The hardware, Home Assistant, the tools and the network needed before starting.',
          'Le matériel, Home Assistant, les outils et le réseau nécessaires avant de commencer.'),
        planned: {
          en: [
            'The display: the hardware of a project (Megazillo, the Zillominee…), assembled.',
            'Home Assistant, any installation: the time, the weather and the card come from it.',
            'To flash and update: the ESPHome Device Builder app; a USB cable and a browser that can talk serial (Chrome, Edge) for the first flash.',
            'The network: the display and Home Assistant on the same local network (mDNS discovery).',
            'Optional, casting: the Zilloscope Cast add-on, on Home Assistant OS or Supervised, amd64.',
            'Optional, pixel streams: an E1.31 sender (xLights, pixel-cast…).',
            'Each line linking to the page that gives the details.',
          ],
          fr: [
            'L’afficheur : le matériel d’un projet (Megazillo, la Zillominee…), monté.',
            'Home Assistant, une installation quelconque : l’heure, la météo et la carte en viennent.',
            'Pour flasher et mettre à jour : l’application ESPHome Device Builder ; un câble USB et un navigateur qui sait parler en série (Chrome, Edge) pour le premier flash.',
            'Le réseau : l’afficheur et Home Assistant sur le même réseau local (découverte mDNS).',
            'En option, la diffusion : l’add-on Zilloscope Cast, sur Home Assistant OS ou Supervised, amd64.',
            'En option, les flux de pixels : un émetteur E1.31 (xLights, pixel-cast…).',
            'Chaque ligne renvoyant à la page qui détaille.',
          ],
        },
      },
      page('user/start/everyday-use', 'Everyday use', 'Au quotidien',
        'Modes, effects, brightness, display on and off, notifications: what a display does once in Home Assistant.',
        'Modes, effets, luminosité, écran allumé ou éteint, notifications : ce que fait un afficheur une fois dans Home Assistant.'),
    ],
  },
  {
    key: 'firmware',
    guide: 'user',
    title: { en: 'Installing the firmware', fr: 'Installer le firmware' },
    pages: [
      {
        ...page('user/firmware/flash', 'Flashing the display', 'Flasher l’afficheur',
          'The project’s YAML and its secrets, the first flash by USB, the first start.',
          'Le YAML du projet et ses secrets, le premier flash par USB, le premier démarrage.'),
        planned: {
          en: [
            'The YAML of the project and its secrets (Wi-Fi, the API key).',
            'The first flash by USB, from ESPHome Device Builder or a browser (Chrome, Edge).',
            'What the display shows at its first start, then adding it to Home Assistant.',
          ],
          fr: [
            'Le YAML du projet et ses secrets (Wi-Fi, clé de l’API).',
            'Le premier flash par USB, depuis ESPHome Device Builder ou un navigateur (Chrome, Edge).',
            'Ce que montre l’afficheur à son premier démarrage, puis son ajout à Home Assistant.',
          ],
        },
      },
      {
        ...page('user/firmware/update', 'Updating', 'Mettre à jour',
          'Updates over the network (OTA), from another ESPHome firmware, the card’s module to copy again.',
          'Les mises à jour par le réseau (OTA), depuis un autre firmware ESPHome, le module de la carte à recopier.'),
        planned: {
          en: [
            'Updates over the network (OTA) from ESPHome Device Builder, and the update screen.',
            'After a new firmware: copying the card’s module again, otherwise the card says “built from another configuration”.',
            'An interrupted update.',
          ],
          fr: [
            'Les mises à jour par le réseau (OTA) depuis ESPHome Device Builder, et l’écran de mise à jour.',
            'Après un nouveau firmware : recopier le module de la carte, sinon la carte affiche « built from another configuration ».',
            'Une mise à jour interrompue.',
          ],
        },
      },
    ],
  },
  {
    key: 'home-assistant',
    guide: 'user',
    title: { en: 'Home Assistant integration', fr: 'Intégration à Home Assistant' },
    pages: [
      page('user/home-assistant/overview', 'Overview', 'Vue d’ensemble',
        'How a display connects to Home Assistant: ESPHome native API, entities, services, inputs, card, add-on; a diagram.',
        'Comment un afficheur se branche à Home Assistant : API native d’ESPHome, entités, services, entrées, carte, add-on ; un schéma.'),
      page('user/home-assistant/device', 'Adding the device', 'Ajouter l’appareil',
        'ESPHome discovery, API key, names of the entities and services, homeassistant_states for the modes’ inputs.',
        'Découverte ESPHome, clé de l’API, noms des entités et des services, homeassistant_states pour les entrées des modes.'),
      page('user/home-assistant/card', 'The card', 'La carte',
        'Lovelace resource and its version, options (device, led, frame, relay, delay, simulator…), LED presets, mirror, test bench.',
        'Ressource Lovelace et sa version, options (device, led, frame, relay, delay, simulator…), préréglages LED, miroir, banc de test.'),
      page('user/home-assistant/dashboard', 'The dashboard', 'Le tableau de bord',
        'The dashboard each project provides, and how to adapt it.',
        'Le tableau de bord fourni par chaque projet, et comment l’adapter.'),
      page('user/home-assistant/entities', 'Entities', 'Les entités',
        'Published sensors, switch, brightness, notification fields; the paint extension’s button and image count.',
        'Capteurs publiés, interrupteur, luminosité, champs de notification ; le bouton et le nombre d’images de l’extension paint.'),
      page('user/home-assistant/services', 'Services', 'Les services',
        'The 11 services: mode, mode_next, mode_prev, start_effect, stop_effect, next_effect, previous_effect, notify, notify_timed, start_stream, stop_stream; with the paint extension, paint_show and paint_clear.',
        'Les 11 services : mode, mode_next, mode_prev, start_effect, stop_effect, next_effect, previous_effect, notify, notify_timed, start_stream, stop_stream ; avec l’extension paint, paint_show et paint_clear.'),
      page('user/home-assistant/notifications', 'Notifications', 'Les notifications',
        'Types, scrolling, duration, queue.',
        'Types, défilement, durée, file d’attente.'),
      page('user/home-assistant/automations', 'Automations', 'Automatisations',
        'Examples: doorbell, washing machine done, morning weather, an effect in the evening.',
        'Exemples : sonnette, fin de lave-linge, météo du matin, effet le soir.'),
      page('user/home-assistant/cast-addon', 'The Cast add-on', 'L’add-on Cast',
        'Add-on repository, options (displays, universes, ports, priorities), one media_player per display, updates.',
        'Dépôt d’add-ons, options (afficheurs, univers, ports, priorités), un media_player par afficheur, mise à jour.'),
    ],
  },
  {
    key: 'customize',
    guide: 'user',
    title: { en: 'Customizing your display', fr: 'Personnaliser votre afficheur' },
    pages: [
      {
        ...page('user/customize/modes', 'Modes', 'Les modes',
          'Choosing the modes, their order, the default mode; the clock’s and the weather’s options; the paint mode and its extension.',
          'Choisir les modes, leur ordre, le mode par défaut ; les options de l’horloge et de la météo ; le mode paint et son extension.'),
        planned: {
          en: [
            'Choosing the modes, their order and the default mode, in the project’s YAML.',
            'The clock’s options (style, colours) and the weather’s entity.',
          ],
          fr: [
            'Choisir les modes, leur ordre et le mode par défaut, dans le YAML du projet.',
            'Les options de l’horloge (style, couleurs) et l’entité de la météo.',
          ],
        },
      },
      {
        ...page('user/customize/effects', 'Effects', 'Les effets',
          'The list of effects, their names, their order and their options.',
          'La liste des effets, leurs noms, leur ordre et leurs options.'),
        planned: {
          en: [
            'The list of effects, their names and their order.',
            'Each effect’s options (speed, style…).',
          ],
          fr: [
            'La liste des effets, leurs noms et leur ordre.',
            'Les options de chaque effet (vitesse, style…).',
          ],
        },
      },
      {
        ...page('user/customize/settings', 'Names and settings', 'Noms et réglages',
          'The names seen by Home Assistant, the maximum brightness, the first E1.31 universe, the capabilities (optional hardware functions).',
          'Les noms vus par Home Assistant, la luminosité maximale, le premier univers E1.31, les capabilities (fonctions matérielles optionnelles).'),
        planned: {
          en: [
            'The names seen by Home Assistant (entities).',
            'The maximum brightness.',
            'The first E1.31 universe.',
            'Compiling and updating after a change; what stays in the developer guide (new effects, screens).',
          ],
          fr: [
            'Les noms vus par Home Assistant (entités).',
            'La luminosité maximale.',
            'Le premier univers E1.31.',
            'Compiler et mettre à jour après un changement ; ce qui reste au guide développeur (nouveaux effets, écrans).',
          ],
        },
      },
      page('user/customize/web-page', 'The display’s web page', 'La page de l’afficheur',
        'The page each display serves: its tabs (home, paint with the paint extension’s block zilloscope_paint:, setup when an extension has a setup assistant, those its extensions bring, logs, ESPHome; #setup in the address opens that tab), the zilloscope_web options, the images kept on the display, who can connect.',
        'La page que sert chaque afficheur : ses onglets (accueil, dessin avec le bloc zilloscope_paint: de l’extension paint, mise en place quand une extension a un assistant, ceux qu’apportent ses extensions, journaux, ESPHome ; #setup dans l’adresse ouvre cet onglet), les options de zilloscope_web, les images gardées sur l’afficheur, qui peut s’y connecter.'),
    ],
  },
  {
    key: 'streaming',
    guide: 'user',
    title: { en: 'Streaming images', fr: 'Diffuser des images' },
    pages: [
      page('user/streaming/e131', 'Sending pixels (E1.31)', 'Envoyer des pixels (E1.31)',
        'Where to send, pixels and universes, pixel-cast, xLights, the stream mode.',
        'Où envoyer, pixels et univers, pixel-cast, xLights, le mode stream.'),
      page('user/streaming/priorities', 'Several sources', 'Plusieurs sources',
        'Priorities, end of stream.',
        'Priorités, fin de flux.'),
      page('user/streaming/relay-and-dlna', 'Relay and DLNA', 'Relais et DLNA',
        'The Cast add-on: relay, casting from a phone.',
        'L’add-on Cast : relais, diffusion DLNA depuis un téléphone.'),
    ],
  },
  {
    key: 'projects',
    guide: 'user',
    title: { en: 'Projects using Zilloscope', fr: 'Projets avec Zilloscope' },
    pages: [
      {
        ...page('user/projects/index', 'All projects', 'Tous les projets',
          'The list of the projects, each with a card: image, name, size, hardware, creator, link to its page.',
          'La liste des projets, chacun avec une carte : image, nom, taille, matériel, créateur, lien vers sa page.'),
        planned: {
          en: [
            'A card for each project: animated image, name, size, hardware, creator, link to its page.',
            'To begin with, the Zillominee and Megazillo; other projects will be added.',
            'The list builds itself from the header of each project page: a new project is one more page.',
          ],
          fr: [
            'Une carte par projet : image animée, nom, taille, matériel, créateur, lien vers sa page.',
            'Pour commencer, la Zillominee et Megazillo ; d’autres projets s’ajouteront.',
            'La liste se construit seule à partir de l’en-tête de chaque page de projet : un nouveau projet n’est qu’une page de plus.',
          ],
        },
      },
      {
        ...page('user/projects/zillominee', 'Zillominee', 'Zillominee',
          '35 × 25 (WS2815, ESP32): creator, story, hardware, YAML, screens and their styles.',
          '35 × 25 (WS2815, ESP32) : créateur, histoire, matériel, YAML, écrans et leurs styles.'),
        planned: {
          en: [
            'Its creator, DrZoid, and the story of the display.',
            'The hardware: an ESP32 and a 35 × 25 WS2812 matrix (875 LEDs) wired as a serpentine, the picture turned by 180°, a power relay.',
            'Its YAML on the Zilloscope base.',
            'Its screens and views, with their styles; its modes (time, meteo, effects) and its effects.',
            'An image from its simulator; photos of the display later.',
            'A link to its firmware, in the zilloscope-sdk repository.',
          ],
          fr: [
            'Son créateur, DrZoid, et l’histoire de l’afficheur.',
            'Le matériel : un ESP32 et une matrice WS2812 de 35 × 25 (875 LED) câblée en serpentin, l’image tournée de 180°, un relais d’alimentation.',
            'Son YAML sur le socle Zilloscope.',
            'Ses écrans et ses vues, avec leurs styles ; ses modes (time, meteo, effects) et ses effets.',
            'Une image tirée de son simulateur ; des photos de l’afficheur plus tard.',
            'Un lien vers son firmware, dans le dépôt zilloscope-sdk.',
          ],
        },
      },
      {
        ...page('user/projects/megazillo', 'Megazillo', 'Megazillo',
          '192 × 64 (HUB75, ESP32-S3): creator, story, hardware, YAML, screens, effects.',
          '192 × 64 (HUB75, ESP32-S3) : créateur, histoire, matériel, YAML, écrans, effets.'),
        planned: {
          en: [
            'A project in progress: the panels and the Waveshare board are in hand and the firmware runs on them; the enclosure is designed in Fusion, its parts not printed yet.',
            'Its creator, DrZoid, and the story of the display.',
            'The hardware: six 64 × 32 HUB75 panels with a 2.5 mm pitch (192 × 64 pixels, 480 × 160 mm), a Waveshare ESP32-S3-RGB-Matrix board; panels with green and blue swapped (RBG order), chained in a serpentine with the bottom row upside down, for short ribbons.',
            'The panels at 30 frames a second: esp-hub75 0.4.0 from Megazillo’s fork (github.com/docteurzoidberg/esp-hub75, tag v0.4.0-fastdraw.1), whose whole-frame drawing sends a frame in 13.7 ms instead of 29; the YAML takes it by git, nothing to install. The HUB75 clock at 16 MHz (77 refreshes a second; 11.6 ms a frame at 20 MHz): at 20 MHz, the DMA reading the frames from PSRAM ran short under the heaviest effects and the panels went dark until a restart.',
            'The enclosure: 3D printed on a Snapmaker U1, retro military style, khaki frame, smoked acrylic front without a grid.',
            'Its YAML on the Zilloscope base; the reference display of this site, shown by its simulator.',
            'Its screens and its 26 effects, as animated images.',
            'Links to its repositories: its firmware in zilloscope-sdk, and its hardware in github.com/docteurzoidberg/megazillo (studies, datasheets, the enclosure designed in Fusion, printing); and to the 3D mockup of the enclosure, assembled or exploded (docteurzoidberg.github.io/megazillo/?lang=en).',
          ],
          fr: [
            'Un projet en cours : les dalles et la carte Waveshare sont là et le firmware tourne dessus ; le boîtier est conçu dans Fusion, ses pièces pas encore imprimées.',
            'Son créateur, DrZoid, et l’histoire de l’afficheur.',
            'Le matériel : six panneaux HUB75 de 64 × 32 au pas de 2,5 mm (192 × 64 pixels, 480 × 160 mm), une carte Waveshare ESP32-S3-RGB-Matrix ; des dalles au vert et au bleu échangés (ordre RBG), chaînées en serpentin avec la rangée du bas à l’envers, pour des nappes courtes.',
            'Les dalles à 30 images par seconde : esp-hub75 0.4.0 pris dans le fork de Megazillo (github.com/docteurzoidberg/esp-hub75, tag v0.4.0-fastdraw.1), dont le dessin d’une image entière l’envoie en 13,7 ms au lieu de 29 ; le YAML le prend par git, rien à installer. L’horloge HUB75 à 16 MHz (77 rafraîchissements par seconde ; 11,6 ms par image à 20 MHz) : à 20 MHz, le DMA qui lit les images en PSRAM manquait de débit sous les effets les plus lourds, et les dalles restaient noires jusqu’au redémarrage.',
            'Le boîtier : imprimé en 3D sur une Snapmaker U1, style rétro militaire, cadre kaki, façade en acrylique fumé sans grille.',
            'Son YAML sur le socle Zilloscope ; l’afficheur de référence de ce site, montré par son simulateur.',
            'Ses écrans et ses 26 effets, en images animées.',
            'Les liens vers ses dépôts : son firmware dans zilloscope-sdk, et son matériel dans github.com/docteurzoidberg/megazillo (études, fiches, boîtier conçu dans Fusion, impression) ; et vers la maquette 3D du boîtier, assemblé ou éclaté (docteurzoidberg.github.io/megazillo/?lang=fr).',
          ],
        },
      },
      {
        ...page('user/projects/add-your-project', 'Add your project', 'Ajouter votre projet',
          'What to send (name, creator, size, hardware, images, repository) and how.',
          'Les renseignements attendus (nom, créateur, taille, matériel, images, dépôt) et la façon de les envoyer.'),
        planned: {
          en: [
            'What to send: name, creator and a link to them, size, hardware, photos or GIFs, a link to its repository.',
            'How to send it.',
            'The page model shared by every project, and how a new project appears in the list.',
          ],
          fr: [
            'Les renseignements attendus : nom, créateur et lien vers lui, taille, matériel, photos ou GIF, lien vers son dépôt.',
            'La façon de les envoyer.',
            'Le modèle de page commun à tous les projets, et comment un nouveau projet apparaît dans la liste.',
          ],
        },
      },
    ],
  },
  {
    key: 'appendix',
    guide: 'user',
    title: { en: 'Appendix', fr: 'Annexes' },
    pages: [
      page('user/appendix/glossary', 'Glossary', 'Glossaire',
        'Step, slot, view, fingerprint, mirror, base, project.', 'Pas, emplacement, vue, empreinte, miroir, socle, projet.'),
      page('user/appendix/troubleshooting', 'Troubleshooting', 'Dépannage',
        'Display offline, “built from another configuration”, no time, E1.31 stream ignored, interrupted OTA.',
        'Écran hors ligne, « built from another configuration », pas d’heure, flux E1.31 ignoré, OTA interrompue.'),
      page('user/appendix/faq', 'FAQ', 'Questions fréquentes', 'Frequently asked questions.', 'Questions fréquentes.'),
    ],
  },
  // ---- developer guide
  {
    key: 'start',
    guide: 'dev',
    title: { en: 'Getting started', fr: 'Démarrer' },
    pages: [
      page('dev/start/overview', 'The repository', 'Le dépôt',
        'The base and the projects, what the repository provides, who it is for.',
        'Le socle et les projets, ce que fournit le dépôt, à qui il s’adresse.'),
      page('dev/start/install', 'Installation', 'Installation',
        'Requirements: Python 3.10 or later for the tools (an older one stops them with a message), ESPHome 2026.11.1 in a venv (Python 3.12 or later), Emscripten, Node, Rust (add-on); cloning the repository (github.com/docteurzoidberg/zilloscope-sdk); .env, from .env.example: created readable by your account only (doctor.py warns when a secret sits in a .env others may read), the secrets kept out of the toolchain’s containers, ZS_HA_URL for a Home Assistant behind https (and ZS_HA_CA for a local authority; over http the token passes in clear), ZS_PC_HOST to set (the address in .env.example is only an example: the tools that need it refuse it, doctor.py lists it).',
        'Prérequis : Python 3.10 ou plus récent pour les outils (un plus ancien les arrête avec un message), ESPHome 2026.11.1 dans un venv (Python 3.12 ou plus récent), Emscripten, Node, Rust (add-on) ; cloner le dépôt (github.com/docteurzoidberg/zilloscope-sdk) ; .env, depuis .env.example : créé lisible par votre seul compte (doctor.py prévient quand un secret est dans un .env que d’autres peuvent lire), les secrets tenus hors des conteneurs de la toolchain, ZS_HA_URL pour un Home Assistant en https (et ZS_HA_CA pour une autorité locale ; en http le jeton passe en clair), ZS_PC_HOST à renseigner (l’adresse de .env.example n’est qu’un exemple : les outils qui en ont besoin la refusent, doctor.py la signale).'),
      page('dev/start/first-simulator', 'Your first simulator', 'Votre premier simulateur',
        'Build and run the simulator of a display, open its page, change the mode.',
        'Construire et lancer le simulateur d’un afficheur, ouvrir sa page, changer de mode.'),
      page('dev/start/next-steps', 'Next steps', 'Et ensuite',
        'Where to go next, depending on what you want to do.',
        'Où aller ensuite, selon ce qu’on veut faire.'),
    ],
  },
  {
    key: 'simulator-ha',
    guide: 'dev',
    title: { en: 'The simulator in Home Assistant', fr: 'Le simulateur dans Home Assistant' },
    pages: [
      page('dev/simulator-ha/simulator', 'Adding the simulator', 'Ajouter le simulateur',
        'mDNS discovery, encryption (until Home Assistant sets its key, any client of the network may set one), the simulator’s entities (every one of the core the YAML declares, as on the device: service buttons and entity categories included) and services, real inputs (weather); WSL and network; the card’s test bench and the origin of Home Assistant’s pages (ZS_SIM_ORIGINS).',
        'Découverte par mDNS, chiffrement (tant que Home Assistant n’a pas posé sa clé, tout client du réseau peut en poser une), entités du simulateur (toutes celles du socle que déclare le YAML, comme sur l’appareil : boutons de services et catégories compris) et services, entrées réelles (météo) ; WSL et réseau ; le banc de test de la carte et l’origine des pages de Home Assistant (ZS_SIM_ORIGINS).'),
      page('dev/simulator-ha/simulator-and-device', 'Simulator and device together', 'Simulateur et appareil ensemble',
        'Distinct names, a dashboard for each (dashboard.py, in English or in French: --lang or ZS_LANG), switching from one to the other.',
        'Noms distincts, tableau de bord pour chacun (dashboard.py, en anglais ou en français : --lang ou ZS_LANG), passer de l’un à l’autre.'),
    ],
  },
  {
    key: 'tools',
    guide: 'dev',
    title: { en: 'The repository’s tools', fr: 'Les outils du dépôt' },
    pages: [
      page('dev/tools/overview', 'Overview', 'Vue d’ensemble',
        'A map of the tools: who calls whom, what each one produces.',
        'Carte des outils : qui appelle qui, ce que chacun produit.'),
      page('dev/tools/simulator', 'The simulator', 'Le simulateur',
        'simulator.py and npm run dev: build, run, stop, restart, status, logs, test; ports and mDNS; what the network reaches (the pages, the files under web/ but the simulators’ state and local notes; the WebSocket /ws for the simulator’s own page, Home Assistant’s and ZS_SIM_ORIGINS or "origins" only; the native API without a key, open to the network as a device’s); the display’s kept images (zilloscope_web storage:), .zsi files as on the device in web/simulator/.state/<project>/storage/flash, kept across restarts (ZS_WEB_STORAGE, ZS_STORAGE_DIR); the extensions’ declared settings, a file per extension in web/simulator/.state/<project>/settings, kept as the device keeps them in flash; adding it to Home Assistant (a MAC of its own: "mac" in <project>.simulator.json).',
        'simulator.py et npm run dev : build, run, stop, restart, status, logs, test ; ports et mDNS ; ce que le réseau atteint (les pages, les fichiers de web/ sauf l’état des simulateurs et les notes locales ; la WebSocket /ws pour la page du simulateur, celle de Home Assistant et ZS_SIM_ORIGINS ou « origins » seulement ; l’API native sans clé, ouverte au réseau comme celle d’un appareil) ; les images gardées par l’afficheur (zilloscope_web storage:), fichiers .zsi comme sur l’appareil dans web/simulator/.state/<projet>/storage/flash, gardées d’un redémarrage à l’autre (ZS_WEB_STORAGE, ZS_STORAGE_DIR) ; les réglages déclarés des extensions, un fichier par extension dans web/simulator/.state/<projet>/settings, gardés comme l’appareil les garde en flash ; ajout à Home Assistant (une MAC à lui : « mac » dans <projet>.simulator.json).'),
      page('dev/tools/simulator-page', 'The simulator page', 'La page du simulateur',
        'Inputs panel, test bench (types and options, a value out of the schema’s bounds refused), adjustable time, built-in E1.31 sources, the Capabilities card (each capability the YAML enables, present or not; sd: the memory card in or out, a second folder storage/sd; a lux slider for light and its automatic brightness; someone there or not for presence and its rule; a tone when a notification sounds; tilt sliders and a tap button for motion), the Extensions card (the extensions’ entities as Home Assistant sees them: their values, the declared settings ⚙ and the other writable ones set from the page), a link to the display page’s Setup tab when an extension has a setup assistant, tests (OTA, offline).',
        'Panneau des entrées, banc de test (types et options, une valeur hors des bornes du schéma refusée), heure réglable, sources E1.31 intégrées, la carte Capabilities (chaque capability que le YAML active, présente ou non ; sd : la carte mémoire insérée ou retirée, un second dossier storage/sd ; un curseur de lux pour light et sa luminosité automatique ; quelqu’un ou personne pour presence et sa règle ; un bref son quand une notification sonne ; curseurs d’inclinaison et bouton tap pour motion), la carte Extensions (les entités des extensions comme Home Assistant les voit : leurs valeurs, les réglages déclarés ⚙ et les autres entités modifiables réglés depuis la page), un lien vers l’onglet Setup de la page de l’afficheur quand une extension a un assistant de mise en place, tests (OTA, hors ligne).'),
      page('dev/tools/gen-config', 'gen_config.py', 'gen_config.py',
        'Shared YAML → zilloscope_config.h and config.json (with the entities the simulator announces, the extensions’ entities and services among them; a setting it does not know stops it); --check (add_extension included); fingerprint and code digest.',
        'YAML partagé → zilloscope_config.h et config.json (avec les entités qu’annonce le simulateur, dont celles et les services des extensions ; un réglage qu’il ne connaît pas l’arrête) ; --check (add_extension compris) ; empreinte et code_digest.'),
      page('dev/tools/wasm-build', 'WebAssembly build', 'Construction WebAssembly',
        'build_wasm.py and npm run firmware: what is compiled for each project; fixed memory.',
        'build_wasm.py et npm run firmware : ce qui est compilé pour chaque projet ; mémoire fixe.'),
      page('dev/tools/tests', 'Tests', 'Les tests',
        'run_tests.py (the tools’ unit tests, the type registry’s with ESPHome’s Python, the native tests, the drawing kit’s among them, the add-on’s Rust tests (the relay’s packet loop and HTTP routes, the paint session against a fake device, the DLNA routes, random inputs for the E1.31 and XML readers; then clippy and cargo fmt --check), the web tests and the type check; a suite that cannot run is listed at the end, and fails the run with --strict or in CI), npm run test:mirror, the pixel witnesses (one per project, its scenarios and configurations; --record-witness after a deliberate change), the late mirror (each effect joined after 4,000 steps; the effects known to diverge), the web channel’s shared messages (tests/web-channel/vectors.txt, and payloads.txt for the JSON of INFO, STATE, ITEMS and /zilloscope/info: the same bytes written and read by the display’s, the page’s and the relay’s tests), the relay’s messages to the cards and its gallery’s list (tests/relay-card/vectors.txt: the relay’s, the card’s and the page’s tests), the shared E1.31 packets (tests/e131-packets/packets.txt: the cast, the simulator, the relay and the display), the tables copied from the core (test_core_tables.py: slots, notification types, the entities the simulator knows, every service called by name in the card, the page, the simulator and the dashboards, with its arguments): what each test guarantees, reading a failure.',
        'run_tests.py (les tests unitaires des outils, ceux du registre des types avec le Python d’ESPHome, les tests natifs, dont celui du dessin, les tests Rust de l’add-on (la boucle de paquets et les routes HTTP du relais, la session paint contre un faux appareil, les routes DLNA, des entrées aléatoires pour les lecteurs E1.31 et XML ; puis clippy et cargo fmt --check), les tests web et la vérification des types ; une suite qui ne peut pas tourner est listée à la fin, et fait échouer le lancement avec --strict ou en CI), npm run test:mirror, les témoins de pixels (un par projet, ses scénarios et ses configurations ; --record-witness après un changement voulu), le miroir arrivé en route (chaque effet rejoint après 4 000 pas ; les effets connus pour diverger), les messages partagés du canal web (tests/web-channel/vectors.txt, et payloads.txt pour le JSON d’INFO, STATE, ITEMS et /zilloscope/info : les mêmes octets écrits et lus par les tests de l’appareil, de la page et du relais), les messages du relais aux cartes et la liste de sa galerie (tests/relay-card/vectors.txt : les tests du relais, de la carte et de la page), les paquets E1.31 partagés (tests/e131-packets/packets.txt : le cast, le simulateur, le relais et l’appareil), les tables recopiées du socle (test_core_tables.py : emplacements, types de notification, entités que connaît le simulateur, chaque service appelé par son nom dans la carte, la page, le simulateur et les tableaux de bord, avec ses arguments) : ce que garantit chaque test, lire un échec.'),
      page('dev/tools/card', 'The card', 'La carte',
        'npm run card, build_card.py, deploy_card.py: building and copying the card (the files that changed, the modules before the card, each one whole: written under a temporary name, then renamed), the resource version.',
        'npm run card, build_card.py, deploy_card.py : construire et copier la carte (les fichiers changés, les modules avant la carte, chacun entier : écrit sous un nom temporaire, puis renommé), version de la ressource.'),
      page('dev/tools/cast-addon', 'The Cast add-on', 'L’add-on Cast',
        'build_addon.py and deploy_addon.py: building and installing the add-on (the files that changed, the binaries first, config.yaml last, each one whole); addon_options.py: the displays option written from the projects’ files, and checked against the add-on’s.',
        'build_addon.py et deploy_addon.py : construire et installer l’add-on (les fichiers changés, les binaires d’abord, config.yaml en dernier, chacun entier) ; addon_options.py : l’option displays écrite depuis les fichiers des projets, et comparée à celle de l’add-on.'),
      page('dev/tools/new-display', 'A new display', 'Un nouvel afficheur',
        'new_display.py: the skeleton it produces, the steps that follow.',
        'new_display.py : le squelette produit, la suite des étapes.'),
      page('dev/tools/fonts', 'Fonts', 'Les polices',
        'make_font.py: converting a TTF font.',
        'make_font.py : convertir une police TTF.'),
      page('dev/tools/recording', 'Recordings', 'Les enregistrements',
        'record.ts, make_gif.py, illustrate.ts: scenarios in virtual time, images in the project’s LED look.',
        'record.ts, make_gif.py, illustrate.ts : scénarios en temps virtuel, images au rendu LED du projet.'),
      page('dev/tools/stream-and-api', 'Test stream and API', 'Flux de test et API',
        'stream.ts and api_check.py: sending a test stream, checking the native API; the reference lists of what Home Assistant sees (tests/api-reference/, --write-reference, --reference).',
        'stream.ts et api_check.py : envoyer un flux de test, contrôler l’API native ; les listes de référence de ce que voit Home Assistant (tests/api-reference/, --write-reference, --reference).'),
      page('dev/tools/pixel-cast', 'pixel-cast', 'pixel-cast',
        'An optional separate tool: installing it from its git repository (cargo install --git), and a link.',
        'Un outil à part, facultatif : l’installer depuis son dépôt git (cargo install --git), et un lien.'),
      page('dev/tools/docs-tools', 'The documentation’s tools', 'Les outils de la documentation',
        'gen_docs.py, the illustrations, the language check: regenerating the documentation itself.',
        'gen_docs.py, les illustrations, le contrôle des langues : régénérer la documentation elle-même.', true),
    ],
  },
  {
    key: 'architecture',
    guide: 'dev',
    title: { en: 'Architecture of the base', fr: 'Architecture du socle' },
    pages: [
      page('dev/architecture/overview', 'Overview', 'Vue d’ensemble',
        'Layers, base and project, what depends on the resolution; device, simulator and mirror made of the same logic.',
        'Couches, socle et projet, ce qui dépend de la résolution ; appareil, simulateur et miroir faits de la même logique.'),
      page('dev/architecture/steps-and-determinism', 'Steps and determinism', 'Pas et déterminisme',
        '33 ms steps numbered from the epoch, one Rng per scene, the same pixels everywhere, a late mirror catching up (it replays the last minute only: an effect keeps no state from further back, what moves is drawn from the time since its start and a seed taken then; spread over several frames, about 8 ms each, only the step reached shown), a time jump (the clock set, the device stalled: the scenes go on, their generators seeded from the start step minus the steps skipped, published as the shift), a live effect (it draws what the display senses) followed from a snapshot of its state and the values sensed at each step.',
        'Pas de 33 ms depuis l’epoch, un Rng par scène, mêmes pixels partout, rattrapage d’un miroir arrivé en route (il ne rejoue que la dernière minute : un effet ne garde aucun état plus ancien, ce qui bouge se calcule depuis le temps écoulé depuis son départ et une graine tirée alors ; étalé sur plusieurs images d’environ 8 ms, seul le pas atteint montré), saut de temps (l’heure réglée, l’appareil bloqué : les scènes continuent, leurs générateurs amorcés au pas de départ moins les pas sautés, publiés comme décalage), un effet live (il dessine ce que capte l’afficheur) suivi depuis un instantané de son état et les valeurs captées à chaque pas.'),
      page('dev/architecture/controller', 'The controller', 'Le contrôleur',
        'Life cycle (splash, waiting, modes), notifications, stream, offline, OTA. The extensions’ rules at the start of a step (Extension::on_step: a brightness limit, the darkness, events, actions; on_display_power; sounds), applied in a fixed order, the brightness the lowest of the limits and of Home Assistant’s number.',
        'Cycle de vie (splash, attente, modes), notifications, stream, hors ligne, OTA. Les règles des extensions au début du pas (Extension::on_step : limite de luminosité, extinction, événements, actions ; on_display_power ; sounds), appliquées dans un ordre fixe, la luminosité étant la plus basse des limites et du nombre de Home Assistant.'),
      page('dev/architecture/registry', 'The registry', 'Le registre',
        'Registry, Params, registration functions; on the Python side: registry.py, sizes, schemas, source_filter, discover, auto_load. The extensions (register_extension): a capability or an extension compiled by its block, its entities (registry.Entity, made by extension.py on the device, a generic class per platform) and services (registry.Service, the generic service adapter), its settings (settings=, a function of its block, given as Params: ControllerConfig::extension_params), its declared settings (Entity setting=: a number, switch, select or text kept by the display, NVS on the device, initial= or the YAML’s initial_value, a version from what its values can be; settings_store.h), its tab of the display’s page (Tab: label and description, announced by /zilloscope/info tabs; the page’s view of it in web/embed/src/features.ts EXTENSION_TABS, a generic one otherwise), extensions= of the types.',
        'Registry, Params, fonctions d’enregistrement ; côté Python : registry.py, tailles, schémas, source_filter, discover, auto_load. Les extensions (register_extension) : une capability ou une extension compilée par son bloc, ses entités (registry.Entity, faites par extension.py sur l’appareil, une classe générique par plateforme) et ses services (registry.Service, l’adaptateur générique de services), ses réglages (settings=, une fonction de son bloc, donnés en Params : ControllerConfig::extension_params), ses réglages déclarés (Entity setting= : un number, switch, select ou text gardé par l’afficheur, en NVS sur l’appareil, initial= ou l’initial_value du YAML, une version tirée de ses valeurs possibles ; settings_store.h), son onglet de la page de l’afficheur (Tab : libellé et description, annoncé par /zilloscope/info tabs ; la vue de la page dans web/embed/src/features.ts EXTENSION_TABS, une vue générique sinon), extensions= des types.'),
      page('dev/architecture/screens', 'Screens', 'Les écrans',
        'The 7 slots, all required; Screen, NotificationScreen, ScreenContext.',
        'Les 7 emplacements, tous obligatoires ; Screen, NotificationScreen, ScreenContext.'),
      page('dev/architecture/modes-and-views', 'Modes and views', 'Modes et vues',
        'Mode, ModeContext, Inputs, InputSpec; one view per mode type.',
        'Mode, ModeContext, Inputs, InputSpec ; une vue par type de mode.'),
      page('dev/architecture/effects', 'Effects', 'Les effets',
        'Effect, its own canvas, start and render; a live effect’s state (saves_state, save_state, load_state, live_state.h).',
        'Effect, canevas propre, start et render ; l’état d’un effet live (saves_state, save_state, load_state, live_state.h).'),
      page('dev/architecture/drawing', 'Drawing', 'Le dessin',
        'Canvas, colours, fonts, the fx kit (sprites, integer sines, paths).',
        'Canvas, couleurs, polices, kit fx (sprites, sinus entiers, tracés).'),
      page('dev/architecture/esphome-binding', 'The ESPHome binding', 'La liaison ESPHome',
        '*_esphome.* files, schemas, actions, published entities, generic brightness.',
        'Fichiers *_esphome.*, schémas, actions, entités publiées, luminosité générique.'),
      page('dev/architecture/simulator-and-mirror', 'Simulator and mirror', 'Simulateur et miroir',
        'Native API, port, Node server, mirror module and the version of its calls (zsm_abi, MIRROR_ABI, in its address), display state 2;… (its last fields: the shift of the time jumps, then the offset from UTC of the time shown, so that a mirror shows the device’s time in any time zone, the capabilities present, then the setup assistant running, extension:step, so that a mirror draws the same setup screen), fingerprint; a live effect followed by the mirror (zsm_live: the snapshot’s parts and the values sensed, from the web channel’s live feature through the add-on’s relay, or from the simulator).',
        'API native, port, serveur Node, module miroir et la version de ses appels (zsm_abi, MIRROR_ABI, dans son adresse), état d’affichage 2;… (ses derniers champs : le décalage des sauts de temps, puis l’écart avec UTC de l’heure montrée, pour qu’un miroir montre l’heure de l’appareil dans n’importe quel fuseau, les capabilities présentes, puis l’assistant de mise en place en cours, extension:étape, pour qu’un miroir dessine le même écran de consigne), empreinte ; un effet live suivi par le miroir (zsm_live : les morceaux de l’instantané et les valeurs captées, venus de la fonction live du canal web par le relais de l’add-on, ou du simulateur).'),
      page('dev/architecture/e131', 'E1.31', 'E1.31',
        'Reception, arbitration of the sources (aligned on ESPHome), relay.',
        'Réception, arbitrage des sources (aligné sur ESPHome), relais.'),
    ],
    groups: [{
      title: { en: 'Components', fr: 'Composants' },
      pages: [
        ['zilloscope', 'the core: controller, screens, services'],
        ['zilloscope-mode', 'modes and their platforms (clock, weather, effects)'],
        ['zilloscope-effects', 'the effects mode and its types'],
        ['zilloscope-gfx', 'canvas, colours, random generator'],
        ['zilloscope-fx', 'the drawing kit'],
        ['zilloscope-fonts', 'the bitmap fonts'],
      ].map(([name, about]) => page(`dev/architecture/components/${name}`, name.replace(/-/g, '_'),
        name.replace(/-/g, '_'), `Component ${name.replace(/-/g, '_')}: ${about}; generated table of options.`,
        `Composant ${name.replace(/-/g, '_')} : ${({
          'the core: controller, screens, services': 'le cœur : contrôleur, écrans, services',
          'modes and their platforms (clock, weather, effects)': 'les modes et leurs plateformes (horloge, météo, effets)',
          'the effects mode and its types': 'le mode effets et ses types',
          'canvas, colours, random generator': 'canevas, couleurs, générateur de hasard',
          'the drawing kit': 'le kit de dessin',
          'the bitmap fonts': 'les polices bitmap',
        } as Record<string, string>)[about]} ; tableau des options généré.`)),
    }],
  },
  {
    key: 'custom',
    guide: 'dev',
    title: { en: 'Custom modes, effects and screens', fr: 'Modes, effets et écrans personnalisés' },
    pages: [
      page('dev/custom/choose', 'Component or lambda?', 'Composant ou lambda ?',
        'What each one allows, when to move from one to the other.',
        'Ce que permet chacun, quand passer de l’un à l’autre.'),
    ],
    groups: [
      {
        title: { en: 'With a component', fr: 'Avec un composant' },
        pages: [
          page('dev/custom/component-effect', 'An effect, step by step', 'Un effet, pas à pas',
            'The project’s component, the Effect class (and an effect using capabilities: draw_step, its context, the unavailable screen), registration, register_effect (sizes, schema, sources, capabilities required or optional), the simulator’s test bench, the measurement on the PC and on the display’s chip (the bench firmware), YAML, dashboard icon, tests, image.',
            'Composant du projet, classe Effect (et un effet qui se sert de capabilities : draw_step, son contexte, l’écran d’indisponibilité), enregistrement, register_effect (tailles, schéma, sources, capabilities obligatoires ou optionnelles), banc du simulateur, mesure sur le PC et sur la puce de l’afficheur (le firmware de banc), YAML, icône du tableau de bord, tests, image.'),
          page('dev/custom/component-mode', 'A mode and its view', 'Un mode et sa vue',
            'Data, Home Assistant inputs, one view per project.',
            'Données, entrées Home Assistant, vue par projet.'),
          page('dev/custom/component-screen', 'A screen', 'Un écran',
            'A slot screen, and a notification screen.',
            'Un écran d’emplacement, et un écran de notification.'),
          page('dev/custom/component-extension', 'An extension', 'Une extension',
            'What a component brings besides types, the capabilities first: its declaration (capability.declare, register_extension: options, settings, entities, declared settings, services, tab, requires), its C++ (Extension: on_control, on_service, the step’s rules on_step, on_display_power, sounds, publish; the setup assistant, setup.h), a capability’s binding (hardware YAML; calibration:, setup_state:), the YAML, the tests; two extensions of the core: the core itself (core) and paint, complete (a mode, a feature of the web channel, requests carried out in the platform’s loop).',
            'Ce qu’un composant apporte en plus des types, les capabilities d’abord : sa déclaration (capability.declare, register_extension : options, réglages, entités, réglages déclarés, services, onglet, requires), son C++ (Extension : on_control, on_service, les règles du pas on_step, on_display_power, sounds, publish ; l’assistant de mise en place, setup.h), la liaison d’une capability (YAML du matériel ; calibration:, setup_state:), le YAML, les essais ; deux extensions du socle : le socle lui-même (core) et paint, complète (un mode, une fonction du canal web, des demandes exécutées dans la boucle de la plateforme).'),
          page('dev/custom/component-options', 'Options', 'Les options',
            'The options’ schema, the kinds the test bench knows (option_kind) and the bounds it checks, an option that needs a capability (registry.needs), values as text (Params: a float that is not finite is the default).',
            'Schéma des options, types reconnus par le banc (option_kind) et bornes qu’il vérifie, option qui a besoin d’une capability (registry.needs), valeurs en texte (Params : un flottant non fini vaut le défaut).'),
          page('dev/custom/component-rules', 'The rules', 'Les règles',
            'Determinism, Rng only, no millis(), declared sizes, platform-free code, flat components.',
            'Déterminisme, Rng seulement, pas de millis(), tailles déclarées, code sans plateforme, composants à plat.'),
          page('dev/custom/component-performance', 'Fast on the ESP32', 'Rapide sur l’ESP32',
            'The core’s sheet on fast effects (components/zilloscope_fx/PERFORMANCE.md) for a reader: the render budget per step (8 ms on the Zillominee, under 12 ms for Megazillo’s 12,288 pixels, whose panels take 13.7 ms a frame, and the PSRAM’s bandwidth to watch on its panels), what costs on the ESP32 (floats, -Os, library calls, supersampling), what speeds an effect up (hot.h, per-row and per-column tables, tables built in start(), integers in the inner loop, objects drawn within their reach, direct canvas writes, fx::floor; the lava lamp’s worked example), the sine table, the approximations and their pixels, and the measurement in three stages: bench_effects.py on the PC, the bench firmware on a test board of the display’s chip, effect_timing and measure_effects.py on the display.',
            'La fiche du socle sur les effets rapides (components/zilloscope_fx/PERFORMANCE.md) pour un lecteur : le budget de dessin par pas (8 ms sur la Zillominee, moins de 12 ms pour les 12 288 pixels de Megazillo, dont les dalles prennent 13,7 ms par image, et le débit de la PSRAM à surveiller sur ses dalles), ce qui coûte sur l’ESP32 (float, -Os, appels de bibliothèque, suréchantillonnage), ce qui accélère un effet (hot.h, tables par ligne et par colonne, tables construites dans start(), entiers dans la boucle des pixels, objets dessinés à leur portée, écriture directe du canevas, fx::floor ; l’exemple de la lampe à lave), la table de sinus, les approximations et leurs pixels, et la mesure en trois étages : bench_effects.py sur le PC, le firmware banc sur une carte de test de la puce de l’afficheur, effect_timing et measure_effects.py sur l’afficheur.'),
          page('dev/custom/component-testing', 'Testing', 'Tester',
            'The simulator’s test bench, native test, test:mirror, illustration; a live effect followed from a snapshot (live_effects_test.cpp, test:mirror live:<effect>).',
            'Banc du simulateur, test natif, test:mirror, illustration ; un effet live suivi depuis un instantané (live_effects_test.cpp, test:mirror live:<effet>).'),
        ],
      },
      {
        title: { en: 'With a lambda (coming soon)', fr: 'Avec une lambda (bientôt)' },
        pages: [
          page('dev/custom/lambda-mode-effect', 'A lambda mode or effect', 'Un mode ou un effet en lambda',
            'zilloscope_mode_custom, the custom effect, the signature (it, frame, initial_run).',
            'zilloscope_mode_custom, l’effet custom, la signature (it, frame, initial_run).'),
          page('dev/custom/lambda-api', 'What a lambda can use', 'Ce qu’une lambda peut utiliser',
            'Fonts, images, animations, sensors, time; frame instead of millis().',
            'Polices, images, animations, capteurs, heure ; frame à la place de millis().'),
          page('dev/custom/lambda-refusals', 'Refused lambdas', 'Les lambdas refusées',
            'Each refusal, its message, and how to move to a component.',
            'Chaque refus, son message, et comment passer à un composant.'),
        ],
      },
    ],
  },
  {
    key: 'build',
    guide: 'dev',
    title: { en: 'Build a display', fr: 'Construire un afficheur' },
    toSort: true,
    pages: [
      page('dev/build/hardware', 'Hardware', 'Le matériel',
        'Serpentine WS2812 and rotation, HUB75 panels, power, full_white_watts, power_gamma and max_watts, ESP32 with or without PSRAM (with psram:, the core puts its frames and the larger effects there by itself: blocks of 16 KB and more).',
        'WS2812 en serpentin et rotation, dalles HUB75, alimentation, full_white_watts, power_gamma et max_watts, ESP32 avec ou sans PSRAM (avec psram:, le socle y place de lui-même ses images et les gros effets : les blocs de 16 Ko et plus).'),
      page('dev/build/yaml-layout', 'The YAML files', 'Les fichiers YAML',
        'Shared YAML (what the simulator and the card see) and hardware YAML; external_components; the capabilities’ bindings (zilloscope_<capability>, a generic ESPHome component each).',
        'YAML partagé (ce que voient le simulateur et la carte) et YAML du matériel ; external_components ; les liaisons des capabilities (zilloscope_<capability>, un composant ESPHome générique chacune).'),
      page('dev/build/compile-and-flash', 'Compile and flash', 'Compiler et flasher',
        'Compiling, first USB flash, OTA and its screen.',
        'Compiler, premier flash USB, OTA et son écran.'),
      page('dev/build/brightness-and-power', 'Brightness and power', 'Luminosité et consommation',
        'Maximum brightness, estimating the power drawn.',
        'Luminosité maximale, estimation de la consommation.'),
    ],
  },
  {
    key: 'reference',
    guide: 'dev',
    title: { en: 'Reference', fr: 'Référence' },
    toSort: true,
    pages: [
      page('dev/reference/yaml', 'YAML options', 'Options YAML',
        'Every YAML option, generated.', 'Toutes les options YAML, générées.'),
      page('dev/reference/effect-types', 'Effect types', 'Types d’effets',
        'Every type, by project, generated, with its image.', 'Tous les types, par projet, générés, avec leur image.'),
      page('dev/reference/screen-types', 'Screen types', 'Types d’écrans',
        'Every type, by project, generated, with its image.', 'Tous les types, par projet, générés, avec leur image.'),
      page('dev/reference/display-state', 'Display state', 'État d’affichage',
        'The format of the display state 2;….', 'Format de l’état d’affichage 2;….'),
      page('dev/reference/simulator-api', 'Simulator API', 'API du simulateur',
        'WebSocket messages of the page and the server (a live effect’s messages among them).', 'Messages WebSocket de la page et du serveur (dont ceux d’un effet live).'),
      page('dev/reference/generated-files', 'Generated files', 'Fichiers générés',
        'zilloscope_config.h, config.json; the web channel’s numbers (version, header, longest message, types, error codes, each feature’s range), from components/zilloscope_web/protocol.json by gen_protocol.py: protocol_types.h (the device), web/common/protocol.ts (the page, the simulator), addon/relay/src/protocol.rs (the relay); the page and the relay check the ranges the display’s HELLO gives.',
        'zilloscope_config.h, config.json ; les numéros du canal web (version, en-tête, message le plus long, types, codes d’erreur, plage de chaque fonction), depuis components/zilloscope_web/protocol.json par gen_protocol.py : protocol_types.h (l’appareil), web/common/protocol.ts (la page, le simulateur), addon/relay/src/protocol.rs (le relais) ; la page et le relais vérifient les plages que donne le HELLO de l’afficheur.'),
      page('dev/reference/cli', 'Command line', 'Ligne de commande',
        'Every command and option of the tools.', 'Toutes les commandes et options des outils.'),
    ],
  },
  {
    key: 'contributing',
    guide: 'dev',
    title: { en: 'Contributing', fr: 'Contribuer' },
    toSort: true,
    pages: [
      page('dev/contributing/repository', 'The repository', 'Le dépôt',
        'Layout of the repository, base and projects.', 'Disposition du dépôt, socle et projets.'),
      page('dev/contributing/code-rules', 'Code rules', 'Règles du code',
        'English in the code, platform-free code, flat components, no lambdas outside custom, determinism.',
        'Anglais dans le code, code sans plateforme, composants à plat, pas de lambdas hors custom, déterminisme.'),
      page('dev/contributing/upstream', 'Upstream', 'Contributions amont',
        'Contributions to ESPHome (E1.31 priorities).', 'Contributions à ESPHome (priorités E1.31).'),
    ],
  },
  {
    key: 'appendix',
    guide: 'dev',
    title: { en: 'Appendix', fr: 'Annexes' },
    toSort: true,
    pages: [
      page('dev/appendix/versions', 'Versions', 'Versions',
        'ESPHome, Emscripten and Node versions validated; changes by version of the base.',
        'Versions d’ESPHome, d’Emscripten et de Node validées ; changements par version du socle.'),
    ],
  },
];

/* Every page of the table, with its section */
export function allPages(): { page: TocPage; section: TocSection; group?: Text }[] {
  return TOC.flatMap((section) => [
    ...(section.pages ?? []).map((page) => ({ page, section })),
    ...(section.groups ?? []).flatMap((group) => group.pages.map((page) => ({ page, section, group: group.title }))),
  ]);
}
