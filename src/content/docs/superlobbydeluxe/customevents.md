---
title: Custom Events (customevents.yml)
description: Reference for configuring permission-based join and quit events in SuperLobbyDeluxe.
---

The `plugins/SuperLobby/customevents.yml` file defines custom **join** and **quit** events
applied to players based on their permissions (for example `owner`, `silent`, `god`,
`vip++`, `vip`, and `default`). After editing `customevents.yml`, apply changes with
`/superlobby reload`.

:::note[Required setting in `config.yml`]
For custom join/quit events to run, make sure `custom-events: true` is enabled in
`config.yml`.
:::

## Available Keys per Group

Each top-level key defines a group block with the following properties:

| Key | Type | Description |
| :--- | :--- | :--- |
| `permission` | `string` | Permission required for this block to apply to the player (e.g. `superlobby.owner`, `superlobby.staff`, `superlobby.default`). |
| `join-message` | `string` | Chat message sent when the player joins. Supports `&` color codes, `<player>`, and the special value `none` to suppress it (as in `silent`). |
| `quit-message` | `string` | Chat message sent when the player leaves. Also supports `&`, `<player>`, and `none`. |
| `join-firework` | `string` | Launches fireworks on join using the `type/color, amount` format (e.g. `random, 5`). Powered by `CoreFirework`. |
| `join-sound` | `string` | Sound played on join on modern servers (**1.13 – 26.4**, e.g. `ENTITY_GENERIC_EXPLODE`), resolved via [`CoreSoundCompat`](../../corelibbukkit/compatibilidad/). |
| `join-sound-old` | `string` | Equivalent sound name for legacy servers (**<1.13**, e.g. `EXPLODE`). |
| `join-sound-global` | `boolean` | If `true`, all online players hear the join sound; if `false` (or omitted), only the joining player hears it. |

:::note[Additional optional keys]
The plugin also recognizes `join-gamemode` (sets the player's game mode on join) and
`join-comands` (list of commands executed when the player joins).
:::

## Priority & Ordering

:::tip[Order groups from highest to lowest rank]
SuperLobbyDeluxe evaluates groups from top to bottom and stops at the first match. Always
order your groups from highest to lowest rank (for example
`owner` → `silent` → `god` → `vip++` → `vip` → `default`) so privileged players match
their intended event block instead of `default`.
:::

## Complete `customevents.yml` Example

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
