---
title: Lobby Items (items.yml)
description: Reference for configuring interactive lobby hotbar items in SuperLobbyDeluxe.
---

The `plugins/SuperLobby/items.yml` file defines the interactive lobby items given to
players in their hotbar when joining the server, respawning, or changing worlds. Delivery
triggers and target worlds are controlled from the `lobby-items` section of `config.yml`.
After editing `items.yml`, apply your changes with `/superlobby reload`.

:::note[Required setting in `config.yml`]
Make sure `lobby-items.enable: true` is enabled in `config.yml` and that the desired
worlds are listed under `lobby-items.world`.
:::

## Available Keys per Item

Each item uses a unique root identifier (such as `menu`, `game`, or `profile`) with the
following keys:

| Key | Type | Description |
| :--- | :--- | :--- |
| `name` | `string` | Display name of the item. Supports `&` color codes and the `<player>` placeholder. |
| `material` | `string` | Item material for modern servers (**1.13 – 26.4**, e.g. `OAK_SIGN`, `MILK_BUCKET`, `PLAYER_HEAD`). |
| `material-old` | `string` | Fallback material for legacy servers (**1.8 – 1.12.2**, e.g. `SKULL_ITEM:3`). |
| `slot` | `integer` | Inventory/hotbar position where the item is placed (e.g. `1`, `2`, `3`). |
| `skull` | `string` | Head texture when using `PLAYER_HEAD` / `SKULL_ITEM:3` (e.g. `<player>` for the player's own skin; also supports `url:...` and `textures:...`). |
| `commands` | `list` | Actions executed when right-clicking the item (e.g. `'player: menu'`, `'player: game'`, `'player: profile'`). |
| `delay` | `integer` | Cooldown in **seconds** between uses to prevent spam (e.g. `5`, or `-1` to disable). |
| `permission` | `string` | Permission required to receive or use the item (e.g. `superlobby.items.menu`, `superlobby.items.game`, `superlobby.items.profile`). |

:::caution[`SIGN` on Minecraft 1.14+ / Paper 26.4]
In Minecraft **1.14+** and **Paper 26.4**, the valid material name for `SIGN` is
`OAK_SIGN` (or any other wood variant such as `SPRUCE_SIGN`, `BIRCH_SIGN`, etc.).
[`CoreMaterial.matchMaterial(...)`](../../corelibbukkit/compatibilidad/) automatically
applies legacy aliases when a name is missing, but using `OAK_SIGN` directly is
recommended on modern servers.
:::

:::tip[Additional optional keys]
Lobby items also support `lore` (description lines), `enchant-glow` (adds an enchantment
glint), and ViaVersion client restrictions via `version-check`, `version-list`, and
`no-version-message`.
:::

## Default Items Summary

| Item | Slot | Material | Permission |
| :--- | :--- | :--- | :--- |
| `menu` | `1` | `SIGN` (`OAK_SIGN` on 1.14+) | `superlobby.items.menu` |
| `game` | `2` | `MILK_BUCKET` | `superlobby.items.game` |
| `profile` | `3` | `PLAYER_HEAD` / `SKULL_ITEM:3` | `superlobby.items.profile` |

## Complete `items.yml` Example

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
