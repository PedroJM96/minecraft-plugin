---
title: Configuración
description: Referencia de los archivos YAML de SuperLobbyDeluxe con sus valores por defecto.
---

Todos los archivos se generan en `plugins/SuperLobby/` en el primer arranque. Tras editarlos,
aplica los cambios con `/superlobby reload`. Los bloques siguientes son **extractos de los
archivos por defecto** (sin la cabecera ASCII).

| Archivo | Propósito |
| :--- | :--- |
| `config.yml` | Ajustes generales, idioma, protecciones, `void-tp`, `jump-pads`, tab, títulos, BossBar, ActionBar, MOTD, blacklist de comandos y tab-complete. |
| `spawn.yml` | Spawns, permisos asignados y radios de protección (se gestiona con los comandos `/sl setspawn…`). |
| `items.yml` | Ítems del lobby. |
| `menus.yml` | Menús GUI. |
| `board.yml` | Scoreboard animado. |
| `chat.yml` | Formato de chat por grupo (Vault). |
| `announcer.yml` | Anuncios automáticos. |
| `firstjoin.yml` | Acciones en el primer ingreso. |
| `infocommands.yml` | Comandos informativos. |
| `customevents.yml` | Eventos de entrada/salida por permiso. |
| `messages_*.yml` | Traducciones (`EN`, `ES`, `NL`, `RU`, `ZH`). |

## `config.yml`

Archivo principal de configuración en `plugins/SuperLobby/config.yml`.

### Opciones generales y al entrar

| Clave | Valor por defecto | Descripción |
| :--- | :--- | :--- |
| `debug` | `false` | Activa mensajes de depuración para desarrolladores. |
| `newconfig` | `true` | Marca interna del formato de configuración actual. |
| `update-check` | `true` | Comprueba si hay nuevas versiones disponibles al iniciar o entrar. |
| `prefix` | `'&6SuperLobby &e>> &7'` | Prefijo usado en los mensajes del plugin. |
| `messages` | `EN` | Idioma de los mensajes (`EN`, `ES`, `NL`, `RU`, `ZH`). |
| `join-clear-inventory` | `true` | Limpia el inventario del jugador al entrar al servidor. |
| `join-clear-inventory-bypass` | `false` | Si es `true`, los jugadores con `join.bypass.clearinventory` conservan su inventario. |
| `join-clear-chat` | `true` | Limpia el chat del jugador al entrar al servidor. |
| `join-clear-chat-bypass` | `false` | Si es `true`, los jugadores con `join.bypass.clearchat` no ven el chat limpio. |
| `join-spawn` | `true` | Teletransporta al jugador al spawn al conectarse. |
| `command-spawn` | `true` | Habilita y registra el comando `/spawn`. |
| `info-commands` | `true` | Activa los comandos informativos definidos en `infocommands.yml`. |
| `custom-events` | `true` | Activa los eventos personalizados de entrada/salida definidos en `customevents.yml`. |
| `disable-achievements` | `true` | Oculta los logros/avances en el servidor (compatible con **Paper 26.4** mediante reflexión en `GameRule` vía `CoreUtils.setGameRule`). |
| `menu` | `true` | Activa los menús GUI definidos en `menus.yml`. |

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

### Protecciones por mundo

Todas las protecciones comparten exactamente la misma estructura de tres claves:

| Subclave | Tipo | Descripción |
| :--- | :--- | :--- |
| `enable` | `boolean` | Activa o desactiva la protección. |
| `use-spawn-radius` | `boolean` | Si es `true`, la protección solo aplica dentro del radio configurado en `spawn.yml`; si es `false`, aplica en todo el mundo. |
| `world` | `lista` | Lista de mundos donde está activa la protección (por defecto `lobby` y `auth`). |

```yaml
disable-block-break:
  enable: true
  use-spawn-radius: false
  world:
  - 'lobby'
  - 'auth'
```

:::note[Bypass de protecciones]
Los jugadores con `OP` o con el permiso `superlobby.staff` (en modo creativo) pueden omitir las protecciones del lobby.
:::

