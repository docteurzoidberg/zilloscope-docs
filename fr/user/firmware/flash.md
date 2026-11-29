# Flasher l’afficheur

Le firmware d’un afficheur se construit avec ESPHome, à partir du YAML de son projet. Le premier flash se fait par
USB ; les suivants passent par le réseau (voir [Mettre à jour](./update)).

::: info Sur un appareil depuis novembre 2026
La Zillominee tourne avec ce firmware : elle l’a reçu par le réseau, depuis son ancien firmware ESPHome (voir
[Mettre à jour](./update#depuis-un-autre-firmware-esphome)). Le premier flash par USB, décrit plus bas, n’a pas encore
été essayé : Megazillo est en cours de construction. Cette partie suit la façon de faire d’ESPHome et le YAML des
projets ; elle sera reprise après le premier flash de Megazillo.
:::

## Avec ESPHome sur un PC

Aujourd’hui, les YAML lisent le socle depuis le [dépôt Zilloscope](https://github.com/docteurzoidberg/zilloscope-sdk) lui-même : le firmware se construit depuis une copie
de ce dépôt.

1. Installez ESPHome 2026.11 ou plus récent, par exemple dans un environnement Python :

   ```bash
   python3 -m venv ~/esphome && ~/esphome/bin/pip install esphome
   ```

2. Récupérez le dépôt Zilloscope, puis placez-vous à sa racine : les commandes de cette page s’y lancent.

   ```bash
   git clone https://github.com/docteurzoidberg/zilloscope-sdk.git
   cd zilloscope-sdk
   ```

   Le YAML de chaque afficheur est dans `projects/<projet>/esphome/devices/` :

   | Afficheur | YAML à construire |
   |---|---|
   | Megazillo | `projects/megazillo/esphome/devices/megazillo-waveshare.yaml` |
   | Zillominee | `projects/zillominee/esphome/devices/zillominee-esp32.yaml` |

3. Écrivez ses secrets dans un fichier `secrets.yaml`, à côté de ce YAML (il n’est jamais commité) :

   ```yaml
   wifi_ssid: "MonReseau"
   wifi_password: "mot de passe du Wi-Fi"
   megazillo_api_key: "…"   # zillominee_api_key pour la Zillominee
   ```

   La clé de l’API se tire au hasard, une fois pour toutes :

   ```bash
   openssl rand -base64 32
   ```

   Gardez-la : Home Assistant la demande quand il ajoute l’afficheur, et elle chiffre aussi les mises à jour.

### Le premier flash

Branchez la carte de l’afficheur au PC par USB, puis :

```bash
~/esphome/bin/esphome run projects/megazillo/esphome/devices/megazillo-waveshare.yaml
```

ESPHome compile le firmware (plusieurs minutes la première fois), puis demande où l’envoyer : choisissez le port
USB de la carte. Sous Windows avec WSL, le port USB doit d’abord être partagé avec WSL ; flasher depuis une page web
est alors plus simple :

1. compilez seulement : `esphome compile …` ;
2. ouvrez [ESPHome Web](https://web.esphome.io) dans Chrome ou Edge, connectez la carte, puis **Install** avec le
   fichier `firmware.factory.bin` que la compilation a produit.

## Avec ESPHome Device Builder, plus tard

L’application **ESPHome Device Builder** de Home Assistant construit et flashe les appareils sans PC. Elle ne peut
pas encore servir pour un afficheur Zilloscope : le dépôt est public, mais ses YAML lisent le socle depuis leur copie
du dépôt (`external_components` en `type: local`). Il faudra qu’ils le lisent depuis GitHub (`type: git`) ; cette
partie sera écrite à ce moment-là.

## Le premier démarrage

Flashé, l’afficheur redémarre et montre son écran de démarrage, puis son écran d’attente : il cherche le Wi-Fi, puis
Home Assistant, qui lui donnera l’heure.

![L’écran d’attente de Megazillo](/media/megazillo/screens/waiting.webp)

Il reste sur cet écran tant que Home Assistant ne l’a pas ajouté : c’est l’étape suivante,
[Ajouter l’appareil](../home-assistant/device).
