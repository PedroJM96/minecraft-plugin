---
title: Shops & MysteryBoxes
description: Reference for configuring GUI shops (shops.yml) and interactive MysteryBoxes (mysterybox.yml) in SuperCredits.
---

SuperCredits includes two player-facing systems for spending virtual credits:
configurable **GUI shops** (`shops.yml`) and interactive chest-based **MysteryBoxes**
(`mysterybox.yml`). Apply changes to either file with `/supercredits reload`.

## GUI Shops (`shops.yml`)

Each top-level key in `plugins/SuperCredits/shops.yml` (such as `shop1`) defines an
independent shop GUI that players can open with `/credits shop <name>` or via its own
`settings-open-commands` command.

### Menu Properties

| Key | Type | Description |
| :--- | :--- | :--- |
| `settings-name` | `string` | Inventory title (supports `&` color codes). |
| `settings-rows` | `integer` | Number of rows (`1` to `6`, i.e. `9`–`54` slots). |
| `settings-world` | `string` | Restricts the shop to a specific world. Omit to allow in all worlds. |
| `settings-open-commands` | `string` | Direct command to open this shop (without leading `/`). |
| `settings-permission` | `string` | Permission required to open the shop (e.g. `supercredits.shop.shop1`). |
| `settings-open-sound` | `string` | Sound played when opening the shop (e.g. `NOTE_PLING`, resolved via `CoreSoundCompat`). |
| `settings-glass-enable` | `boolean` | Enables (`true`) or disables (`false`) decorative glass pane filler. |
| `settings-glass-color` | `integer` | Decorative glass color (`0`–`15`). |

### Shop Item Properties (`items:`)

| Key | Type | Description |
| :--- | :--- | :--- |
| `name` | `string` | Item display name (supports `&` codes and `<price>`). |
| `lore` | `list` | Item description lines (supports `&` codes and `<price>`). |
| `material` | `string` | Material name (e.g. `DIAMOND`, `PLAYER_HEAD`; legacy `SKULL_ITEM:3`, `id`, and `data` are also supported). |
| `slot` | `integer` | Position in the inventory. |
| `price` | `number` | Price in credits (displayed with `<price>`). |
| `permission` | `string` | Permission required to purchase/use the item (e.g. `sc.claim.diamond`). |
| `permission-to-view` | `boolean` | When `true`, hides the item from players who lack `permission`. |
| `keep-open` | `boolean` | When `true`, keeps the inventory open after clicking. |
| `enchant-glow` | `boolean` | Adds an enchantment glint to the item (default: `false`). |
| `skull` | `string` | Custom head texture: `url:<address.png>`, `textures:<Base64>`, `web: <player>`, or `<player>`. |
| `version-check` | `boolean` | Enables client version checking (requires **ViaVersion**). |
| `version-list` | `list` | Allowed client versions when `version-check: true`. |
| `no-version-message` | `string` | Message shown for incompatible client versions (supports `<version>`). |
| `no-permision-message` | `string` | Message shown when the player lacks `permission`. |
| `commands` | `list` | Click actions: `server`, `player`, `console`, `op`, `broadcast`, `give`, `money`, `points` (PlayerPoints), `tell`, `open`, `world`. |

### Complete `shops.yml` Example

```yaml
shop1:
  settings-name: '&6&k.&r &5&lExample Shop &6&k.'
  settings-rows: 5
  settings-world: lobby
  settings-open-commands: shop
  settings-permission: supercredits.shop.shop1
  settings-open-sound: NOTE_PLING
  settings-glass-enable: true
  settings-glass-color: 14
  items:
    diamond:
      name: '&b&LDiamonds &6(&7Price: &f<price>&6)'
      lore:
      - '&a-----------------------'
      - '&a- &7Buy 10 Diamonds'
      - '&a- &7Click to claim the reward'
      - '&a-----------------------'
      material: 'DIAMOND'
      slot: 12
      commands:
      - 'give: DIAMOND 10'
      - 'tell: &9[&f&lCredits&9] &7Your reward &610 &bdiamonds'
      - 'broadcast: &9[&f&lCredits&9] &7The player &b<player> &7a claimed &610 &bdiamonds.'
      permission: sc.claim.diamond
      price: 20
    money:
      name: '&b&lMoney &6(&7Price: &f<price>&6)'
      lore:
      - '&a-----------------------'
      - '&a- &7Buy $1000'
      - '&a- &7Click to claim the reward'
      - '&a-----------------------'
      material: 'EMERALD'
      slot: 14
      commands:
      - 'money: 10000'
      - 'tell: &9[&f&lCredits&9]&7Your reward &61000 &bDollars.'
      - 'broadcast: &9[&f&lCredits&9] &7The player &b<player> &7a claimed &61000 &bDollars.'
      permission: sc.claim.money
      price: 40
    rank:
      name: '&b&lFree Rank &6(&7Price: &f<price>&6)'
      lore:
      - '&a-----------------------'
      - '&a- &7Buy vip rank'
      - '&a- &7Click to claim the reward'
      - '&a-----------------------'
      material: 'GOLD_INGOT'
      slot: 16
      commands:
      - 'console: lp user <player> parent addtemp vip 80d'
      - 'tell: &9[&f&lCredits&9] &7Your reward &6Vip &bRank.'
      - 'broadcast: &9[&f&lCredits&9] &7The player &b<player> &7a claimed &6Vip &brank.'
      permission: sc.claim.rank
      price: 400
```