#### Interacciones

| Clave | Por defecto (`enable`) | Qué bloquea o protege |
| :--- | :--- | :--- |
| `disable-daylight-sensor-interaction` | `true` | Interacción con sensores de luz solar. |
| `disable-dropper-interaction` | `true` | Interacción con soltadores (*droppers*). |
| `disable-hopper-interaction` | `true` | Interacción con tolvas (*hoppers*). |
| `disable-fence-gate-interaction` | `true` | Apertura/cierre de puertas de valla. |
| `disable-trapdoor-interaction` | `true` | Apertura/cierre de trampillas. |
| `disable-button-interaction` | `true` | Pulsación de botones. |
| `disable-dispenser-interaction` | `true` | Interacción con dispensadores. |
| `disable-noteblock-interaction` | `true` | Interacción con bloques musicales. |
| `disable-armorstands-interaction` | `true` | Interacción con soportes de armadura (*Armor Stands*). |
| `disable-door-interaction` | `true` | Apertura/cierre de puertas. |
| `frame-protect` | `true` | Protección de marcos de ítems (*Item Frames*). |
| `farm-protect` | `true` | Protección de cultivos frente a pisoteo. |

#### Mundo, bloques e inventario

| Clave | Por defecto (`enable`) | Qué bloquea o protege |
| :--- | :--- | :--- |
| `disable-rain` | `true` | Evita la lluvia en los mundos listados. |
| `disable-block-break` | `true` | Impide romper bloques. |
| `disable-block-place` | `true` | Impide colocar bloques. |
| `disable-block-burn` | `true` | Impide que los bloques se quemen por fuego. |
| `disable-drop-item` | `true` | Impide soltar ítems del inventario. |
| `disable-item-move` | `true` | Impide mover ítems dentro del inventario. |
| `disable-item-damage` | `true` | Evita el desgaste de durabilidad de los ítems. |
| `disable-pick-up-items` | `true` | Impide recoger ítems del suelo. |
| `disable-entity-explode` | `true` | Desactiva explosiones de entidades (TNT, creepers, etc.). |
| `disable-damage` | `true` | Desactiva todo tipo de daño a jugadores. |
| `disable-hunger` | `true` | Evita que baje la barra de hambre. |
| `disable-death-message` | `true` | Oculta los mensajes de muerte en el chat. |
| `disable-creature-spawn` | `true` | Impide la aparición natural de monstruos y animales. |
| `clear-drops-on-death` | `true` | Limpia los ítems soltados al morir un jugador. |

### Lobby Items, Void TP y Ciclo de Día/Noche

| Sección | Claves principales | Descripción |
| :--- | :--- | :--- |
| `lobby-items` | `enable`, `join-server`, `respawn`, `join-world`, `use-spawn-radius`, `world` | Entrega los ítems de `items.yml` al entrar, reaparecer o cambiar de mundo (`world: [lobby]`). |
| `void-tp` | `enable`, `level`, `world` | Teletransporta al jugador al spawn cuando su coordenada `Y` cae por debajo de `level` (`0`). |
| `always-day` | `enable`, `world` | Mantiene el mundo siempre de día (`enable: true`). |
| `always-night` | `enable`, `world` | Mantiene el mundo siempre de noche (`enable: false`). |

:::caution[Ciclo de día y noche]
No actives `always-day` y `always-night` a la vez en el mismo mundo (`world`), ya que ambos ajustan la hora del mundo en conflicto.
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

Impulsa a los jugadores al pisar una placa de presión configurada.

| Clave | Valor por defecto | Descripción |
| :--- | :--- | :--- |
| `enable` | `true` | Activa los trampolines. |
| `plate-block` | `'LIGHT_WEIGHTED_PRESSURE_PLATE'` | Material de la placa en **1.13 – 26.4**. |
| `plate-block-old` | `'GOLD_PLATE'` | Material de la placa en **1.8 – 1.12.2**. |
| `sound` | `'BLOCK_PISTON_EXTEND'` | Sonido al activarse en **1.9 – 26.4**. |
| `sound-old` | `'PISTON_EXTEND'` | Sonido al activarse en **1.8**. |
| `use-spawn-radius` | `false` | Limita el efecto al radio del spawn si es `true`. |
| `world` | `['lobby', 'auth']` | Mundos donde funcionan los *jump-pads*. |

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

