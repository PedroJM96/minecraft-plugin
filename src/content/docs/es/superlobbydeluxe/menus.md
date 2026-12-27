---
title: Menús GUI (menus.yml)
description: Referencia completa de configuración de menús interactivos y sus ítems en SuperLobbyDeluxe.
---

El archivo `plugins/SuperLobby/menus.yml` permite definir tantos menús GUI como necesites. Cada
clave de primer nivel (por ejemplo `menu`, `game`, `profile` o `shop`) representa un menú
independiente que se registra automáticamente con su propio comando de apertura.

:::note
Para que los menús estén activos, `menu: true` debe estar habilitado en `config.yml`.
Tras editar `menus.yml`, aplica los cambios con `/superlobby reload`.
:::

## Configuración de cada menú

Cada menú en la raíz de `menus.yml` admite las siguientes propiedades:

| Clave | Tipo | Descripción |
| :--- | :--- | :--- |
| `settings-name` | `texto` | Título del inventario. Admite códigos de color `&` (p. ej. `'&6&k.&r &5&lExample Menu &6&k.'`). |
| `settings-rows` | `entero` | Número de filas del inventario (`1` a `6`, equivalente a `9`–`54` slots). |
| `settings-open-commands` | `texto` | Comando para abrir el menú sin `/` (p. ej. `menu`, `game`, `profile`, `shop`). |
| `settings-permission` | `texto` | Permiso requerido para ejecutar el comando y abrir el menú (p. ej. `superlobby.menu.menu`). |
| `settings-open-sound` | `texto` | Sonido reproducido al abrir el menú (p. ej. `NOTE_PLING`). Resuelto con `CoreSoundCompat` para compatibilidad legacy y `Registry.SOUNDS`. |
| `settings-glass-enable` | `boolean` | Activa (`true`) o desactiva (`false`) el relleno de paneles de cristal decorativos en los huecos libres. |
| `settings-glass-color` | `entero` | Color del cristal decorativo (`0`–`15`, p. ej. `14` rojo, `15` negro). |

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

## Propiedades de cada ítem (`items:`)

Dentro de la sección `items:` de un menú, cada subclave define un botón o elemento visual:

| Clave | Tipo | Descripción |
| :--- | :--- | :--- |
| `name` | `texto` | Nombre visible del ítem. Admite códigos `&` y placeholders. |
| `lore` | `lista` | Líneas de descripción del ítem. Admite códigos `&` y placeholders. |
| `material` | `texto` | Material principal para **1.13 – 26.4** (p. ej. `PLAYER_HEAD`, `REPEATER`, `WOODEN_AXE`). |
| `material-old` | `texto` | Material de respaldo para **1.8 – 1.12.2** (p. ej. `SKULL_ITEM:3`, `DIODE`, `WOOD_AXE`). |
| `slot` | `entero` | Posición en el inventario, de `1` a `settings-rows * 9`. |
| `keep-open` | `boolean` | Si es `true`, mantiene el menú abierto al hacer clic o permite encadenar la apertura de otro submenú. |
| `skull` | `texto` | Textura de cabeza cuando el material es `PLAYER_HEAD` / `SKULL_ITEM:3` (ver formatos abajo). |
| `permission` | `texto` | Permiso necesario para interactuar con el ítem. |
| `permission-to-view` | `boolean` | Si es `true`, el ítem queda oculto para los jugadores que no tengan `permission`. |
| `price` | `número` | Costo económico del ítem usando **Vault**. Se puede mostrar en `name` o `lore` con `<price>`. |
| `version-check` | `boolean` | Si es `true`, restringe el uso del ítem a las versiones indicadas en `version-list` (requiere **ViaVersion**). |
| `version-list` | `lista` | Versiones de cliente permitidas (p. ej. `1.8.8`–`1.12.2`). |
| `no-version-message` | `texto` | Mensaje mostrado si la versión del cliente no coincide. Admite `<version>`. |
| `commands` | `lista` | Acciones ejecutadas al hacer clic en el ítem. |

### Placeholders soportados

