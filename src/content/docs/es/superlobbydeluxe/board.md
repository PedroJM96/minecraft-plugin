---
title: Scoreboard (board.yml)
description: Referencia completa para configurar el scoreboard animado en SuperLobbyDeluxe.
---

El archivo `plugins/SuperLobby/board.yml` configura el scoreboard lateral animado que se
muestra a los jugadores en los mundos seleccionados. Minecraft permite un máximo de
**15 líneas** en el panel lateral. Tras editar `board.yml`, aplica los cambios con
`/superlobby reload`.

## Configuración general (`settings-*`)

Las claves principales controlan si el scoreboard está activo, en qué mundos aparece y cómo
se anima su título:

| Clave | Tipo | Por defecto | Descripción |
| :--- | :--- | :--- | :--- |
| `settings-enable` | `boolean` | `true` | Activa (`true`) o desactiva (`false`) el scoreboard animado. |
| `settings-update-title` | `entero` | `3` | Velocidad de actualización/animación del título en **ticks** (`20 ticks = 1 segundo`). |
| `settings-world` | `lista` | `world`, `lobby`, `hub` | Lista de mundos donde se muestra el scoreboard. |
| `settings-title` | `lista` | 21 fotogramas | Lista de fotogramas (*frames*) que se alternan para animar el título (admite códigos de color `&` y texto animado). Coloca un solo elemento para quitar la animación. |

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

## Líneas del scoreboard (`board:`)

Cada entrada dentro de `board:` (`line1`, `line2`, ..., hasta un máximo de 15 elementos) se
muestra de arriba hacia abajo en el scoreboard lateral.

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `content` | `lista` | Lista de textos/fotogramas que rotan en esa línea. Admite códigos `&`, placeholders propios (como `<player>`), placeholders de **PlaceholderAPI** (como `%essentials_nickname%`), líneas en blanco (`' '`) y espaciado (`'                    '`) para controlar el ancho del panel. |
| `update` | `entero` | Intervalo de actualización en **ticks** (`20 ticks = 1 segundo`). Valores bajos (p. ej. `10`) sirven para animaciones de texto tipo *scroll/marquee*, valores medios (p. ej. `120`) alternan datos como nombre/nick y valores altos (p. ej. `1000`) se usan para líneas estáticas. |

:::tip[Velocidad de animación y rendimiento]
Usa valores bajos de `update` únicamente en las líneas con animación (como `line8`). Mantén
las líneas estáticas o vacías con un intervalo alto, por ejemplo `1000` ticks.
:::

## Notas de compatibilidad

:::note[Gestionado por `CoreBoard` y `CoreBoardLine`]
SuperLobbyDeluxe delega el renderizado del panel lateral en
[`CoreBoard`](../../corelibbukkit/scoreboard/) y `CoreBoardLine` de **CoreLibBukkit**:
- Soporte de colores **HEX** (`§x§R§R§G§G§B§B`) sin cortar códigos al dividir entre `prefix` y `suffix`.
- Uso de `Criteria.DUMMY` en servidores modernos (**1.19.2 – 26.4+**) mediante reflexión pública, con fallback automático para versiones anteriores de Spigot.
- Límite de hasta **64 caracteres** por parte (`prefix`/`suffix`) en **1.13 – 26.4+**, con fallback a **16 caracteres** en **1.8 – 1.12.2**.
:::

## Ejemplo completo de `board.yml`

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
