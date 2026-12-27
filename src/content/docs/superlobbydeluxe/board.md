---
title: Scoreboard (board.yml)
description: Complete reference for configuring the animated sidebar scoreboard in SuperLobbyDeluxe.
---

The `plugins/SuperLobby/board.yml` file configures the animated sidebar scoreboard shown to
players in selected worlds. A maximum of **15 lines** is allowed by Minecraft's sidebar.
After editing `board.yml`, apply your changes with `/superlobby reload`.

## General Settings (`settings-*`)

Top-level keys control whether the scoreboard is active, where it appears, and how its
title animates:

| Key | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `settings-enable` | `boolean` | `true` | Enables (`true`) or disables (`false`) the animated scoreboard. |
| `settings-update-title` | `integer` | `3` | Title animation/update interval in **ticks** (`20 ticks = 1 second`). |
| `settings-world` | `list` | `world`, `lobby`, `hub` | List of worlds where the scoreboard is displayed. |
| `settings-title` | `list` | 21 frames | List of animation frames alternated as the scoreboard title (supports `&` color codes). Use a single element to disable title animation. |

```yaml
settings-enable: true
settings-update-title: 3
settings-world:
- world
- lobby
- hub
settings-title:
- '&7< &6&lSuperLobby &7>'
- '&7< &6&lSuperLobby &7>'
- '&7< &6&lSuperLobby &7>'
- '&7> &6&lSuperLobby &7<'
- '&7> &6&lperLob &7<'
- '&7> &6&lrL &7<'
- '&7> &7<'
- '&7< &6&lrL &7>'
- '&7< &6&lperLob &7>'
- '&7< &6&lSuperLobby &7>'
- '&7< &6&lSuperLobby &7>'
- '&7< &e&lS&6&luperLobby &7>'
- '&7< &6&lS&e&lu&6&lperLobby &7>'
- '&7< &6&lSu&e&lp&6&lerLobby &7>'
- '&7< &6&lSup&e&le&6&lrLobby &7>'
- '&7< &6&lSupe&e&lr&6&lLobby &7>'
- '&7< &6&lSuper&e&lL&6&lobby &7>'
- '&7< &6&lSuperL&e&lo&6&lbby &7>'
- '&7< &6&lSuperLo&e&lb&6&lby &7>'
- '&7< &6&lSuperLob&e&lb&6&ly &7>'
- '&7< &6&lSuperLobb&e&ly &7>'
```

## Scoreboard Lines (`board:`)

Each entry under `board:` (`line1`, `line2`, ..., up to 15 elements) is displayed from top
to bottom on the sidebar.

| Field | Type | Description |
| :--- | :--- | :--- |
| `content` | `list` | List of text frames rotated on that line. Supports `&` color codes, built-in placeholders (such as `<player>`), **PlaceholderAPI** placeholders (such as `%essentials_nickname%`), blank lines (`' '`), and spacing strings (`'                    '`) to control sidebar width. |
| `update` | `integer` | Update interval in **ticks** (`20 ticks = 1 second`). Low values (e.g. `10`) suit scrolling/marquee text animations, medium values (e.g. `120`) alternate dynamic data such as name/nickname, and high values (e.g. `1000`) are meant for static lines. |

:::tip[Balancing animation speed and performance]
Only use low `update` intervals on lines that actually animate (like `line8`). Keep static
or blank lines at a high interval such as `1000` ticks.
:::

## Compatibility Notes

:::note[Powered by `CoreBoard` & `CoreBoardLine`]
SuperLobbyDeluxe delegates sidebar rendering to [`CoreBoard`](../../corelibbukkit/scoreboard/)
and `CoreBoardLine` from **CoreLibBukkit**:
- Supports **HEX** colors (`§x§R§R§G§G§B§B`) without breaking formatting across prefix/suffix splits.
- Uses `Criteria.DUMMY` on modern servers (**1.19.2 – 26.4+**) via public reflection, with automatic fallback for older Spigot APIs.
- Allows up to **64 characters** per `prefix`/`suffix` part on **1.13 – 26.4+**, falling back to **16 characters** on **1.8 – 1.12.2**.
:::

## Complete `board.yml` Example

```yaml
settings-enable: true
settings-update-title: 3
settings-world:
- world
- lobby
- hub
settings-title:
- '&7< &6&lSuperLobby &7>'
- '&7< &6&lSuperLobby &7>'
- '&7< &6&lSuperLobby &7>'
- '&7> &6&lSuperLobby &7<'
- '&7> &6&lperLob &7<'
- '&7> &6&lrL &7<'
- '&7> &7<'
- '&7< &6&lrL &7>'
- '&7< &6&lperLob &7>'
- '&7< &6&lSuperLobby &7>'
- '&7< &6&lSuperLobby &7>'
- '&7< &e&lS&6&luperLobby &7>'
- '&7< &6&lS&e&lu&6&lperLobby &7>'
- '&7< &6&lSu&e&lp&6&lerLobby &7>'
- '&7< &6&lSup&e&le&6&lrLobby &7>'
- '&7< &6&lSupe&e&lr&6&lLobby &7>'
- '&7< &6&lSuper&e&lL&6&lobby &7>'
- '&7< &6&lSuperL&e&lo&6&lbby &7>'
- '&7< &6&lSuperLo&e&lb&6&lby &7>'
- '&7< &6&lSuperLob&e&lb&6&ly &7>'
- '&7< &6&lSuperLobb&e&ly &7>'

board:
  line1:
    content:
    - ' '
    update: 1000
  line2:
    content:
    - '&a&lName: &7<player>'
    - '&a&lNick: &7%essentials_nickname%'
    update: 120
  line3:
    content:
    - '                    '
    update: 1000
  line4:
    content:
    - '&a&lRank: &7User '
    update: 1000
  line5:
    content:
    - ' '
    update: 1000
  line6:
    content:
    - '&a&lCoins: &70 '
    update: 1000
  line7:
    content:
    - ' '
    update: 1000
  line8:
    content:
    - '&7Buy you rank in y&7_'
    - '&7uy you rank in yo&8_'
    - '&7y you rank in you&7_'
    - '&7 you rank in yous&8_'
    - '&7you rank in youse&7_'
    - '&7ou rank in youser&8_'
    - '&7u rank in youserv&7_'
    - '&7 rank in youserve&8_'
    - '&7rank in youserver&7_'
    - '&7ank in youservern&8_'
    - '&7nk in youserverna&7_'
    - '&7k in youservernam&8_'
    - '&7 in youservername&7_'
    - '&7in youservername.&8_'
    - '&7n youservername.c&7_'
    - '&7 youservername.co&8_'
    - '&7youservername.com&7_'
    - '&7youservername.com&8_'
    - '&7youservername.com&7_'
    - '&7youservername.com&8_'
    update: 10
```
