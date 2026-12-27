---
title: Formato de chat (chat.yml)
description: Referencia para configurar el formato de chat por grupo y sus placeholders en SuperLobbyDeluxe.
---

El archivo `plugins/SuperLobby/chat.yml` personaliza la forma en que se muestran los
mensajes en el chat según el grupo de permisos de cada jugador. Tras editar `chat.yml`,
aplica los cambios con `/superlobby reload`.

## Estructura de configuración

| Clave | Tipo | Por defecto | Descripción |
| :--- | :--- | :--- | :--- |
| `chat-format.enable` | `boolean` | `true` | Activa (`true`) o desactiva (`false`) el formato personalizado del chat. |
| `chat-format.format` | `mapa` | `default`, `vip`, `admin` | Mapa de formatos por grupo o rango. Puedes añadir tantos grupos como necesites según los rangos/grupos de tu plugin de permisos (resueltos mediante **Vault**). |

## Placeholders integrados

Los formatos admiten códigos de color con `&` además de los siguientes placeholders:

| Placeholder | Descripción |
| :--- | :--- |
| `{PREFIX}` | Prefijo del jugador o grupo (obtenido mediante **Vault**). |
| `{PLAYER_NAME}` | Nombre del jugador. |
| `{MESSAGE}` | Mensaje enviado por el jugador. |
| `{DISPLAY_NAME}` | Nombre visible (*display name*) del jugador. |
| `{WORLD}` | Nombre del mundo donde se encuentra el jugador. |
| `{SUFFIX}` | Sufijo del jugador o grupo (obtenido mediante **Vault**). |

:::tip[Añadir formatos para otros rangos]
Para dar formato a rangos adicionales (por ejemplo `helper`, `mod` o `mvp`), añade una nueva
clave dentro de `chat-format.format` usando exactamente el nombre del grupo en tu plugin de
permisos.
:::

## Ejemplo limpio de `chat.yml`

```yaml
chat-format:
  enable: true
  format:
    default: '{PREFIX} &r{PLAYER_NAME} &e&l> &7{MESSAGE}'
    vip: '{PREFIX} &r{PLAYER_NAME} &e&l> &5{MESSAGE}'
    admin: '{PREFIX} &r{PLAYER_NAME} &e&l> &c{MESSAGE}'
```

:::caution[Errata en el formato `admin` por defecto]
Si tu archivo `chat.yml` generado contiene un `%` sobrante después de `{PLAYER_NAME}%` en
la entrada `admin`, elimínalo para que quede como `{PLAYER_NAME}` tal como se muestra arriba.
:::

## Permisos y dependencias

:::note[Vault y plugin de permisos]
Para que `{PREFIX}`, `{SUFFIX}` y los formatos por grupo funcionen correctamente, se
recomienda tener **Vault** junto con un plugin de permisos compatible (como **LuckPerms**).
SuperLobbyDeluxe se conecta a Vault automáticamente mediante [`CoreVault`](../../corelibbukkit/utilities-and-bridges/).
:::

| Permiso | Descripción |
| :--- | :--- |
| `superLobby.chat.color` | Permite usar códigos de color con `&` en los mensajes de chat. |
| `superLobby.chat.magic` | Permite usar el formato mágico `&k` en el chat. |
