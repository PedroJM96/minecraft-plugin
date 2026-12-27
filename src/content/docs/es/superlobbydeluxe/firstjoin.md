---
title: Primer ingreso (firstjoin.yml)
description: Referencia completa para acciones de bienvenida, kits, libros escritos, efectos y comandos de primer ingreso en SuperLobbyDeluxe.
---

El archivo `plugins/SuperLobby/firstjoin.yml` define las acciones que se ejecutan únicamente
la **primera vez** que un jugador entra al servidor. Todas las secciones vienen desactivadas
(`enabled: false`) por defecto para que actives solo las que necesites. Tras editar
`firstjoin.yml`, aplica los cambios con `/superlobby reload`.

:::note[Desactivado por defecto]
Las nueve secciones de `firstjoin.yml` incluyen `enabled: false` de fábrica. Cambia a
`enabled: true` cada bloque que desees habilitar.
:::

## Resumen de secciones

| Sección | Claves | Descripción |
| :--- | :--- | :--- |
| `broadcast` | `enabled`, `messages` | Anuncia en el chat global la llegada del nuevo jugador. Soporta códigos `&` y `<player>`. |
| `tell` | `enabled`, `messages` | Envía un mensaje privado de bienvenida al jugador. Soporta códigos `&` y `<player>`. |
| `play-sound` | `enabled`, `sound` | Reproduce un sonido al jugador (p. ej. `LEVEL_UP`), resuelto por [`CoreSoundCompat`](../../corelibbukkit/compatibilidad/) para compatibilidad legacy y moderna. |
| `smoke-effect` | `enabled` | Genera un efecto visual de humo en la posición del jugador. |
| `firework` | `enabled` | Lanza fuegos artificiales al entrar (vía `CoreFirework`). |
| `kit` | `enabled`, `items` | Entrega un conjunto de ítems iniciales al nuevo jugador. |
| `written-books` | `enabled`, `give-item`, `title`, `name`, `pages` | Entrega y/o abre un libro escrito de bienvenida. Admite páginas multilínea con `\|-` y códigos `&`. |
| `potion-effects` | `enabled`, `effects` | Aplica efectos de poción iniciales con el formato `EFECTO:NIVEL:SEGUNDOS` (p. ej. `SPEED:1:15`), resuelto con [`CorePotionCompat`](../../corelibbukkit/compatibilidad/). |
| `commands` | `enabled`, `commands` | Ejecuta comandos de consola automáticamente para el nuevo jugador. Soporta `<player>` (p. ej. `lp user <player> parent addtemp vip 1d`). |

## Detalles y notas de compatibilidad

### Kit inicial (`kit`)

:::caution[Nombres legacy de materiales en 1.13 – 26.4]
La lista `kit.items` del ejemplo usa nombres legacy como `wood_sword`, `wood_pickaxe`,
`wood_spade` y `wood_axe`. En **1.13 – 26.4**, sus equivalentes modernos son:

| Nombre legacy | Nombre moderno (`1.13 – 26.4`) |
| :--- | :--- |
| `wood_sword` | `WOODEN_SWORD` |
| `wood_pickaxe` | `WOODEN_PICKAXE` |
| `wood_spade` | `WOODEN_SHOVEL` |
| `wood_axe` | `WOODEN_AXE` |

[`CoreMaterial.matchMaterial(...)`](../../corelibbukkit/compatibilidad/) ayuda a resolver
alias legacy automáticamente, aunque en 1.13+ y **Paper 26.4** se recomienda usar los
nombres modernos directamente.
:::

### Libros escritos (`written-books`)

- `give-item`: cuando es `true`, entrega el libro directamente en el inventario del jugador.
- `title`: título que aparece dentro de la interfaz del libro (admite códigos `&`).
- `name`: nombre visible del ítem del libro en el inventario (admite códigos `&`).
- `pages`: lista de páginas; utiliza el bloque multilínea `|-` de YAML para dar formato con saltos de línea.

### Efectos de poción (`potion-effects`)

Cada entrada de `effects` sigue el formato **`EFECTO:NIVEL:SEGUNDOS`** (por ejemplo,
`SPEED:1:15` aplica Velocidad I durante 15 segundos). Los nombres se resuelven con
[`CorePotionCompat`](../../corelibbukkit/compatibilidad/), compatible tanto con claves de
`Registry.EFFECT` (1.21.3+) como con alias legacy.

:::tip[Comandos para rangos temporales]
La sección `commands` se ejecuta desde la consola reemplazando `<player>` por el nombre del
jugador, ideal para recompensas iniciales o rangos temporales como
`lp user <player> parent addtemp vip 1d` (con LuckPerms).
:::

## Ejemplo completo de `firstjoin.yml`

```yaml
broadcast:
  enabled: false
  messages:
  - '&dI welcome &a<player> &dto our server!'
tell:
  enabled: false
  messages:
  - '&dWelcome to our server, &a<player>&d!'
play-sound:
  enabled: false
  sound: LEVEL_UP
smoke-effect:
  enabled: false
firework:
  enabled: false
kit:
  enabled: false
  items:
  - wood_sword
  - wood_pickaxe
  - wood_spade
  - wood_axe
  - crafting_table
  - cooked_beef
  - chest
  - golden_shovel
  - stick
  - leather_helmet
  - leather_chestplate
  - leather_leggings
  - leather_boots
written-books:
  enabled: false
  give-item: true
  title: '&d&lMUNDOPIXELS'
  name: '&aClick to open'
  pages:
  - |-
    &5Welcome to &6MUNDOPIXELS.

    &3Use the command &a/help!



    &8&oAtt: &c&8&oMundoPixel STAFF
potion-effects:
  enabled: false
  effects:
  - SPEED:1:15
commands:
  enabled: false
  commands:
  - lp user <player> parent addtemp vip 1d
```
