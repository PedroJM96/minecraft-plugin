---
title: GUI Menus (menus.yml)
description: Complete reference for interactive GUI menus and their items in SuperLobbyDeluxe.
---

The `plugins/SuperLobby/menus.yml` file lets you define as many GUI menus as you need. Each
top-level key (such as `menu`, `game`, `profile`, or `shop`) represents an independent menu
that automatically registers its own open command.

:::note
For menus to be active, `menu: true` must be enabled in `config.yml`.
After editing `menus.yml`, apply changes with `/superlobby reload`.
:::

## Per-Menu Settings

Each menu at the root of `menus.yml` supports the following properties:

| Key | Type | Description |
| :--- | :--- | :--- |
| `settings-name` | `string` | Inventory title. Supports `&` color codes (e.g. `'&6&k.&r &5&lExample Menu &6&k.'`). |
| `settings-rows` | `integer` | Number of inventory rows (`1` to `6`, i.e. `9`–`54` slots). |
| `settings-open-commands` | `string` | Command to open the menu without `/` (e.g. `menu`, `game`, `profile`, `shop`). |
| `settings-permission` | `string` | Permission required to run the command and open the menu (e.g. `superlobby.menu.menu`). |
| `settings-open-sound` | `string` | Sound played when opening the menu (e.g. `NOTE_PLING`). Resolved via `CoreSoundCompat` for legacy and `Registry.SOUNDS` compatibility. |
| `settings-glass-enable` | `boolean` | Enables (`true`) or disables (`false`) decorative glass pane filler in empty slots. |
| `settings-glass-color` | `integer` | Decorative glass color (`0`–`15`, e.g. `14` red, `15` black). |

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
    # ...
```

## Item Properties (`items:`)

Inside a menu's `items:` section, each subkey defines a button or display item:

| Key | Type | Description |
| :--- | :--- | :--- |
| `name` | `string` | Item display name. Supports `&` codes and placeholders. |
| `lore` | `list` | Item description lines. Supports `&` codes and placeholders. |
| `material` | `string` | Primary material for **1.13 – 26.4** (e.g. `PLAYER_HEAD`, `REPEATER`, `WOODEN_AXE`). |
| `material-old` | `string` | Fallback material for **1.8 – 1.12.2** (e.g. `SKULL_ITEM:3`, `DIODE`, `WOOD_AXE`). |
| `slot` | `integer` | Inventory slot, from `1` to `settings-rows * 9`. |
| `keep-open` | `boolean` | If `true`, keeps the menu open on click or allows chaining into another submenu. |
| `skull` | `string` | Skull texture when using `PLAYER_HEAD` / `SKULL_ITEM:3` (see formats below). |
| `permission` | `string` | Permission required to interact with the item. |
| `permission-to-view` | `boolean` | If `true`, hides the item from players who lack `permission`. |
| `price` | `number` | Economy cost using **Vault**. Can be displayed in `name` or `lore` with `<price>`. |
| `version-check` | `boolean` | If `true`, restricts the item to versions listed in `version-list` (requires **ViaVersion**). |
| `version-list` | `list` | Allowed client versions (e.g. `1.8.8`–`1.12.2`). |
| `no-version-message` | `string` | Message shown if the client version does not match. Supports `<version>`. |
| `commands` | `list` | Actions executed when clicking the item. |

### Supported Placeholders

- **Built-in placeholders:** `<player>`, `<rank>`, `<price>`, and `<version>`.
- **PlaceholderAPI:** when installed, external plugin placeholders are resolved in `name` and `lore`, such as `%rs_referrals%`, `%rs_points%`, or `%scredits_value%`.

### Material Compatibility (`material` & `material-old`)

:::caution[Materials on Paper 26.4 (`GRASS` vs `GRASS_BLOCK` / `SHORT_GRASS`)]
Although `CoreMaterial.matchMaterial(...)` automatically applies legacy aliases when a name
does not exist in the current version, on **Paper 26.4** it is recommended to use `GRASS_BLOCK`
(for grass blocks) or `SHORT_GRASS` (for short grass) directly instead of `GRASS`.
:::

### Skull Formats (`skull`)

When an item uses `material: PLAYER_HEAD` (and `material-old: SKULL_ITEM:3`), `skull` accepts
three formats:

1. **Player name or placeholder:**
   ```yaml
   skull: <player>
   ```
2. **Mojang texture URL:**
   ```yaml
   skull: url:http://textures.minecraft.net/texture/e063a0ebb2d8010273b6c45b64e84d83b1e43e2ca5dfb2a6fd838c3f88827d
   ```
3. **Base64-encoded texture value:**
   ```yaml
   skull: textures:eyJ0ZXh0dXJlcyI6eyJTS0lOIjp7InVybCI6Imh0dHA6Ly90ZXh0dXJlcy5taW5lY3JhZnQubmV0L3RleHR1cmUvZDk0NTk5NmM4YWU5MWUzNzYxOTZkNGRjNjc2ZmVjMzFmZWFjNzkwYTJmMTk1YjI5ODFhNzAzY2ExZDE2Y2I2In19fQ==
   ```

### Version Restriction (`version-check`) & Visibility (`permission-to-view`)

```yaml
    survival:
      name: '&6&l<3> &a&lSURVIVAL &6&l<3> &7(&60/20&7)'
      lore:
      - '&b&m--------------------------'
      - '&8Version 1.12.2'
      - '&8> &aClick to connect.'
      - '&b&m--------------------------'
      material: GRASS_BLOCK
      material-old: GRASS
      version-check: true
      version-list:
      - 1.12.2
      no-version-message: '&7[&9&l>&7] Only available in the versions <version>.'
      slot: 12
      commands:
      - 'server: survival'
      keep-open: true

    permission-view:
      name: '&c&l★ &a&lExample Permission to see &c&l★'
      lore:
      - '&8> &7Great you can see it'
      - '&8> &aYou have the necessary permissions.'
      material: STONE
      slot: 32
      commands:
      - 'tell: You have the necessary permissions'
      permission: superlobby.permission-view
      permission-to-view: true
