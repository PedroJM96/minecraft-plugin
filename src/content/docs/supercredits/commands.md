---
title: Commands & Permissions
description: Complete list of player commands, admin commands, and permission nodes for SuperCredits.
---

SuperCredits separates **player commands** (defaulting to `/credits`, configurable via
`command:` in `config.yml` with aliases from `aliases:` such as `/creditos`) from
**administrative commands** (`/supercredits`, aliases `/sc` and `/supercreditos`).

## Player Commands

| Command | Aliases | Description | Permission |
| :--- | :--- | :--- | :--- |
| `/credits` | — | Checks your own credits balance. | `supercredits.player.balance` |
| `/credits balance` | `bal`, `me`, `value` | Checks your own credits balance. | `supercredits.player.balance` |
| `/credits pay <player> <amount>` | — | Transfers credits atomically to an online player (blocks self-payments). | `supercredits.player.pay` |
| `/credits top` | — | Displays the top 10 credits leaderboard (45-second TTL cache). | `supercredits.player.top` |
| `/credits shop <name>` | `tienda` | Opens a configured shop GUI from `shops.yml`. | `supercredits.player.shop` |
| `/credits shops` | `tiendas` | Lists available shops. | `supercredits.player.shops` |
| `/credits help` | `ayuda`, `?` | Displays player command help. | `supercredits.player.use` |

:::note
Opening a specific shop also checks the shop's own `settings-permission` node defined in
`shops.yml` (for example `supercredits.shop.shop1`).
:::

## Admin Commands

All administrative subcommands run under `/supercredits` (aliases: `/sc`, `/supercreditos`):

| Command | Aliases | Description | Permission |
| :--- | :--- | :--- | :--- |
| `/supercredits add <player> <amount>` | `give` | Adds credits to a player. | `supercredits.admin.add` |
| `/supercredits remove <player> <amount>` | `delete` | Removes credits from a player. | `supercredits.admin.remove` |
| `/supercredits set <player> <amount>` | — | Sets a player's exact credits balance. | `supercredits.admin.set` |
| `/supercredits check <player>` | `see` | Inspects another player's credits balance. | `supercredits.admin.check` |
| `/supercredits open <player> <shop>` | — | Opens a shop GUI for an online player. | `supercredits.admin.open` |
| `/supercredits mysterybox create <name>` | — | Creates a MysteryBox at the targeted block. | `supercredits.admin.mysterybox` |
| `/supercredits mysterybox remove <name>` | — | Removes an existing MysteryBox. | `supercredits.admin.mysterybox` |
| `/supercredits reload` | — | Reloads `config.yml`, messages, `shops.yml`, and `mysterybox.yml`. | `supercredits.admin.reload` |
| `/supercredits help` | `ayuda`, `?` | Displays admin command help. | `supercredits.admin` |

## Permissions (`plugin.yml`)

### Player Permissions (default: `true`)

| Permission | Description | Default |
| :--- | :--- | :--- |
| `supercredits.player.*` | Grants access to all default player permissions below. | `true` |
| `supercredits.player.use` | Allows using the main credits command and help command. | `true` |
| `supercredits.player.balance` | Allows checking your own credits balance. | `true` |
| `supercredits.player.pay` | Allows paying credits to another player. | `true` |
| `supercredits.player.shop` | Allows opening a credits shop GUI. | `true` |
| `supercredits.player.shops` | Allows listing available credits shops. | `true` |
| `supercredits.player.top` | Allows viewing the top credits leaderboard. | `true` |
| `supercredits.player.mysterybox` | Allows opening MysteryBoxes. | `true` |

### Admin Permissions (default: `op`)

| Permission | Description | Default |
| :--- | :--- | :--- |
| `supercredits.admin.*` | Grants access to all administrative permissions below. | `op` |
| `supercredits.admin` | Access to the main `/supercredits` command and MysteryBox block-protection bypass. | `op` |
| `supercredits.admin.add` | Allows adding credits to a player. | `op` |
| `supercredits.admin.remove` | Allows removing credits from a player. | `op` |
| `supercredits.admin.set` | Allows setting a player's credits balance. | `op` |
| `supercredits.admin.check` | Allows checking another player's credits balance. | `op` |
| `supercredits.admin.open` | Allows opening a credits shop GUI for a player. | `op` |
| `supercredits.admin.mysterybox` | Allows creating and removing MysteryBoxes. | `op` |
| `supercredits.admin.reload` | Allows reloading SuperCredits configuration files. | `op` |

:::tip[Configurable Shop & Item Permissions]
In addition to the nodes declared in `plugin.yml`, each shop in `shops.yml` can define its
own `settings-permission` (e.g. `supercredits.shop.<name>`) and individual items can define
their own `permission` (e.g. `sc.claim.diamond`).
:::