- **Placeholders internos:** `<player>`, `<rank>`, `<price>` y `<version>`.
- **PlaceholderAPI:** si está instalado, se resuelven variables de otros plugins en `name` y `lore`, como `%rs_referrals%`, `%rs_points%` o `%scredits_value%`.

### Compatibilidad de materiales (`material` y `material-old`)

:::caution[Materiales en Paper 26.4 (`GRASS` vs `GRASS_BLOCK` / `SHORT_GRASS`)]
Aunque `CoreMaterial.matchMaterial(...)` aplica alias legacy automáticamente cuando el nombre
no existe en la versión actual, en **Paper 26.4** se recomienda usar directamente `GRASS_BLOCK`
(para bloque de césped) o `SHORT_GRASS` (para hierba corta) en lugar de `GRASS`.
:::

### Formatos de cabeza (`skull`)

Cuando el ítem usa `material: PLAYER_HEAD` (y `material-old: SKULL_ITEM:3`), `skull` acepta
tres formatos:

1. **Nombre de jugador o placeholder:**
   ```yaml
   skull: <player>
   ```
2. **URL de textura de Mojang:**
   ```yaml
   skull: url:http://textures.minecraft.net/texture/e063a0ebb2d8010273b6c45b64e84d83b1e43e2ca5dfb2a6fd838c3f88827d
   ```
3. **Valor codificado en Base64:**
   ```yaml
   skull: textures:eyJ0ZXh0dXJlcyI6eyJTS0lOIjp7InVybCI6Imh0dHA6Ly90ZXh0dXJlcy5taW5lY3JhZnQubmV0L3RleHR1cmUvZDk0NTk5NmM4YWU5MWUzNzYxOTZkNGRjNjc2ZmVjMzFmZWFjNzkwYTJmMTk1YjI5ODFhNzAzY2ExZDE2Y2I2In19fQ==
   ```

### Restricción por versión (`version-check`) y visibilidad (`permission-to-view`)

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

## Acciones en `commands:`

Cada entrada en `commands:` sigue el formato `'acción: argumento'`:

| Acción | Descripción | Ejemplo |
| :--- | :--- | :--- |
| `'open: <menu>'` | Abre otro menú definido en `menus.yml`. | `'open: game'` |
| `'server: <servidor>'` | Envía al jugador a otro servidor de la red (BungeeCord / Velocity). | `'server: survival'` |
| `'tell: <mensaje>'` | Envía un mensaje privado al jugador que hizo clic. | `'tell: &7Your reward &610 &bdiamonds'` |
| `'broadcast: <mensaje>'` | Envía un mensaje global a todo el servidor. | `'broadcast: &7The player &b<player> &7 buy &610 &bdiamonds.'` |
| `'give: <material> <cantidad>'` | Entrega un ítem al jugador. | `'give: DIAMOND 10'` |

:::tip[Combinar economía y múltiples acciones]
En un mismo ítem puedes combinar `price` (Vault) con varias acciones consecutivas en
`commands:`, por ejemplo entregar ítems, avisar al jugador y anunciarlo al servidor:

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

## Menús incluidos por defecto

| Menú | Comando | Permiso | Filas | Contenido |
| :--- | :--- | :--- | :--- | :--- |
| `menu` | `/menu` | `superlobby.menu.menu` | `5` | Menú principal con enlaces a `game`, `profile`, `shop`, opciones, referidos, créditos y un ítem con `permission-to-view`. |
| `game` | `/game` | `superlobby.menu.game` | `6` | Selector de modalidades (`survival`, `skywars`, `buildbattle`, `pvp`, `eggwars`, `uhc`, `builder`, `lobby`) con `version-check` y retorno a `menu`. |
| `profile` | `/profile` | `superlobby.menu.profile` | `3` | Perfil del jugador con cabeza `<player>`, rango, placeholders externos y estadísticas. |
| `shop` | `/shop` | `superlobby.menu.shop` | `3` | Tienda con Vault (`diamond` por `40`, `gold` por `10`) y botón de regreso a `menu`. |
