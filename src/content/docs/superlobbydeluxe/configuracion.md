---
title: Configuration
description: Reference for SuperLobbyDeluxe YAML files and their default values.
---

All configuration files are generated in `plugins/SuperLobby/` on first startup. After editing
them, apply your changes with `/superlobby reload`.

| File | Purpose |
| :--- | :--- |
| `config.yml` | General settings, language, protections, `void-tp`, `jump-pads`, tab, titles, BossBar, ActionBar, MOTD, command blacklist, and tab-complete. |
| `spawn.yml` | Spawn locations, assigned permissions, and protection radii (managed via `/sl setspawn…` commands). |
| `items.yml` | Lobby items. |
| `menus.yml` | GUI menus. |
| `board.yml` | Animated scoreboard. |
| `chat.yml` | Per-group chat formatting (Vault). |
| `announcer.yml` | Automatic announcers. |
| `firstjoin.yml` | First-join actions. |
| `infocommands.yml` | Custom info commands. |
| `customevents.yml` | Permission-based join/quit events. |
| `messages_*.yml` | Plugin translations (`EN`, `ES`, `NL`, `RU`, `ZH`). |

## `config.yml`

Main configuration file at `plugins/SuperLobby/config.yml`.

### General & Join Options

| Key | Default | Description |
| :--- | :--- | :--- |
| `debug` | `false` | Enables developer debug logging. |
| `newconfig` | `true` | Internal marker for the current config format. |
| `update-check` | `true` | Checks for new plugin updates on startup or join. |
| `prefix` | `'&6SuperLobby &e>> &7'` | Prefix used in plugin messages. |
| `messages` | `EN` | Plugin message language (`EN`, `ES`, `NL`, `RU`, `ZH`). |
| `join-clear-inventory` | `true` | Clears the player's inventory on join. |
| `join-clear-inventory-bypass` | `false` | When `true`, players with `join.bypass.clearinventory` keep their inventory. |
| `join-clear-chat` | `true` | Clears the player's chat on join. |
| `join-clear-chat-bypass` | `false` | When `true`, players with `join.bypass.clearchat` skip chat clearing. |
| `join-spawn` | `true` | Teleports the player to spawn on join. |
| `command-spawn` | `true` | Enables and registers the `/spawn` command. |
| `info-commands` | `true` | Enables custom info commands defined in `infocommands.yml`. |
| `custom-events` | `true` | Enables custom join/quit events defined in `customevents.yml`. |
| `disable-achievements` | `true` | Hides achievements/advancements (compatible with **Paper 26.4** via `GameRule` reflection in `CoreUtils.setGameRule`). |
| `menu` | `true` | Enables GUI menus defined in `menus.yml`. |

```yaml
debug: false
newconfig: true
update-check: true
prefix: '&6SuperLobby &e>> &7'
messages: EN
join-clear-inventory: true
join-clear-inventory-bypass: false
join-clear-chat: true
join-clear-chat-bypass: false
join-spawn: true
command-spawn: true
info-commands: true
custom-events: true
disable-achievements: true
menu: true
```

### World Protections

All protections share the exact same three-key structure:

| Subkey | Type | Description |
| :--- | :--- | :--- |
| `enable` | `boolean` | Enables or disables the protection. |
| `use-spawn-radius` | `boolean` | When `true`, applies only within the radius configured in `spawn.yml`; when `false`, applies to the whole world. |
| `world` | `list` | List of worlds where the protection is active (defaults to `lobby` and `auth`). |

```yaml
disable-block-break:
  enable: true
  use-spawn-radius: false
  world:
  - 'lobby'
  - 'auth'
```

:::note[Protection Bypass]
Players with `OP` or the `superlobby.staff` permission (in creative mode) bypass lobby protections.
:::

#### Interactions

| Key | Default (`enable`) | What it blocks or protects |
| :--- | :--- | :--- |
| `disable-daylight-sensor-interaction` | `true` | Interaction with daylight sensors. |
| `disable-dropper-interaction` | `true` | Interaction with droppers. |
| `disable-hopper-interaction` | `true` | Interaction with hoppers. |
| `disable-fence-gate-interaction` | `true` | Opening/closing fence gates. |
| `disable-trapdoor-interaction` | `true` | Opening/closing trapdoors. |
| `disable-button-interaction` | `true` | Pressing buttons. |
| `disable-dispenser-interaction` | `true` | Interaction with dispensers. |
| `disable-noteblock-interaction` | `true` | Interaction with note blocks. |
| `disable-armorstands-interaction` | `true` | Interaction with Armor Stands. |
| `disable-door-interaction` | `true` | Opening/closing doors. |
| `frame-protect` | `true` | Protects Item Frames. |
| `farm-protect` | `true` | Protects farmland from trampling. |

