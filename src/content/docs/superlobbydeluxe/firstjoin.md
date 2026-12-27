---
title: First Join (firstjoin.yml)
description: Complete reference for first-join welcome actions, kits, written books, effects, and commands in SuperLobbyDeluxe.
---

The `plugins/SuperLobby/firstjoin.yml` file defines actions executed **only the first time**
a player joins the server. Every section defaults to `enabled: false` so you can opt in to
only the welcome features you need. After editing `firstjoin.yml`, apply your changes with
`/superlobby reload`.

:::note[Disabled by default]
All nine sections in `firstjoin.yml` ship with `enabled: false`. Set `enabled: true` on
each block you want to activate.
:::

## Sections Overview

| Section | Keys | Description |
| :--- | :--- | :--- |
| `broadcast` | `enabled`, `messages` | Announces the new player's arrival in global chat. Supports `&` color codes and `<player>`. |
| `tell` | `enabled`, `messages` | Sends a private welcome message to the new player. Supports `&` color codes and `<player>`. |
| `play-sound` | `enabled`, `sound` | Plays a sound for the player (e.g. `LEVEL_UP`), resolved via [`CoreSoundCompat`](../../corelibbukkit/compatibilidad/) for legacy and modern compatibility. |
| `smoke-effect` | `enabled` | Spawns a visual smoke effect at the player's location. |
| `firework` | `enabled` | Launches fireworks when the player joins (via `CoreFirework`). |
| `kit` | `enabled`, `items` | Gives a starter kit of items to the new player. |
| `written-books` | `enabled`, `give-item`, `title`, `name`, `pages` | Gives and/or opens a welcome written book. Supports multiline pages with `\|-` and `&` color codes. |
| `potion-effects` | `enabled`, `effects` | Applies starter potion effects using `EFFECT:LEVEL:SECONDS` (e.g. `SPEED:1:15`), resolved via [`CorePotionCompat`](../../corelibbukkit/compatibilidad/). |
| `commands` | `enabled`, `commands` | Runs console commands automatically for the new player. Supports `<player>` (e.g. `lp user <player> parent addtemp vip 1d`). |

## Key Details & Compatibility Notes

### Starter Kit (`kit`)

:::caution[Legacy material names on 1.13 – 26.4]
The default `kit.items` list uses legacy names such as `wood_sword`, `wood_pickaxe`,
`wood_spade`, and `wood_axe`. On **1.13 – 26.4**, their modern equivalents are:

| Legacy Name | Modern Name (`1.13 – 26.4`) |
| :--- | :--- |
| `wood_sword` | `WOODEN_SWORD` |
| `wood_pickaxe` | `WOODEN_PICKAXE` |
| `wood_spade` | `WOODEN_SHOVEL` |
| `wood_axe` | `WOODEN_AXE` |

[`CoreMaterial.matchMaterial(...)`](../../corelibbukkit/compatibilidad/) automatically helps
resolve legacy aliases, though using the modern material names is recommended on 1.13+ and
**Paper 26.4**.
:::

### Written Books (`written-books`)

- `give-item`: when `true`, places the written book directly in the player's inventory.
- `title`: book title shown inside the book interface (supports `&` codes).
- `name`: display name of the book item in the inventory (supports `&` codes).
- `pages`: list of pages; use YAML's `|-` block scalar syntax for clean multiline formatting.

### Potion Effects (`potion-effects`)

Each entry in `effects` follows the **`EFFECT:LEVEL:SECONDS`** format (for example,
`SPEED:1:15` applies Speed I for 15 seconds). Effect names are resolved via
[`CorePotionCompat`](../../corelibbukkit/compatibilidad/), which supports both modern
`Registry.EFFECT` keys (1.21.3+) and legacy aliases.

:::tip[Using `commands` for temporary ranks]
The `commands` section runs from the console with `<player>` replaced by the joining
player's username, making it ideal for granting starter rewards or temporary ranks such as
`lp user <player> parent addtemp vip 1d` (with LuckPerms).
:::

## Complete `firstjoin.yml` Example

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
