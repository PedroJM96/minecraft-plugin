---
title: Automatic Announcer (announcer.yml)
description: Reference for configuring automatic chat, title, BossBar, and ActionBar announcements in SuperLobbyDeluxe.
---

The `plugins/SuperLobby/announcer.yml` file configures periodic announcements sent to
players across four independent channels: **chat messages**, **screen titles**, **BossBar**,
and **ActionBar**. After editing, apply changes with `/superlobby reload`.

:::note[Adding multiple entries]
Within each `list:` section, entries are defined as a YAML map (for example `message1`,
`message2`, `titles1`, `bossbar1`, `actionbar1`). You can add as many numbered or uniquely
named entries as you need—they are cycled in order.
:::

## `message` (Chat Announcements)

Sends multi-line announcements directly to players' chat.

| Key | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `enable` | `boolean` | `true` | Enables or disables automatic chat announcements. |
| `interval` | `integer` | `400` | Delay in **ticks** between each announcement (`20 ticks = 1 second`). |
| `list` | `map` | `message1`…`message4` | Map of entries where each key holds a list of text lines supporting `&` color codes. |

```yaml
message:
  enable: true
  interval: 400
  list:
    message1:
    - '&6&l&m>-----------------------------------------<'
    - '&e&l>&e&l> &6Add more awesome features to your server with the plugin:'
    - '&e&l>&e&l> &6https://www.spigotmc.org/resources/deluxeplayeroptions.33033/'
    - '&6&l&m>-----------------------------------------<'
    message2:
    - '&6&l&m>-----------------------------------------<'
    - '&e&l>&e&l> &6You can try all the features of this plugin on the mc.mundopixels.net
      server.'
    - '&6&l&m>-----------------------------------------<'
    message3:
    - '&6&l&m>-----------------------------------------<'
    - '&e&l>&e&l> &6Manage the maintenance of your server or network with the plugin:'
    - '&e&l>&e&l> &6https://www.spigotmc.org/resources/deluxemaintenance.38418/'
    - '&6&l&m>-----------------------------------------<'
    message4:
    - '&6&l&m>-----------------------------------------<'
    - '&e&l>&e&l> &6Increase the popularity of your server with the plugin:'
    - '&e&l>&e&l> &6https://www.spigotmc.org/resources/referralsystem.29709/'
    - '&6&l&m>-----------------------------------------<'
```

## `titles` (Screen Titles)

Displays centered titles and subtitles on players' screens.

| Key | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `enable` | `boolean` | `true` | Enables or disables automatic screen titles. |
| `interval` | `integer` | `500` | Delay in **ticks** between each title announcement. |
| `list` | `map` | `titles1`, `titles2` | Map of title entries. |

Each entry inside `list:` supports the following fields:

| Field | Type | Description |
| :--- | :--- | :--- |
| `fadein` | `integer` | Fade-in duration in **ticks** (`20 ticks = 1 second`). |
| `stay` | `integer` | On-screen hold duration in **ticks**. |
| `fadeout` | `integer` | Fade-out duration in **ticks**. |
| `title` | `string` | Main title text (supports `&` color codes). |
| `subtitle` | `string` | Subtitle text shown below the main title (supports `&` color codes). |

```yaml
titles:
  enable: true
  interval: 500
  list:
    titles1:
      fadein: 20
      stay: 50
      fadeout: 10
      title: '&6&lMUNDO&f&lPIXELS &fNETWORK!'
      subtitle: '&6The best server.'
    titles2:
      fadein: 20
      stay: 50
      fadeout: 10
      title: '&bOfficial server.'
      subtitle: '&bmc.mundopixels.net'
```

## `bossbar` (Top BossBar)

Displays periodic announcements in the top BossBar.

| Key | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `enable` | `boolean` | `true` | Enables or disables automatic BossBar announcements. |
| `interval` | `integer` | `200` | Delay in **ticks** between each BossBar announcement. |
| `list` | `map` | `bossbar1`, `bossbar2` | Map of BossBar entries. |

Each entry inside `list:` supports the following fields:

| Field | Type | Description |
| :--- | :--- | :--- |
| `color` | `string` | Bar color: `RED`, `PURPLE`, `BLUE`, `GREEN`, `YELLOW`, `PINK`, or `WHITE`. |
| `style` | `string` | Bar segmentation style: `NOTCHED_20`, `SOLID`, `NOTCHED_6`, `NOTCHED_10`, or `NOTCHED_12`. |
| `seconds` | `integer` | Display duration in **seconds** (e.g. `10`). |
| `message` | `string` | Text displayed on the BossBar (supports `&` color codes). |

```yaml
bossbar:
  enable: true
  interval: 200
  list:
    bossbar1:
      color: RED
      style: NOTCHED_20
      seconds: 10
      message: '&bmc.mundopixels.net'
    bossbar2:
      color: PURPLE
      style: NOTCHED_20
      seconds: 10
      message: '&6&lMUNDO&f&lPIXELS &fNETWORK!'
```

## `actionbar` (ActionBar)

Displays short messages above the player's hotbar / XP bar.

| Key | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `enable` | `boolean` | `true` | Enables or disables automatic ActionBar announcements. |
| `interval` | `integer` | `300` | Delay in **ticks** between each ActionBar announcement. |
| `list` | `map` | `actionbar1`, `actionbar2` | Map of ActionBar entries. |

Each entry inside `list:` supports the following fields:

| Field | Type | Description |
| :--- | :--- | :--- |
| `stay` | `integer` | Display duration in **ticks** (e.g. `50`, equivalent to `2.5` seconds). |
| `message` | `string` | Text shown in the ActionBar (supports `&` color codes). |

```yaml
actionbar:
  enable: true
  interval: 300
  list:
    actionbar1:
      stay: 50
      message: '&bmc.mundopixels.net'
    actionbar2:
      stay: 50
      message: '&6&lMUNDO&f&lPIXELS &fNETWORK!'
```

:::tip[Ticks vs. Seconds]
In `announcer.yml`, all `interval` values as well as `fadein`, `stay`, and `fadeout` are
measured in **ticks** (`20 ticks = 1 second`), whereas `bossbar` uses `seconds` for its
display duration.
:::