#### World, Blocks & Inventory

| Key | Default (`enable`) | What it blocks or protects |
| :--- | :--- | :--- |
| `disable-rain` | `true` | Prevents rain in listed worlds. |
| `disable-block-break` | `true` | Prevents breaking blocks. |
| `disable-block-place` | `true` | Prevents placing blocks. |
| `disable-block-burn` | `true` | Prevents blocks from burning. |
| `disable-drop-item` | `true` | Prevents dropping items from inventory. |
| `disable-item-move` | `true` | Prevents moving items inside inventory. |
| `disable-item-damage` | `true` | Prevents item durability loss. |
| `disable-pick-up-items` | `true` | Prevents picking up dropped items. |
| `disable-entity-explode` | `true` | Disables entity explosions (TNT, creepers, etc.). |
| `disable-damage` | `true` | Disables all player damage. |
| `disable-hunger` | `true` | Prevents hunger loss. |
| `disable-death-message` | `true` | Hides death messages in chat. |
| `disable-creature-spawn` | `true` | Prevents natural monster and animal spawning. |
| `clear-drops-on-death` | `true` | Clears dropped items on player death. |

### Lobby Items, Void TP & Day/Night Cycle

| Section | Main Keys | Description |
| :--- | :--- | :--- |
| `lobby-items` | `enable`, `join-server`, `respawn`, `join-world`, `use-spawn-radius`, `world` | Gives items from `items.yml` on join, respawn, or world change (`world: [lobby]`). |
| `void-tp` | `enable`, `level`, `world` | Teleports players back to spawn when their `Y` coordinate drops below `level` (`0`). |
| `always-day` | `enable`, `world` | Keeps the world permanently daytime (`enable: true`). |
| `always-night` | `enable`, `world` | Keeps the world permanently nighttime (`enable: false`). |

:::caution[Day/Night Cycle Conflict]
Do not enable both `always-day` and `always-night` in the same `world`, as both will conflict when setting world time.
:::

```yaml
lobby-items:
  enable: true
  join-server: true
  respawn: true
  join-world: true
  use-spawn-radius: false
  world:
  - 'lobby'

void-tp:
  enable: true
  level: 0
  world:
  - 'lobby'
  - 'auth'

always-day:
  enable: true
  world:
  - 'lobby'
  - 'auth'

always-night:
  enable: false
  world:
  - 'lobby'
  - 'auth'
```

### Jump Pads (`jump-pads`)

Launches players when stepping on the configured pressure plate.

| Key | Default | Description |
| :--- | :--- | :--- |
| `enable` | `true` | Enables jump pads. |
| `plate-block` | `'LIGHT_WEIGHTED_PRESSURE_PLATE'` | Plate material on **1.13 – 26.4**. |
| `plate-block-old` | `'GOLD_PLATE'` | Plate material on **1.8 – 1.12.2**. |
| `sound` | `'BLOCK_PISTON_EXTEND'` | Sound played on **1.9 – 26.4**. |
| `sound-old` | `'PISTON_EXTEND'` | Sound played on **1.8**. |
| `use-spawn-radius` | `false` | Restricts jump pads to the spawn radius when `true`. |
| `world` | `['lobby', 'auth']` | Worlds where jump pads are active. |

```yaml
jump-pads:
  enable: true
  plate-block: 'LIGHT_WEIGHTED_PRESSURE_PLATE'
  plate-block-old: 'GOLD_PLATE'
  sound: 'BLOCK_PISTON_EXTEND'
  sound-old: 'PISTON_EXTEND'
  use-spawn-radius: false
  world:
  - 'lobby'
  - 'auth'
```

### Welcome Messages & Effects

Sent to the player upon joining the server:

