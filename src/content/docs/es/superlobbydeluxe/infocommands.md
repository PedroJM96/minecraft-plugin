---
title: Comandos informativos (infocommands.yml)
description: Referencia para crear comandos informativos personalizados en SuperLobbyDeluxe.
---

El archivo `plugins/SuperLobby/infocommands.yml` permite crear comandos informativos
personalizados—como `/info`, `/youtubers`, `/socialpages`, `/rewards`, `/rules` y `/help`—que
devuelven múltiples líneas de texto formateado en el chat.

:::note[Ajuste requerido en `config.yml`]
Para que estos comandos se registren al iniciar el servidor, asegúrate de que
`info-commands: true` esté habilitado en `config.yml`. Puedes recargar las líneas de texto
con `/superlobby reload` (añadir nombres de comando totalmente nuevos puede requerir reiniciar
para registrarlos correctamente en el mapa de comandos de Bukkit).
:::

## Claves disponibles en cada entrada

Cada entrada utiliza un identificador raíz único (como `Info`, `Youtubers`, `socialpages`,
`rewards`, `rules` o `help`) con tres claves:

| Clave | Tipo | Descripción |
| :--- | :--- | :--- |
| `command` | `texto` | Nombre del comando sin la barra `/` (p. ej. `info`, `youtubers`, `socialpages`, `rewards`, `rules`, `help`). |
| `permission` | `texto` | Permiso requerido para ejecutar el comando (p. ej. `superlobby.info`, `superlobby.youtubers`, `superlobby.socialpages`, `superlobby.rewards`, `superlobby.rules`, `superlobby.help`). |
| `info` | `lista` | Lista de líneas de texto que se envían al jugador al ejecutar el comando. Admite códigos de color con `&` y líneas en blanco (`' '`). |

## Tabla resumen de comandos por defecto

| Entrada | Comando | Permiso | Descripción |
| :--- | :--- | :--- | :--- |
| `Info` | `/info` | `superlobby.info` | Directorio general que enlaza a `/menu`, `/server`, `/rewards`, `/help`, `/youtubers`, `/rules` y `/socialpages`. |
| `Youtubers` | `/youtubers` | `superlobby.youtubers` | Requisitos y condiciones para los rangos `MiniYT` y `Youtuber`. |
| `socialpages` | `/socialpages` | `superlobby.socialpages` | Enlaces a redes sociales, grupo, foro, web y canal. |
| `rewards` | `/rewards` | `superlobby.rewards` | Información sobre cómo obtener recompensas por referidos. |
| `rules` | `/rules` | `superlobby.rules` | Muestra las reglas de tu servidor. |
| `help` | `/help` | `superlobby.help` | Muestra el mensaje de ayuda personalizado de tu servidor. |

:::tip[Añadir nuevos comandos informativos]
Para crear un comando adicional (por ejemplo `/discord`), copia cualquier bloque existente
bajo una clave raíz única, define `command`, `permission` e `info`, y reinicia el servidor
si se trata de un nombre de comando nuevo.
:::

## Ejemplo completo de `infocommands.yml`

```yaml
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
Youtubers:
  command: youtubers
  permission: superlobby.youtubers
  info:
  - '&a&m------------------&r &6&lMUNDO&f&lPIXELS &a&m-------------------'
  - '&7If you re a youtuber that meets the following requirements, you may have one
    of the following ranges, totally free!'
  - '&6-[&a&lMiniYT&6]-'
  - '&a>> &6Requirement: &7Have more than 300 subs in your channel.'
  - '&a>> &6Terms: &7Upload 3 server videos on your channel per month.'
  - '&a>> &6Cancellation: &7If the user deletes the videos or doesnt meet at the end
    of the month, the range is removed.'
  - '&a>> &6Duration: &71 month. It can be renewed while the user meets the conditions'
  - '&6-[&a&lYoutuber&6]-'
  - '&a>> &6Requirement: &7Have more than 1000 subs in your channel.'
  - '&a>> &6Terms: &7Upload 1 server video on your channel per month.'
  - '&a>> &6Cancellation: &7If the user deletes the videos or doesnt meet at the end
    of the month, the range is removed.'
  - '&a>> &6Duration: &71 month. It can be renewed while the user meets the conditions'
  - '&a&m---------------------------------------------------'
socialpages:
  command: socialpages
  permission: superlobby.socialpages
  info:
  - '&a&m------------------&r &6&lMUNDO&f&lPIXELS &a&m-------------------'
  - '&a- &7facebook page: yourfacebook'
  - '&a- &7facebook group: yourfacebook'
  - '&a- &7forum: yourforum'
  - '&a- &7web: yourweb'
  - '&a- &7youtuber: yourchanel'
  - '&a&m---------------------------------------------------'
rewards:
  command: rewards
  permission: superlobby.rewards
  info:
  - '&a&m------------------&r &6&lMUNDO&f&lPIXELS &a&m-------------------'
  - '&a- &7Win prizes by inviting users to the server.'
  - ' '
  - '&a- &7With the ReferralsSystem plugin users can earn rewards for inviting'
  - '&a- &7users to your server to increase the popularity of your server.'
  - '&a- https://www.spigotmc.org/resources/referralsystem.29709/'
  - '&a&m---------------------------------------------------'
rules:
  command: rules
  permission: superlobby.rules
  info:
  - '&a&m------------------&r &6&lMUNDO&f&lPIXELS &a&m-------------------'
  - '&a- &7your server rules'
  - '&a&m---------------------------------------------------'
help:
  command: help
  permission: superlobby.help
  info:
  - '&a&m------------------&r &6&lMUNDO&f&lPIXELS &a&m-------------------'
  - '&a- &7your server HELP '
  - '&a&m---------------------------------------------------'
```