### Mensajes y efectos de bienvenida

Se envían al jugador cuando entra al servidor:

| Sección | Claves | Valores válidos / notas |
| :--- | :--- | :--- |
| `join-boss-bar` | `enable`, `message`, `color`, `style`, `seconds` | Colores: `BLUE`, `GREEN`, `PINK`, `PURPLE`, `RED`, `WHITE`, `YELLOW`. Estilos: `NOTCHED_6`, `NOTCHED_10`, `NOTCHED_12`, `NOTCHED_20`, `PROGRESS`. |
| `join-tab` | `enable`, `update`, `header`, `footer` | `update` en ticks (`1000`); usa `0` para desactivar la actualización periódica. |
| `join-titles` | `enable`, `fade-in`, `stay`, `fade-out`, `title`, `sub-title` | Tiempos en ticks (`20`, `50`, `10`). Soporta `<player>`. |
| `join-motd` | `enable`, `message` | Lista de líneas enviadas al chat al entrar. Soporta `<player>`. |
| `join-action-bar` | `enable`, `seconds`, `message` | Mensaje sobre la barra de experiencia durante `seconds` segundos. |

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

### Seguridad y Tab-Complete

#### `commands-blacklist`

Bloquea la ejecución de los comandos listados (como `/pl`, `/plugins`, `/ver`, `/about`, `/?`) salvo para `OP` o jugadores con el permiso `bypass` (`superlobby.admin`).

:::caution[Comillas en YAML para `/?`]
En YAML, el signo `?` tiene significado especial (clave compleja). Mantén el comando entre comillas simples como `/'?'` para evitar errores de parseo al recargar.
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

Funciona en **modo lista blanca** (`whitelist`): cuando `enable: true`, los jugadores solo reciben sugerencias de autocompletado para los comandos incluidos en `whitelist`. Los `OP` y quienes posean el permiso `bypass` (`superlobby.staff`) ven todas las sugerencias.

:::tip[Sin ProtocolLib en ninguna versión]
El filtrado está implementado mediante [`CoreTabBlocker`](../../corelibbukkit/tab-complete/):
- **1.13 – 26.4:** usa la API nativa (`PlayerCommandSendEvent`, `TabCompleteEvent` y `Player#updateCommands()`).
- **1.8 – 1.12.2:** delega en `CoreLegacyTabBlocker` (interceptor Netty integrado en `ChannelDuplexHandler`), **sin requerir ProtocolLib**.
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

Nodos: `name`, `material` / `material-old`, `slot`, `skull`, `commands`, `delay` (-1 para
desactivar), `lore`, `permission`, `enchant-glow`, `version-check` (requiere ViaVersion),
`version-list` y `no-version-message`.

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

Nodos del menú: `settings-name`, `settings-rows` (1–6), `settings-world` / `settings-worlds`,
`settings-open-commands`, `settings-permission`, `settings-open-sound`, `settings-glass-enable`,
`settings-glass-color` (0–15) e `items`.

Nodos de cada ítem: `name`, `lore`, `material` / `material-old`, `slot`, `commands`,
`permission`, `price` (requiere Vault), `keep-open`, `permission-to-view`, `skull`,
`enchant-glow`, `version-check`, `version-list`, `no-version-message` y `no-permision-message`.

