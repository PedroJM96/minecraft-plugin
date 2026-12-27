---
title: Comandos y Permisos
description: Comandos y nodos de permiso de SuperLobbyDeluxe.
---

## Comandos

El comando principal es `/superlobby` (alias `/sl`) y requiere `superlobby.use`.

| Comando | Descripción | Permiso |
| :--- | :--- | :--- |
| `/spawn` | Teletransporta al spawn del lobby. | `superlobby.use` |
| `/spawn <nombre>` | Teletransporta a un spawn concreto. | `superlobby.use` |
| `/spawn <nombre> <jugador>` | Teletransporta a otro jugador en línea a un spawn. | `superlobby.admin` |
| `/superlobby help` · `/sl ?` | Muestra la ayuda de comandos. | `superlobby.use` |
| `/superlobby reload` | Recarga la configuración, los mensajes, ítems, menús, anuncios, scoreboard y tab-complete. | `superlobby.admin` |
| `/superlobby setspawn <nombre>` | Crea o actualiza un spawn en tu ubicación actual. | `superlobby.admin` |
| `/superlobby remspawn <nombre\|all>` | Elimina un spawn o todos. | `superlobby.admin` |
| `/superlobby setspawnpermission <nombre> <permiso>` | Asigna un permiso requerido a un spawn. | `superlobby.admin` |
| `/superlobby setspawnradius <nombre> <radio>` | Define el radio de protección (numérico) de un spawn. | `superlobby.admin` |
| `/superlobby openmenu <jugador> <menú>` | Abre un menú GUI a un jugador en línea. | `superlobby.admin` |

:::note
`/spawn` solo se registra si `command-spawn: true` en `config.yml`. Los subcomandos
`setspawn`, `remspawn`, `setspawnpermission` y `setspawnradius` no se pueden usar desde la consola.
:::

### Comandos dinámicos

Además se registran comandos definidos en la configuración:

- **Menús** (`menus.yml`): cada menú registra su `settings-open-commands` (por defecto `/menu`, `/game`, `/profile`, `/shop`) protegido por `settings-permission`.
- **Comandos informativos** (`infocommands.yml`, si `info-commands: true`): cada entrada registra su `command` (por defecto `/info`, `/youtubers`, `/socialpages`, `/rewards`, `/rules`, `/help`) protegido por su `permission`.

## Permisos declarados en `plugin.yml`

| Permiso | Descripción | Por defecto |
| :--- | :--- | :--- |
| `superlobby.admin` | Acceso a todos los comandos administrativos. | `op` |
| `superlobby.staff` | Bypass de las protecciones del lobby (en modo creativo) y de las restricciones de tab-complete. | `op` |
| `superlobby.use` | Acceso a los comandos básicos, como `/spawn`. | `true` |

## Permisos usados en el código

Estos nodos los comprueba el plugin pero no se declaran en `plugin.yml` (por defecto solo los tienen los OP):

| Permiso | Efecto |
| :--- | :--- |
| `join.bypass.clearinventory` | No se vacía el inventario al entrar (requiere `join-clear-inventory-bypass: true`). |
| `join.bypass.clearchat` | No se limpia el chat al entrar (requiere `join-clear-chat-bypass: true`). |
| `superLobby.chat.color` | Permite usar códigos de color `&` en el chat (si `chat-format.enable: true`). |
| `superLobby.chat.magic` | Permite usar el formato mágico `&k` en el chat. |

## Permisos configurables (valores por defecto)

| Archivo / clave | Permiso por defecto |
| :--- | :--- |
| `config.yml` → `commands-blacklist.bypass` | `superlobby.admin` |
| `config.yml` → `disable-tab-complete.bypass` | `superlobby.staff` |
| `items.yml` → `permission` | `superlobby.items.menu`, `superlobby.items.game`, `superlobby.items.profile` |
| `menus.yml` → `settings-permission` | `superlobby.menu.menu`, `superlobby.menu.game`, `superlobby.menu.profile`, `superlobby.menu.shop` |
| `menus.yml` → `permission` (ítems) | `superlobby.permission-view`, `superlobby.server.builder`, `superlobby.diamond`, `superlobby.gold` |
| `infocommands.yml` → `permission` | `superlobby.info`, `superlobby.youtubers`, `superlobby.socialpages`, `superlobby.rewards`, `superlobby.rules`, `superlobby.help` |
| `customevents.yml` → `permission` | `superlobby.owner`, `superlobby.staff`, `superlobby.god`, `superlobby.vip++`, `superlobby.vip`, `superlobby.default` |
