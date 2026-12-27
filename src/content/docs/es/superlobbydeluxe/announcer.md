---
title: Anuncios automáticos (announcer.yml)
description: Referencia para configurar anuncios automáticos en chat, títulos, BossBar y ActionBar en SuperLobbyDeluxe.
---

El archivo `plugins/SuperLobby/announcer.yml` permite programar anuncios periódicos en
cuatro canales independientes: **mensajes en chat**, **títulos en pantalla**, **BossBar** y
**ActionBar**. Tras editarlo, aplica los cambios con `/superlobby reload`.

:::note[Añadir múltiples entradas]
Dentro de cada sección `list:`, las entradas se definen como un mapa YAML (por ejemplo
`message1`, `message2`, `titles1`, `bossbar1`, `actionbar1`). Puedes añadir tantas entradas
numeradas o con nombre único como necesites; se mostrarán en orden cíclico.
:::

## `message` (Anuncios en chat)

Envía anuncios de una o varias líneas directamente al chat de los jugadores.

| Clave | Tipo | Por defecto | Descripción |
| :--- | :--- | :--- | :--- |
| `enable` | `boolean` | `true` | Activa (`true`) o desactiva (`false`) los mensajes automáticos en el chat. |
| `interval` | `entero` | `400` | Tiempo en **ticks** entre cada anuncio (`20 ticks = 1 segundo`). |
| `list` | `mapa` | `message1`…`message4` | Mapa de entradas donde cada clave contiene una lista de líneas con códigos `&`. |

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

## `titles` (Títulos en pantalla)

Muestra títulos y subtítulos centrados en la pantalla de los jugadores.

| Clave | Tipo | Por defecto | Descripción |
| :--- | :--- | :--- | :--- |
| `enable` | `boolean` | `true` | Activa o desactiva los títulos automáticos. |
| `interval` | `entero` | `500` | Tiempo en **ticks** entre cada título. |
| `list` | `mapa` | `titles1`, `titles2` | Mapa de entradas de título. |

Cada entrada dentro de `list:` admite los siguientes campos:

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `fadein` | `entero` | Duración de aparición en **ticks** (`20 ticks = 1 segundo`). |
| `stay` | `entero` | Duración visible en pantalla en **ticks**. |
| `fadeout` | `entero` | Duración de desvanecimiento en **ticks**. |
| `title` | `texto` | Texto del título principal (admite códigos `&`). |
| `subtitle` | `texto` | Texto del subtítulo mostrado debajo del título (admite códigos `&`). |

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

## `bossbar` (Barra superior)

Muestra anuncios periódicos en la barra superior (*BossBar*).

| Clave | Tipo | Por defecto | Descripción |
| :--- | :--- | :--- | :--- |
| `enable` | `boolean` | `true` | Activa o desactiva los anuncios en BossBar. |
| `interval` | `entero` | `200` | Tiempo en **ticks** entre cada BossBar. |
| `list` | `mapa` | `bossbar1`, `bossbar2` | Mapa de entradas de BossBar. |

Cada entrada dentro de `list:` admite los siguientes campos:

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `color` | `texto` | Color de la barra: `RED`, `PURPLE`, `BLUE`, `GREEN`, `YELLOW`, `PINK` o `WHITE`. |
| `style` | `texto` | Estilo de división de la barra: `NOTCHED_20`, `SOLID`, `NOTCHED_6`, `NOTCHED_10` o `NOTCHED_12`. |
| `seconds` | `entero` | Duración en **segundos** (p. ej. `10`). |
| `message` | `texto` | Texto mostrado en la BossBar (admite códigos `&`). |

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

## `actionbar` (Barra de acción)

Muestra mensajes breves sobre la barra de inventario / experiencia.

| Clave | Tipo | Por defecto | Descripción |
| :--- | :--- | :--- | :--- |
| `enable` | `boolean` | `true` | Activa o desactiva los anuncios en ActionBar. |
| `interval` | `entero` | `300` | Tiempo en **ticks** entre cada ActionBar. |
| `list` | `mapa` | `actionbar1`, `actionbar2` | Mapa de entradas de ActionBar. |

Cada entrada dentro de `list:` admite los siguientes campos:

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `stay` | `entero` | Duración en **ticks** (p. ej. `50`, equivalente a `2.5` segundos). |
| `message` | `texto` | Texto mostrado en la ActionBar (admite códigos `&`). |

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

:::tip[Ticks vs. Segundos]
En `announcer.yml`, todos los valores de `interval` así como `fadein`, `stay` y `fadeout` se
expresan en **ticks** (`20 ticks = 1 segundo`), mientras que `bossbar` utiliza `seconds` para
su duración en pantalla.
:::
