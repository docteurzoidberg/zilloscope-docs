# Les effets live dans les miroirs

Un effet **live** dessine ce que capte l’afficheur : les billes de `marbles`, sur Megazillo, roulent selon
l’inclinaison que mesure sa centrale inertielle. Un miroir ne reçoit pas ces mesures, et l’effet garde un état d’un
pas à l’autre : il ne peut pas le calculer seul. Le socle lui fait donc suivre l’appareil autrement.

## Le principe

```text
appareil : instantané de l’effet au pas N ─► valeurs captées aux pas N+1, N+2, …
miroir   : charge l’instantané au pas N   ─► rejoue N+1, N+2, … avec les mêmes valeurs ─► mêmes pixels
```

1. L’effet sait écrire son état et le relire (`saves_state`, `save_state`, `load_state`), octet pour octet, les
   flottants bit pour bit (`live_state.h`) : la moindre différence ferait diverger une simulation.
2. L’appareil prend un **instantané** de l’effet à un pas, puis envoie les **valeurs captées** de chaque pas, celles
   des capabilities live de l’effet seulement.
3. Le miroir charge l’instantané quand il atteint son pas, puis rejoue les pas suivants avec ces valeurs.

Un effet live qui ne sait pas sauver son état n’est pas suivi : les miroirs montrent une image d’attente.

## La fonction `live` du canal web

L’appareil envoie l’instantané et les valeurs par la fonction `live` de son canal web, toujours présente, mais muette
tant qu’aucun client n’est abonné :

| Type | Rôle |
|---|---|
| `SUBSCRIBE` (40) | s’abonner (1) ou se désabonner (0) ; s’abonner de nouveau demande un instantané |
| `SNAPSHOT` (41) | une part d’un instantané (numéro, index, nombre de parts, octets) ; envoyé à l’abonnement, quand un tel effet commence, recommence ou revient, et toutes les 10 s (300 pas) |
| `SENSED` (42) | les valeurs des pas, quatre pas par message au plus |

## Le relais de l’add-on

Les cartes Home Assistant ne parlent pas à l’appareil : le **relais de l’add-on** le fait pour elles. Tant qu’une
carte montre un effet live (elle le dit au relais), le relais est abonné à la fonction `live` de l’appareil, garde le
dernier instantané et les valeurs depuis, et les passe aux cartes qui regardent, sur la connexion qu’elles ont déjà.
Plus aucune carte ne regarde : il se désabonne. La même connexion à l’appareil sert le dessin du mode paint.

Le miroir attend les valeurs d’un pas qui ne sont pas encore arrivées, au plus 30 pas (1 s) ; plus en retard, il cesse
de suivre jusqu’au prochain instantané.

## Dans le simulateur

Le simulateur a son propre canal, sa WebSocket : sa page et les cartes avec l’option `simulator:` reçoivent
l’instantané et les valeurs sans passer par le relais. Les valeurs viennent de la carte **Capabilities** de sa page
(inclinaison, tap, niveau du micro…).

## Ce qui le vérifie

- `tests/live_effects_test.cpp` : un effet live suivi depuis un instantané dessine les mêmes pixels que l’original ;
- `npm run test:mirror -- live:<effet>` : le même contrôle, de bout en bout, dans le miroir WebAssembly.

L’écrire : [Les effets](/fr/dev/architecture/effects), [Tester](/fr/dev/custom/component-testing).