| Section | Keys | Valid Values / Notes |
| :--- | :--- | :--- |
| `join-boss-bar` | `enable`, `message`, `color`, `style`, `seconds` | Colors: `BLUE`, `GREEN`, `PINK`, `PURPLE`, `RED`, `WHITE`, `YELLOW`. Styles: `NOTCHED_6`, `NOTCHED_10`, `NOTCHED_12`, `NOTCHED_20`, `PROGRESS`. |
| `join-tab` | `enable`, `update`, `header`, `footer` | `update` in ticks (`1000`); set `0` to disable periodic updates. |
| `join-titles` | `enable`, `fade-in`, `stay`, `fade-out`, `title`, `sub-title` | Timings in ticks (`20`, `50`, `10`). Supports `<player>`. |
| `join-motd` | `enable`, `message` | List of chat lines sent on join. Supports `<player>`. |
| `join-action-bar` | `enable`, `seconds`, `message` | Message displayed above the XP bar for `seconds` seconds. |

```yaml
join-boss-bar:
  enable: true
  message: '&3Welcome to mundopixels!'
  color: BLUE
  style: NOTCHED_20
  seconds: 10

join-tab:
  enable: true
  update: 1000
  header: |-
    &7
    &f&m--&7&m--&8&m[-&r &6&lMUNDO&f&lPIXELS &7&lNETWORK &8&m-]&7&m--&f&m--
    &7
  footer: |-
    &7
    &7Website: &7mundopixels.net
    &7Facebook: &7facebook.mundopixels.net
    &7Store: &7tienda.mundopixels.net
    &7

join-titles:
  enable: true
  fade-in: 20
  stay: 50
  fade-out: 10
  title: '&6<player> &bWelcome to'
  sub-title: '&6&lMUNDO&f&lPIXELS'

join-motd:
  enable: true
  message:
  - '&a&m---------------------------------------------------'
  - ' '
  - '&a# &6&l<player> &7Welcome to &6&lMUNDO&f&lPIXELS &fNETWORK!'
  - ' '
  - '&a# &7Buy rank on: &2tienda.mundopixels.net'
  - '&a# &7Facebook: &2facebook.mundopixels.net'
  - '&a# &7For more information type &2/info'
  - ' '
  - '&a&m---------------------------------------------------'

join-action-bar:
  enable: true
  seconds: 10
  message: '&6Welcome to mundopixels!'
```

### Security & Tab-Complete

#### `commands-blacklist`

Blocks execution of the listed commands (such as `/pl`, `/plugins`, `/ver`, `/about`, `/?`) except for `OP` or players with the `bypass` permission (`superlobby.admin`).

:::caution[YAML Quotes for `/?`]
In YAML, `?` has a special meaning (complex mapping key). Keep the command wrapped in single quotes as `/'?'` to avoid parsing errors on reload.
:::

```yaml
commands-blacklist:
  enable: true
  bypass: superlobby.admin
  list:
  - /p
  - /pl
  - /bukkit:pl
  - /'?'
  - /bukkit:?
  - /help
  - /bukkit:help
  - /plugins
  - /bukkit:plugins
  - /about
  - /bukkit:about
  - /ver
  - /bukkit:ver
  - /version
  - /bukkit:version
  - /gc
  - /tps
  - /me
  - /bukkit:me
  - /bukkit:ehelp
  - /icanhasbukkit
  - /icanhasspigot
  - /info
  - /mc:help
  - /minecraft:help
  - /essentials:help
  - /essentials:ehelp
  - /perm
  - /mv
  - /multiverse-core:mv
  - /we
  - /worldedit
```

#### `disable-tab-complete`

Works in **whitelist mode** (`whitelist`): when `enable: true`, players only receive tab-completion suggestions for the commands listed in `whitelist`. `OP`s and players with the `bypass` permission (`superlobby.staff`) see all suggestions.

:::tip[No ProtocolLib on any version]
Filtering is powered by [`CoreTabBlocker`](../../corelibbukkit/tab-complete/):
- **1.13 – 26.4:** uses native APIs (`PlayerCommandSendEvent`, `TabCompleteEvent`, and `Player#updateCommands()`).
- **1.8 – 1.12.2:** delegates to `CoreLegacyTabBlocker` (built-in Netty `ChannelDuplexHandler` interceptor), **without requiring ProtocolLib**.
:::

```yaml
disable-tab-complete:
  enable: false
  bypass: superlobby.staff
  whitelist:
  - /warp
  - /menu
  - /games
  - /info
  - /yt
  - /pay
  - /tpa
  - /tpaccept
```

## `items.yml`

