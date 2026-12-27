---
title: Commands & Permissions
description: Commands and permission nodes for SuperLobbyDeluxe.
---

## Commands

The main command is `/superlobby` (alias `/sl`) and requires `superlobby.use`.

| Command | Description | Permission |
| :--- | :--- | :--- |
| `/spawn` | Teleports you to the lobby spawn. | `superlobby.use` |
| `/spawn <name>` | Teleports you to a specific spawn. | `superlobby.use` |
| `/spawn <name> <player>` | Teleports another online player to a spawn. | `superlobby.admin` |
| `/superlobby help` · `/sl ?` | Displays command help. | `superlobby.use` |
| `/superlobby reload` | Reloads configuration, messages, items, menus, announcers, scoreboard, and tab-complete. | `superlobby.admin` |
| `/superlobby setspawn <name>` | Creates or updates a spawn at your current location. | `superlobby.admin` |
| `/superlobby remspawn <name\|all>` | Removes a specific spawn or all spawns. | `superlobby.admin` |
| `/superlobby setspawnpermission <name> <perm>` | Assigns a required permission to a spawn. | `superlobby.admin` |
| `/superlobby setspawnradius <name> <radius>` | Sets the numeric protection radius for a spawn. | `superlobby.admin` |
| `/superlobby openmenu <player> <menu>` | Opens a GUI menu for an online player. | `superlobby.admin` |

:::note
`/spawn` is only registered if `command-spawn: true` in `config.yml`. The subcommands
`setspawn`, `remspawn`, `setspawnpermission`, and `setspawnradius` cannot be run from console.
:::

### Dynamic Commands

Additional commands are registered from configuration:

- **Menus** (`menus.yml`): each menu registers its `settings-open-commands` (by default `/menu`, `/game`, `/profile`, `/shop`) guarded by `settings-permission`.
- **Info commands** (`infocommands.yml`, when `info-commands: true`): each entry registers its `command` (by default `/info`, `/youtubers`, `/socialpages`, `/rewards`, `/rules`, `/help`) guarded by its `permission`.

## Permissions Declared in `plugin.yml`

| Permission | Description | Default |
| :--- | :--- | :--- |
| `superlobby.admin` | Access to all administrative commands. | `op` |
| `superlobby.staff` | Bypass lobby world protections (in creative mode) and tab-complete restrictions. | `op` |
| `superlobby.use` | Access to basic commands such as `/spawn`. | `true` |

## Permissions Checked in Code

These nodes are checked by the plugin but not declared in `plugin.yml` (by default only OPs have them):

| Permission | Effect |
| :--- | :--- |
| `join.bypass.clearinventory` | Keeps inventory on join (requires `join-clear-inventory-bypass: true`). |
| `join.bypass.clearchat` | Skips clearing chat on join (requires `join-clear-chat-bypass: true`). |
| `superLobby.chat.color` | Allows `&` color codes in chat (when `chat-format.enable: true`). |
| `superLobby.chat.magic` | Allows `&k` magic formatting in chat. |

## Configurable Permissions (Defaults)

| File / Key | Default Permission |
| :--- | :--- |
| `config.yml` → `commands-blacklist.bypass` | `superlobby.admin` |
| `config.yml` → `disable-tab-complete.bypass` | `superlobby.staff` |
| `items.yml` → `permission` | `superlobby.items.menu`, `superlobby.items.game`, `superlobby.items.profile` |
| `menus.yml` → `settings-permission` | `superlobby.menu.menu`, `superlobby.menu.game`, `superlobby.menu.profile`, `superlobby.menu.shop` |
| `menus.yml` → `permission` (items) | `superlobby.permission-view`, `superlobby.server.builder`, `superlobby.diamond`, `superlobby.gold` |
| `infocommands.yml` → `permission` | `superlobby.info`, `superlobby.youtubers`, `superlobby.socialpages`, `superlobby.rewards`, `superlobby.rules`, `superlobby.help` |
| `customevents.yml` → `permission` | `superlobby.owner`, `superlobby.staff`, `superlobby.god`, `superlobby.vip++`, `superlobby.vip`, `superlobby.default` |