## Interactive MysteryBoxes (`mysterybox.yml`)

MysteryBoxes are physical chest-based crates players can open using credits.

- Create a MysteryBox: `/supercredits mysterybox create <name>` (requires `supercredits.admin.mysterybox`).
- Remove a MysteryBox: `/supercredits mysterybox remove <name>`.
- Player permission to open: `supercredits.player.mysterybox` (default: `true`).

### Configuration Keys

| Key | Default | Description |
| :--- | :--- | :--- |
| `mysterybox-price` | `1` | Cost in credits to open a MysteryBox. |
| `mysterybox-hologram-enable` | `true` | Shows floating hologram text above the MysteryBox. |
| `mysterybox-hologram` | `'&bClick to open MysteryBox'` | Idle hologram text. |
| `mysterybox-hologram-open` | `'&6&l<player> &bMysteryBox'` | Hologram text shown while opening (supports `<player>`). |
| `mysterybox-title` | `'&6Your reward <reward>'` | Screen title shown when winning (supports `<reward>`). |
| `mysterybox-subtitle` | `'&6Congratulations'` | Screen subtitle shown when winning. |
| `mysterybox-animacion` | `DEFAULT` | Opening animation: `DEFAULT` or `LAVA`. |
| `mysterybox-skin.enable` | `false` | Enables custom skull skin rendering for the MysteryBox. |
| `mysterybox-skin.skin` | `PedroJM96` | Skin source: `url:<address.png>` or `<player>`. |
| `reward.<id>.name` | — | Display name of the reward (inserted into `<reward>`). |
| `reward.<id>.chance` | — | Reward weight (higher values increase the chance to win). |
| `reward.<id>.commands` | — | Actions executed on win (`SERVER`, `PLAYER`, `CONSOLE`, `OP`, `BROADCAST`, `GIVE`, `MONEY`, `POINTS`, `TELL`, `OPEN`). |
| `locations` | `[]` | Saved MysteryBox block locations managed by `/supercredits mysterybox`. |

:::note[Cross-Version Effects & `PlayerProfile` Skulls]
Across **Spigot / Paper `1.8.8 – 26.4`**, SuperCredits uses **CoreLibBukkit** helpers so
visuals work cleanly without ProtocolLib:
- **Particles:** `CoreParticleCompat` powers ambient rings (e.g. `PORTAL` and `LAVA`) and opening effects.
- **Custom Heads:** `CoreSkullCompat` uses the modern **`PlayerProfile`** API on `1.18.1+` with automatic fallback on legacy servers.
- **Fireworks & Sounds:** `CoreFirework` and `CoreSoundCompat` handle celebration effects safely across versions.
:::

### Complete `mysterybox.yml` Example

```yaml
mysterybox-price: 1
mysterybox-hologram-enable: true
mysterybox-hologram: '&bClick to open MysteryBox'
mysterybox-hologram-open: '&6&l<player> &bMysteryBox'
mysterybox-title: '&6Your reward <reward>'
mysterybox-subtitle: '&6Congratulations'
mysterybox-animacion: DEFAULT

mysterybox-skin:
  enable: false
  skin: PedroJM96

reward:
  sword:
    name: '&6Mystery Sword.'
    chance: 10
    commands:
    - 'console: give <player> diamond_sword 1 name:Mystery_Sword 16:5 17:5 18:5 19:2
      20:2 21:3'
    - 'broadcast: &9[&7&l&oCredits&9] &7The player &b<player> &7Opened the mystery
      box and claimed &6Mystery Sword.'
  diamond:
    name: Diamantes!!
    chance: 30
    commands:
    - 'give: DIAMOND 20'
    - 'broadcast: &9[&7&l&oCredits&9] &7The player &b<player> &7Opened the mystery
      box and claimed &620 &bdiamonds.'
  money:
    name: Money
    chance: 50
    commands:
    - 'money: 100'
    - 'broadcast: &9[&7&l&oCredits&9] &7The player &b<player> &7Opened the mystery
      box and claimed &6100$.'
locations: []
```
