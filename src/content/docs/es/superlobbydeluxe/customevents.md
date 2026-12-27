---
title: Eventos personalizados (customevents.yml)
description: Referencia para configurar eventos personalizados de entrada y salida por permiso en SuperLobbyDeluxe.
---

El archivo `plugins/SuperLobby/customevents.yml` define eventos personalizados al entrar
(`join`) y salir (`quit`) del servidor según el permiso del jugador (por ejemplo `owner`,
`silent`, `god`, `vip++`, `vip` y `default`). Tras editar `customevents.yml`, aplica los
cambios con `/superlobby reload`.

:::note[Ajuste requerido en `config.yml`]
Para que los eventos personalizados funcionen, asegúrate de que `custom-events: true` esté
habilitado en `config.yml`.
:::

## Claves disponibles en cada grupo

Cada clave de primer nivel define un bloque de grupo con las siguientes propiedades:

| Clave | Tipo | Descripción |
| :--- | :--- | :--- |
| `permission` | `texto` | Permiso requerido para que se aplique ese bloque al jugador (p. ej. `superlobby.owner`, `superlobby.staff`, `superlobby.default`). |
| `join-message` | `texto` | Mensaje enviado al chat cuando el jugador entra. Admite códigos `&`, el placeholder `<player>` y el valor especial `none` para ocultarlo (como en el grupo `silent`). |
| `quit-message` | `texto` | Mensaje enviado al chat cuando el jugador sale. También admite `&`, `<player>` y `none`. |
| `join-firework` | `texto` | Lanza fuegos artificiales al entrar usando el formato `tipo/color, cantidad` (p. ej. `random, 5`). Gestionado por `CoreFirework`. |
| `join-sound` | `texto` | Sonido reproducido al entrar en versiones modernas (**1.13 – 26.4**, p. ej. `ENTITY_GENERIC_EXPLODE`), resuelto vía [`CoreSoundCompat`](../../corelibbukkit/compatibilidad/). |
| `join-sound-old` | `texto` | Sonido equivalente para servidores legacy (**<1.13**, p. ej. `EXPLODE`). |
| `join-sound-global` | `boolean` | Si es `true`, el sonido lo escuchan todos los jugadores del servidor; si es `false` (o se omite), solo quien entra. |

:::note[Claves opcionales adicionales]
El plugin también reconoce `join-gamemode` (cambia el modo de juego al entrar) y
`join-comands` (lista de comandos ejecutados cuando el jugador entra).
:::

## Prioridad y orden

:::tip[Ordena los grupos de mayor a menor rango]
SuperLobbyDeluxe evalúa los grupos de arriba hacia abajo y se detiene en la primera
coincidencia. Ordena siempre los grupos de mayor a menor rango (por ejemplo
`owner` → `silent` → `god` → `vip++` → `vip` → `default`) para que los jugadores con más
permisos coincidan con su bloque correspondiente en lugar de `default`.
:::

## Ejemplo completo de `customevents.yml`

```yaml
owner:
  permission: superlobby.owner
  join-message: '&eThe owner &a<player> &ejoined the server!'
  quit-message: '&eThe owner &c<player> &eleave the server!'
  join-firework: random, 5
  join-sound: ENTITY_GENERIC_EXPLODE
  join-sound-old: EXPLODE
silent:
  permission: superlobby.staff
  join-message: none
  quit-message: none
god:
  permission: superlobby.god
  join-message: '&b#GOD &a<player> &ejoined the server!'
  quit-message: '&b#GOD &c<player> &eleave the server!'
  join-firework: random, 5
  join-sound-global: true
  join-sound: ENTITY_GENERIC_EXPLODE
  join-sound-old: EXPLODE
vip++:
  permission: superlobby.vip++
  join-message: '&b#VIP++ &a<player> &ejoined the server!'
  quit-message: '&b#VIP++ &c<player> &eleave the server!'
  join-firework: random, 5
  join-sound: ENTITY_GENERIC_EXPLODE
  join-sound-global: true
  join-sound-old: EXPLODE
vip:
  permission: superlobby.vip
  join-message: '&b#VIP &a<player> &ejoined the server!'
  quit-message: '&b#VIP &c<player> &eleave the server!'
  join-firework: random, 5
default:
  permission: superlobby.default
  join-message: '&a<player> &ejoined the server!'
  quit-message: '&c<player> &eleave the server!'
```
