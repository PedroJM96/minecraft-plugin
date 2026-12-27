---
title: Ítems de lobby (items.yml)
description: Referencia para configurar los ítems interactivos de la hotbar en SuperLobbyDeluxe.
---

El archivo `plugins/SuperLobby/items.yml` define los ítems interactivos del lobby que se
entregan al jugador en la barra de acceso rápido (*hotbar*) al entrar, reaparecer o
cambiar de mundo. Este comportamiento y los mundos activos se controlan desde la sección
`lobby-items` de `config.yml`. Tras editar `items.yml`, aplica los cambios con
`/superlobby reload`.

:::note[Ajuste requerido en `config.yml`]
Asegúrate de que `lobby-items.enable: true` esté habilitado en `config.yml` y de incluir
los mundos deseados en `lobby-items.world`.
:::

## Claves disponibles en cada ítem

Cada ítem utiliza un identificador raíz único (como `menu`, `game` o `profile`) con las
siguientes claves:

| Clave | Tipo | Descripción |
| :--- | :--- | :--- |
| `name` | `texto` | Nombre visible del ítem. Admite códigos de color con `&` y el placeholder `<player>`. |
| `material` | `texto` | Material del ítem para servidores modernos (**1.13 – 26.4**, p. ej. `OAK_SIGN`, `MILK_BUCKET`, `PLAYER_HEAD`). |
| `material-old` | `texto` | Material alternativo para servidores legacy (**1.8 – 1.12.2**, p. ej. `SKULL_ITEM:3`). |
| `slot` | `entero` | Posición en el inventario/hotbar donde se coloca el ítem (p. ej. `1`, `2`, `3`). |
| `skull` | `texto` | Textura de cabeza cuando el material es `PLAYER_HEAD` / `SKULL_ITEM:3` (p. ej. `<player>` para usar la skin del jugador; también admite `url:...` y `textures:...`). |
| `commands` | `lista` | Lista de acciones ejecutadas al hacer clic derecho con el ítem (p. ej. `'player: menu'`, `'player: game'`, `'player: profile'`). |
| `delay` | `entero` | Tiempo de espera (*cooldown*) en **segundos** entre usos del ítem para evitar spam (p. ej. `5`, o `-1` para desactivarlo). |
| `permission` | `texto` | Permiso requerido para recibir o utilizar el ítem (p. ej. `superlobby.items.menu`, `superlobby.items.game`, `superlobby.items.profile`). |

:::caution[`SIGN` en Minecraft 1.14+ / Paper 26.4]
En Minecraft **1.14+** y **Paper 26.4**, el nombre válido para `SIGN` es `OAK_SIGN` (o
cualquier variante de madera como `SPRUCE_SIGN`, `BIRCH_SIGN`, etc.).
[`CoreMaterial.matchMaterial(...)`](../../corelibbukkit/compatibilidad/) aplica alias legacy
automáticamente cuando el nombre no existe, pero en servidores modernos se recomienda usar
`OAK_SIGN` directamente.
:::

:::tip[Claves opcionales adicionales]
Los ítems de lobby también admiten `lore` (líneas de descripción), `enchant-glow` (brillo
de encantamiento) y comprobación de versión del cliente con ViaVersion mediante
`version-check`, `version-list` y `no-version-message`.
:::

## Tabla resumen de ítems por defecto

| Ítem | Slot | Material | Permiso |
| :--- | :--- | :--- | :--- |
| `menu` | `1` | `SIGN` (`OAK_SIGN` en 1.14+) | `superlobby.items.menu` |
| `game` | `2` | `MILK_BUCKET` | `superlobby.items.game` |
| `profile` | `3` | `PLAYER_HEAD` / `SKULL_ITEM:3` | `superlobby.items.profile` |

## Ejemplo completo de `items.yml`

```yaml
menu:
  name: '&8<3>  &6Menu &8<3>  &7(Right button)'
  material: SIGN
  slot: 1
  commands:
  - 'player: menu'
  delay: 5
  permission: superlobby.items.menu
game:
  name: '&8<3>  &6Game Modes &8<3>  &7(Right button)'
  material: MILK_BUCKET
  slot: 2
  commands:
  - 'player: game'
  delay: 5
  permission: superlobby.items.game
profile:
  name: '&8<3>  &6Profile &a<player> &8<3>  &7(Right button)'
  material: PLAYER_HEAD
  material-old: SKULL_ITEM:3
  slot: 3
  skull: <player>
  commands:
  - 'player: profile'
  delay: 5
  permission: superlobby.items.profile
```