```

## Actions in `commands:`

Each entry in `commands:` follows the `'action: argument'` format:

| Action | Description | Example |
| :--- | :--- | :--- |
| `'open: <menu>'` | Opens another menu defined in `menus.yml`. | `'open: game'` |
| `'server: <server>'` | Sends the player to another network server (BungeeCord / Velocity). | `'server: survival'` |
| `'tell: <message>'` | Sends a private message to the clicking player. | `'tell: &7Your reward &610 &bdiamonds'` |
| `'broadcast: <message>'` | Broadcasts a message to the entire server. | `'broadcast: &7The player &b<player> &7 buy &610 &bdiamonds.'` |
| `'give: <material> <amount>'` | Gives an item to the player. | `'give: DIAMOND 10'` |

:::tip[Combining economy and multiple actions]
On a single item you can combine `price` (Vault) with multiple consecutive actions in
`commands:`, such as giving items, messaging the player, and broadcasting to the server:

```yaml
    diamond:
      name: '&b&LDiamonds &6(&7Price: &f<price>&6)'
      lore:
      - '&a-----------------------'
      - '&a- &7Buy 10 Diamonds'
      - '&a- &7Click to buy'
      - '&a-----------------------'
      material: DIAMOND
      slot: 12
      commands:
      - 'give: DIAMOND 10'
      - 'tell: &7Your reward &610 &bdiamonds'
      - 'broadcast: &7The player &b<player> &7 buy &610 &bdiamonds.'
      permission: superlobby.diamond
      price: 40
```
:::

## Default Included Menus

| Menu | Command | Permission | Rows | Contents |
| :--- | :--- | :--- | :--- | :--- |
| `menu` | `/menu` | `superlobby.menu.menu` | `5` | Main menu linking to `game`, `profile`, `shop`, options, referrals, credits, and a `permission-to-view` item. |
| `game` | `/game` | `superlobby.menu.game` | `6` | Game mode selector (`survival`, `skywars`, `buildbattle`, `pvp`, `eggwars`, `uhc`, `builder`, `lobby`) with `version-check` and return to `menu`. |
| `profile` | `/profile` | `superlobby.menu.profile` | `3` | Player profile with `<player>` skull, rank, external placeholders, and statistics. |
| `shop` | `/shop` | `superlobby.menu.shop` | `3` | Vault shop (`diamond` for `40`, `gold` for `10`) and return button to `menu`. |
