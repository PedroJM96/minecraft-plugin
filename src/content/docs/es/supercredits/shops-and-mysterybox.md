---
title: Tiendas y MysteryBoxes
description: Referencia para configurar tiendas GUI (shops.yml) y MysteryBoxes interactivas (mysterybox.yml) en SuperCredits.
---

SuperCredits incluye dos sistemas para que los jugadores gasten sus créditos virtuales:
**tiendas GUI** configurables (`shops.yml`) y cofres **MysteryBoxes** interactivos
(`mysterybox.yml`). Aplica los cambios de ambos archivos con `/supercredits reload`.

## Tiendas GUI (`shops.yml`)

Cada clave principal de `plugins/SuperCredits/shops.yml` (como `shop1`) define una tienda
GUI independiente que los jugadores abren con `/credits shop <name>` o mediante su propio
comando `settings-open-commands`.

### Propiedades del menú

| Clave | Tipo | Descripción |
| :--- | :--- | :--- |
| `settings-name` | `texto` | Título del inventario (admite códigos `&`). |
| `settings-rows` | `entero` | Número de filas (`1` a `6`, es decir `9`–`54` slots). |
| `settings-world` | `texto` | Restringe la tienda a un mundo específico. Omítela para permitirla en todos los mundos. |
| `settings-open-commands` | `texto` | Comando directo para abrir la tienda (sin `/`). |
| `settings-permission` | `texto` | Permiso necesario para abrir la tienda (p. ej. `supercredits.shop.shop1`). |
| `settings-open-sound` | `texto` | Sonido al abrir la tienda (p. ej. `NOTE_PLING`, resuelto vía `CoreSoundCompat`). |
| `settings-glass-enable` | `boolean` | Activa (`true`) o desactiva (`false`) el relleno de cristal decorativo. |
| `settings-glass-color` | `entero` | Color del cristal decorativo (`0`–`15`). |

### Propiedades de cada ítem (`items:`)

| Clave | Tipo | Descripción |
| :--- | :--- | :--- |
| `name` | `texto` | Nombre del ítem (admite códigos `&` y `<price>`). |
| `lore` | `lista` | Descripción del ítem (admite códigos `&` y `<price>`). |
| `material` | `texto` | Material del ítem (p. ej. `DIAMOND`, `PLAYER_HEAD`; también soporta legacy `SKULL_ITEM:3`, `id` y `data`). |
| `slot` | `entero` | Posición en el inventario. |
| `price` | `número` | Precio en créditos (se muestra con `<price>`). |
| `permission` | `texto` | Permiso necesario para comprar/usar el ítem (p. ej. `sc.claim.diamond`). |
| `permission-to-view` | `boolean` | Si es `true`, oculta el ítem a quienes no tengan `permission`. |
| `keep-open` | `boolean` | Si es `true`, mantiene la tienda abierta tras hacer clic. |
| `enchant-glow` | `boolean` | Añade brillo de encantamiento al ítem (por defecto: `false`). |
| `skull` | `texto` | Textura de cabeza: `url:<address.png>`, `textures:<Base64>`, `web: <player>` o `<player>`. |
| `version-check` | `boolean` | Activa la comprobación de versión del cliente (requiere **ViaVersion**). |
| `version-list` | `lista` | Versiones permitidas cuando `version-check: true`. |
| `no-version-message` | `texto` | Mensaje mostrado si la versión no es compatible (admite `<version>`). |
| `no-permision-message` | `texto` | Mensaje mostrado si el jugador no tiene `permission`. |
| `commands` | `lista` | Acciones al hacer clic: `server`, `player`, `console`, `op`, `broadcast`, `give`, `money`, `points` (PlayerPoints), `tell`, `open`, `world`. |

### Ejemplo completo de `shops.yml`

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

## MysteryBoxes interactivas (`mysterybox.yml`)

Las MysteryBoxes son cofres físicos que los jugadores pueden abrir gastando créditos.

- Crear una MysteryBox: `/supercredits mysterybox create <name>` (requiere `supercredits.admin.mysterybox`).
- Eliminar una MysteryBox: `/supercredits mysterybox remove <name>`.
- Permiso de jugador para abrir: `supercredits.player.mysterybox` (por defecto: `true`).

### Claves de configuración

| Clave | Por defecto | Descripción |
| :--- | :--- | :--- |
| `mysterybox-price` | `1` | Coste en créditos para abrir una MysteryBox. |
| `mysterybox-hologram-enable` | `true` | Muestra texto holográfico sobre la MysteryBox. |
| `mysterybox-hologram` | `'&bClick to open MysteryBox'` | Holograma cuando la caja está en espera. |
| `mysterybox-hologram-open` | `'&6&l<player> &bMysteryBox'` | Holograma mostrado al abrirla (admite `<player>`). |
| `mysterybox-title` | `'&6Your reward <reward>'` | Título en pantalla al ganar (admite `<reward>`). |
| `mysterybox-subtitle` | `'&6Congratulations'` | Subtítulo en pantalla al ganar. |
| `mysterybox-animacion` | `DEFAULT` | Animación de apertura: `DEFAULT` o `LAVA`. |
| `mysterybox-skin.enable` | `false` | Activa una skin de cabeza personalizada en la MysteryBox. |
| `mysterybox-skin.skin` | `PedroJM96` | Origen de la textura: `url:<address.png>` o `<player>`. |
| `reward.<id>.name` | — | Nombre visible de la recompensa (se inserta en `<reward>`). |
| `reward.<id>.chance` | — | Peso de probabilidad (valores más altos aumentan la probabilidad). |
| `reward.<id>.commands` | — | Comandos ejecutados al ganar (`SERVER`, `PLAYER`, `CONSOLE`, `OP`, `BROADCAST`, `GIVE`, `MONEY`, `POINTS`, `TELL`, `OPEN`). |
| `locations` | `[]` | Ubicaciones guardadas gestionadas por `/supercredits mysterybox`. |

:::note[Efectos multiversión y cabezas con `PlayerProfile`]
En **Spigot / Paper `1.8.8 – 26.4`**, SuperCredits utiliza las utilidades de
**CoreLibBukkit** para ofrecer efectos visuales sin ProtocolLib:
- **Partículas:** `CoreParticleCompat` genera los anillos ambientales (como `PORTAL` y `LAVA`) y las animaciones de apertura.
- **Cabezas personalizadas:** `CoreSkullCompat` usa la API moderna **`PlayerProfile`** en `1.18.1+` con fallback automático en servidores legacy.
- **Fuegos artificiales y sonidos:** `CoreFirework` y `CoreSoundCompat` gestionan las celebraciones en todas las versiones.
:::

### Ejemplo completo de `mysterybox.yml`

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