Nodes: `name`, `material` / `material-old`, `slot`, `skull`, `commands`, `delay` (-1 to
disable), `lore`, `permission`, `enchant-glow`, `version-check` (requires ViaVersion),
`version-list`, and `no-version-message`.

```yaml
#List of item.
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
  material: 'PLAYER_HEAD'
  material-old: 'SKULL_ITEM:3'
  slot: 3
  skull: <player>
  commands:
  - 'player: profile'
  delay: 5
  permission: 'superlobby.items.profile'
```

## `menus.yml`

See the full reference on the [GUI Menus (menus.yml)](../menus/) page.

## `board.yml`

`settings-update-title` and `update` are measured in **ticks**. Up to 15 lines are supported.

```yaml
#To activate the Scoreboard.
settings-enable: true
#Time in tick to update the title.
settings-update-title: 3
#World where the board works.
settings-world:
- world
- lobby
- hub
#Title of the scoreboard, you can create an animation with the lists, place a single element to remove animation.
settings-title:
- '&7< &6&lSuperLobby &7>'
- '&7> &6&lSuperLobby &7<'
- '&7> &6&lperLob &7<'
- '&7> &6&lrL &7<'
- '&7> &7<'
# ... (21 frames total in default file)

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
    # ... (20-frame animation)
    update: 10
```

## `chat.yml`

Variables: `{PLAYER_NAME}`, `{DISPLAY_NAME}`, `{WORLD}`, `{PREFIX}`, `{SUFFIX}`, `{MESSAGE}`.
Format is selected based on the player's primary group in Vault.

```yaml
chat-format:
  enable: true
  format:
    default: '{PREFIX} &r{PLAYER_NAME} &e&l> &7{MESSAGE}'
    vip: '{PREFIX} &r{PLAYER_NAME} &e&l> &5{MESSAGE}'
    admin: '{PREFIX} &r{PLAYER_NAME}% &e&l> &c{MESSAGE}'
```

## `announcer.yml`

Intervals (`interval`) are measured in **ticks**.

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
    - '&e&l>&e&l> &6You can try all the features of this plugin on the mc.mundopixels.net server.'
    - '&6&l&m>-----------------------------------------<'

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

#Colors: BLUE, GREEN, PINK, PURPLE, RED, WHITE, YELLOW
#Styles: NOTCHED_10, NOTCHED_12, NOTCHED_20, NOTCHED_6, PROGRESS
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

## `firstjoin.yml`

All actions are disabled by default.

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
  title: "&d&lMUNDOPIXELS"
  name: "&aClick to open"
  pages:
  - "&5Welcome to &6MUNDOPIXELS.\n\n&3Use the command &a/help!\n\n\n\n&8&oAtt: &c&8&oMundoPixel STAFF"
potion-effects:
  enabled: false
  effects:
  - "SPEED:1:15"
commands:
  enabled: false
  commands:
  - "lp user <player> parent addtemp vip 1d"
```

## `infocommands.yml`

Nodes: `command`, `permission`, and `info` (lines displayed). Requires `info-commands: true`.

```yaml
#List of information commands.
Info:
  command: info
  permission: superlobby.info
  info:
  - '&a&m------------------&r &6&lMUNDO&f&lPIXELS &a&m-------------------'
  - '&a- &7For information with an interactive menu type &b/menu'
  - '&a- &7To play a mode typing &b/server'
  - '&a- &7To get free rewards type &b/rewards'
  - '&a- &7To see a list of basic commands type &b/help'
  - '&a- &7To get Youtubers information, type &b/youtubers'
  - '&a- &7For information on the rules, type &b/rules'
  - '&a- &7For information about our community type &b/socialpages'
  - '&a&m---------------------------------------------------'
rules:
  command: rules
  permission: superlobby.rules
  info:
  - '&a&m------------------&r &6&lMUNDO&f&lPIXELS &a&m-------------------'
  - '&a- &7your server rules'
  - '&a&m---------------------------------------------------'
# Also includes: youtubers, socialpages, rewards, and help.
```

## `customevents.yml`

Nodes: `permission`, `join-message` / `quit-message` (`none` to suppress),
`join-firework` (`random` or a type, plus count), `join-sound` / `join-sound-old`,
`join-gamemode`, `join-comands`, and `join-sound-global`.

:::caution
Order matters: **higher groups in the file take priority**. Requires `custom-events: true`.
:::

```yaml
#List of groups for events.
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
