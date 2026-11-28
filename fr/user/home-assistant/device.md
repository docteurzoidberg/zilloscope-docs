# Ajouter l’appareil

Un afficheur se branche à Home Assistant comme tout appareil ESPHome. Cette page suppose un afficheur déjà flashé,
avec son Wi-Fi et sa clé d’API. Pour le construire et le flasher, voir le [guide développeur](/fr/dev/start/overview).

## La découverte

<svg class="zs-diagram" viewBox="0 0 640 300" role="img" aria-label="La page Appareils et services de Home Assistant : sous Découvertes, une carte Megazillo, ESPHome, avec les boutons Ignorer et Ajouter.">
  <defs>
    <marker id="zs-arrow-dev-fr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="zs-diagram-head" d="M0 0 L10 5 L0 10 z" />
    </marker>
  </defs>
  <rect class="zs-diagram-page" x="10" y="10" width="620" height="280" rx="10" />
  <text class="zs-diagram-text" x="30" y="42">Paramètres › Appareils et services</text>
  <text class="zs-diagram-action" x="30" y="76">Intégrations</text>
  <text class="zs-diagram-small" x="140" y="76">Appareils</text>
  <text class="zs-diagram-small" x="240" y="76">Entités</text>
  <text class="zs-diagram-small" x="330" y="76">Entrées</text>
  <path class="zs-diagram-line" d="M30 84 H126" />
  <path class="zs-diagram-box" d="M10 85 H630" />
  <text class="zs-diagram-small" x="30" y="114">Découvertes</text>
  <rect class="zs-diagram-box zs-diagram-lit" x="30" y="126" width="220" height="146" rx="8" />
  <rect class="zs-diagram-box" x="138" y="138" width="44" height="28" rx="3" />
  <rect class="zs-diagram-head" x="146" y="145" width="4" height="4" />
  <rect class="zs-diagram-head" x="160" y="145" width="4" height="4" />
  <rect class="zs-diagram-head" x="174" y="145" width="4" height="4" />
  <rect class="zs-diagram-head" x="153" y="152" width="4" height="4" />
  <rect class="zs-diagram-head" x="167" y="152" width="4" height="4" />
  <rect class="zs-diagram-head" x="146" y="159" width="4" height="4" />
  <rect class="zs-diagram-head" x="160" y="159" width="4" height="4" />
  <rect class="zs-diagram-head" x="174" y="159" width="4" height="4" />
  <text class="zs-diagram-text" x="160" y="190" text-anchor="middle">Megazillo</text>
  <text class="zs-diagram-small" x="160" y="208" text-anchor="middle">ESPHome</text>
  <path class="zs-diagram-box" d="M30 228 H250" />
  <text class="zs-diagram-small" x="46" y="254">IGNORER</text>
  <text class="zs-diagram-action" x="234" y="254" text-anchor="end">AJOUTER</text>
  <path class="zs-diagram-line" d="M380 250 H262" marker-end="url(#zs-arrow-dev-fr)" />
  <text class="zs-diagram-text" x="392" y="244">Ajouter, puis donner la clé</text>
  <text class="zs-diagram-text" x="392" y="264">de chiffrement de l’API</text>
</svg>

1. Branchez l’afficheur. Il joue son écran de démarrage, puis montre son écran d’attente tant que Home Assistant ne
   l’a pas rejoint.
2. Dans Home Assistant, ouvrez **Paramètres → Appareils et services**. L’afficheur y apparaît comme un appareil
   ESPHome découvert, sous son nom (Megazillo, par exemple).
3. Cliquez sur **Ajouter**, puis donnez la **clé de chiffrement** de l’API. C’est la clé écrite dans le firmware de
   l’afficheur (`api: encryption: key:`) ; la personne qui l’a flashé vous la donne.

![L’écran d’attente de Megazillo : il attend Home Assistant et l’heure](/media/megazillo/screens/waiting.webp)

Si l’afficheur n’apparaît pas, ajoutez-le à la main : **Ajouter une intégration → ESPHome**, avec son adresse
(`megazillo.local`, ou son adresse IP) et le port `6053`.

Une fois ajouté, l’afficheur reçoit l’heure de Home Assistant, quitte l’écran d’attente et passe à son mode par
défaut.

## Les entités

Home Assistant nomme les entités d’après le nom de l’appareil et celui de chaque entité. Pour Megazillo :

| Entité | Rôle |
|---|---|
| `sensor.megazillo_current_display_mode` | le mode courant |
| `sensor.megazillo_current_display_effect` | l’effet courant |
| `number.megazillo_brightness` | la luminosité, de 0 à 100 % |
| `switch.megazillo_display` | l’écran, allumé ou éteint |
| `text.megazillo_notification_text` | le texte de la prochaine notification envoyée à la main |
| `select.megazillo_notification_type` | son type : `info`, `warning`, `alert` ou `text` |
| `button.megazillo_send_notification` | envoie cette notification |
| `sensor.megazillo_display_state` | l’état complet de l’affichage, lu par la carte |
| `sensor.megazillo_display_notification` | le texte de la notification affichée, lu par la carte |

Les noms des entités sont choisis dans le firmware de chaque afficheur : ceux de la Zillominee sont différents. La
page [Les entités](./entities) les décrit en détail.

## Les services

ESPHome préfixe les services de l’appareil par `esphome.` et par son nom ESPHome : sur Megazillo,
`esphome.megazillo_mode`, `esphome.megazillo_notify`, et ainsi de suite.

```yaml
action: esphome.megazillo_notify
data:
  type: 0
  content: "BONJOUR"
```

Ce préfixe vient du firmware, pas du nom donné à l’appareil dans Home Assistant : renommer l’appareil ne change
pas le nom de ses services. La page [Les services](./services) décrit les 11 services.

## Les valeurs lues dans Home Assistant

Certains modes lisent des valeurs de Home Assistant. L’afficheur s’y abonne tout seul, par l’API ; il n’y a rien à
autoriser dans Home Assistant.

| Mode | Ce qu’il lit |
|---|---|
| `clock` | l’heure de Home Assistant, dans le fuseau horaire réglé dans le firmware |
| `weather` | une entité `weather` : `weather.home` sur Megazillo |

Si l’entité météo n’existe pas dans votre Home Assistant, le mode `weather` affiche « -- ». Le nom de l’entité est
réglé dans le firmware (`entity_id` du mode `weather`) : pour en changer, il faut reflasher l’afficheur.

## Ensuite

- [La carte](./card), pour voir l’afficheur dans un tableau de bord ;
- [Le tableau de bord](./dashboard), pour le piloter à la main.
