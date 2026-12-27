---
title: Compatibilidad
description: Versiones soportadas y comportamiento según la versión del servidor.
---

| Aspecto | Soporte |
| :--- | :--- |
| **Servidores** | Spigot / Paper **1.8 – 26.4** (`api-version: 1.13`) |
| **Bytecode** | Java **8** |
| **Runtimes** | Java **8**, **17** y **21** |
| **ProtocolLib** | **No requerido** en ninguna versión |

SuperLobbyDeluxe usa [CoreLibBukkit](../../corelibbukkit/inicio-rapido/) para adaptarse
automáticamente a la versión del servidor:

| Función | 1.8 – 1.12.2 | 1.13 – 26.4 |
| :--- | :--- | :--- |
| **Tab-complete** | `CoreLegacyTabBlocker` (interceptor Netty integrado) | API nativa: `PlayerCommandSendEvent` + `TabCompleteEvent` |
| **Scoreboard** | 16 caracteres por `prefix`/`suffix` | 64 caracteres por parte y colores HEX |
| **Materiales** | Nombres legacy (`SIGN`, `GOLD_PLATE`, `SKULL_ITEM:3`) | Nombres modernos (`OAK_SIGN`, `LIGHT_WEIGHTED_PRESSURE_PLATE`, `PLAYER_HEAD`) |
| **Sonidos / pociones** | `Sound.valueOf` / `getByName` | `Registry.SOUNDS` / `Registry.EFFECT` (1.21.3+) con alias legacy |
| **Protecciones de bloques** | Listas legacy | `org.bukkit.Tag` |

:::note[¿Por qué no se necesita ProtocolLib?]
El bloqueo de tab-complete lo realiza [`CoreTabBlocker`](../../corelibbukkit/tab-complete/):
en **1.13 – 26.4** usa eventos nativos de Bukkit y en **1.8 – 1.12.2** delega en
`CoreLegacyTabBlocker`, un `ChannelDuplexHandler` de Netty propio, sin dependencias externas.
:::

## Materiales en 1.13+

Los archivos de configuración incluyen claves duplicadas para ambas generaciones, por ejemplo
`material` / `material-old` en ítems y menús, o `plate-block` / `plate-block-old` y `sound` /
`sound-old` en `jump-pads`. Las búsquedas por nombre usan `CoreMaterial.matchMaterial(...)`,
que aplica alias legacy solo cuando el nombre no existe (`SIGN` → `OAK_SIGN`,
`GRASS` → `GRASS_BLOCK`; para hierba corta en 1.20.3+ usa `SHORT_GRASS`).
