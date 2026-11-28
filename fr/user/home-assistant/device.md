# Ajouter l’appareil

Un afficheur se branche à Home Assistant comme tout appareil ESPHome. Cette page suppose un afficheur déjà flashé,
avec son Wi-Fi et sa clé d’API. Pour le construire et le flasher, voir le [guide développeur](/fr/dev/start/overview).

## La découverte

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