```yaml
menu:
  settings-name: '&6&k.&r &5&lExample Menu &6&k.'
  settings-rows: 5
  settings-open-commands: menu
  settings-permission: superlobby.menu.menu
  settings-open-sound: NOTE_PLING
  settings-glass-enable: true
  settings-glass-color: 14
  items:
    gamemode:
      name: '&6&l<3> &b&lGame modes &6&l<3>'
      lore:
      - '&b&m--------------------'
      - '&7Modalities of game'
      - '&7that we have available.'
      - '&b&m--------------------'
      - '&6Skull skin example with url'
      material: 'PLAYER_HEAD'
      material-old: 'SKULL_ITEM:3'
      slot: 12
      keep-open: true
      skull: url:http://textures.minecraft.net/texture/e063a0ebb2d8010273b6c45b64e84d83b1e43e2ca5dfb2a6fd838c3f88827d
      commands:
      - 'open: game'
    permission-view:
      name: "&c&l\u2605 &a&lExample Permission to see &c&l\u2605"
      lore:
      - '&8> &7Great you can see it'
      - '&8> &aYou have the necessary permissions.'
      material: 'STONE'
      slot: 32
      commands:
      - 'tell: You have the necessary permissions'
      permission: superlobby.permission-view
      permission-to-view: true
game:
  settings-name: '&6&k.&r &8&lGame modes &6&k.'
  settings-rows: 6
  settings-open-commands: game
  settings-permission: superlobby.menu.game
  settings-open-sound: NOTE_PLING
  settings-glass-enable: true
  settings-glass-color: 15
  items:
    survival:
      name: '&6&l<3> &a&lSURVIVAL &6&l<3> &7(&60/20&7)'
      lore:
      - '&b&m--------------------------'
      - '&8Version 1.12.2'
      - '&8> &aClick to connect.'
      - '&b&m--------------------------'
      - '&6Example with version check'
      material: 'GRASS'
      version-check: true
      version-list:
      - 1.12.2
      no-version-message: '&7[&9&l>&7] Only available in the versions <version>.'
      slot: 12
      commands:
      - 'server: survival'
      keep-open: true
shop:
  settings-name: '&6&k.&r &5&lShop &6&k.'
  settings-rows: 3
  settings-open-commands: shop
  settings-permission: superlobby.menu.shop
  settings-open-sound: NOTE_PLING
  settings-glass-enable: true
  settings-glass-color: 15
  items:
    diamond:
      name: '&b&LDiamonds &6(&7Price: &f<price>&6)'
      lore:
      - '&a-----------------------'
      - '&a- &7Buy 10 Diamonds'
      - '&a- &7Click to buy'
      - '&a-----------------------'
      material: 'DIAMOND'
      slot: 12
      commands:
      - 'give: DIAMOND 10'
      - 'tell: &7Your reward &610 &bdiamonds'
      - 'broadcast: &7The player &b<player> &7 buy &610 &bdiamonds.'
      permission: superlobby.diamond
      price: 40
```

## `board.yml`

`settings-update-title` y `update` se expresan en **ticks**. Se admiten como máximo 15 líneas.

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
# ... (21 frames en total en el archivo por defecto)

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
    # ... (animación de 20 frames)
    update: 10
```

## `chat.yml`

Variables: `{PLAYER_NAME}`, `{DISPLAY_NAME}`, `{WORLD}`, `{PREFIX}`, `{SUFFIX}`, `{MESSAGE}`.
El formato se elige según el grupo principal del jugador en Vault.

```yaml
chat-format:
  enable: true
  format:
    default: '{PREFIX} &r{PLAYER_NAME} &e&l> &7{MESSAGE}'
    vip: '{PREFIX} &r{PLAYER_NAME} &e&l> &5{MESSAGE}'
    admin: '{PREFIX} &r{PLAYER_NAME}% &e&l> &c{MESSAGE}'
```

## `announcer.yml`

Los intervalos (`interval`) se expresan en **ticks**.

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

Todas las acciones están desactivadas por defecto.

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

Nodos: `command`, `permission` e `info` (líneas que se muestran). Requiere `info-commands: true`.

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
# También incluye: youtubers, socialpages, rewards y help.
```

## `customevents.yml`

Nodos: `permission`, `join-message` / `quit-message` (`none` para no enviar nada),
`join-firework` (`random` o un tipo, más la cantidad), `join-sound` / `join-sound-old`,
`join-gamemode`, `join-comands` y `join-sound-global`.

:::caution
El orden importa: **el grupo más arriba tiene mayor prioridad**. Requiere `custom-events: true`.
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
