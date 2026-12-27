---
title: Comandos y Permisos
description: Lista completa de comandos de jugador, comandos de administrador y nodos de permiso de SuperCredits.
---

SuperCredits separa los **comandos de jugador** (por defecto `/credits`, configurable con
`command:` en `config.yml` y alias en `aliases:` como `/creditos`) de los **comandos de
administración** (`/supercredits`, alias `/sc` y `/supercreditos`).

## Comandos de jugador

| Comando | Alias | Descripción | Permiso |
| :--- | :--- | :--- | :--- |
| `/credits` | — | Muestra tu propio saldo de créditos. | `supercredits.player.balance` |
| `/credits balance` | `bal`, `me`, `value` | Muestra tu propio saldo de créditos. | `supercredits.player.balance` |
| `/credits pay <player> <amount>` | — | Transfiere créditos de forma atómica a un jugador en línea (bloquea autopagos). | `supercredits.player.pay` |
| `/credits top` | — | Muestra el top 10 de créditos (caché TTL de 45 segundos). | `supercredits.player.top` |
| `/credits shop <name>` | `tienda` | Abre una tienda GUI configurada en `shops.yml`. | `supercredits.player.shop` |
| `/credits shops` | `tiendas` | Lista las tiendas disponibles. | `supercredits.player.shops` |
| `/credits help` | `ayuda`, `?` | Muestra la ayuda de comandos de jugador. | `supercredits.player.use` |

:::note
Al abrir una tienda concreta también se comprueba su permiso propio `settings-permission`
definido en `shops.yml` (por ejemplo `supercredits.shop.shop1`).
:::

## Comandos de administrador

Todos los subcomandos administrativos se ejecutan bajo `/supercredits` (alias: `/sc`, `/supercreditos`):

| Comando | Alias | Descripción | Permiso |
| :--- | :--- | :--- | :--- |
| `/supercredits add <player> <amount>` | `give` | Añade créditos a un jugador. | `supercredits.admin.add` |
| `/supercredits remove <player> <amount>` | `delete` | Retira créditos a un jugador. | `supercredits.admin.remove` |
| `/supercredits set <player> <amount>` | — | Establece el saldo exacto de un jugador. | `supercredits.admin.set` |
| `/supercredits check <player>` | `see` | Consulta el saldo de otro jugador. | `supercredits.admin.check` |
| `/supercredits open <player> <shop>` | — | Abre una tienda GUI a un jugador en línea. | `supercredits.admin.open` |
| `/supercredits mysterybox create <name>` | — | Crea una MysteryBox en el bloque seleccionado. | `supercredits.admin.mysterybox` |
| `/supercredits mysterybox remove <name>` | — | Elimina una MysteryBox existente. | `supercredits.admin.mysterybox` |
| `/supercredits reload` | — | Recarga `config.yml`, mensajes, `shops.yml` y `mysterybox.yml`. | `supercredits.admin.reload` |
| `/supercredits help` | `ayuda`, `?` | Muestra la ayuda de comandos administrativos. | `supercredits.admin` |

## Permisos (`plugin.yml`)

### Permisos de jugador (por defecto: `true`)

| Permiso | Descripción | Por defecto |
| :--- | :--- | :--- |
| `supercredits.player.*` | Concede todos los permisos de jugador listados abajo. | `true` |
| `supercredits.player.use` | Permite usar el comando principal de créditos y la ayuda. | `true` |
| `supercredits.player.balance` | Permite consultar tu propio saldo. | `true` |
| `supercredits.player.pay` | Permite pagar créditos a otro jugador. | `true` |
| `supercredits.player.shop` | Permite abrir una tienda GUI de créditos. | `true` |
| `supercredits.player.shops` | Permite listar las tiendas disponibles. | `true` |
| `supercredits.player.top` | Permite ver el ranking top de créditos. | `true` |
| `supercredits.player.mysterybox` | Permite abrir MysteryBoxes. | `true` |

### Permisos de administrador (por defecto: `op`)

| Permiso | Descripción | Por defecto |
| :--- | :--- | :--- |
| `supercredits.admin.*` | Concede todos los permisos administrativos listados abajo. | `op` |
| `supercredits.admin` | Acceso a `/supercredits` y bypass de protección de MysteryBoxes. | `op` |
| `supercredits.admin.add` | Permite añadir créditos a un jugador. | `op` |
| `supercredits.admin.remove` | Permite retirar créditos a un jugador. | `op` |
| `supercredits.admin.set` | Permite fijar el saldo de un jugador. | `op` |
| `supercredits.admin.check` | Permite consultar el saldo de otro jugador. | `op` |
| `supercredits.admin.open` | Permite abrir una tienda GUI a otro jugador. | `op` |
| `supercredits.admin.mysterybox` | Permite crear y eliminar MysteryBoxes. | `op` |
| `supercredits.admin.reload` | Permite recargar los archivos de configuración de SuperCredits. | `op` |

:::tip[Permisos configurables por tienda e ítem]
Además de los nodos de `plugin.yml`, cada tienda en `shops.yml` define su propio
`settings-permission` (p. ej. `supercredits.shop.<name>`) y cada ítem puede requerir un
`permission` específico (p. ej. `sc.claim.diamond`).
:::
