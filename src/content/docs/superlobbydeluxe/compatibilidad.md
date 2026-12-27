---
title: Compatibility
description: Supported server versions and behavior across Minecraft releases.
---

| Aspect | Support |
| :--- | :--- |
| **Servers** | Spigot / Paper **1.8 – 26.4** (`api-version: 1.13`) |
| **Bytecode** | Java **8** |
| **Runtimes** | Java **8**, **17**, and **21** |
| **ProtocolLib** | **Not required** on any version |

SuperLobbyDeluxe uses [CoreLibBukkit](../../corelibbukkit/inicio-rapido/) to adapt
automatically to the server version:

| Feature | 1.8 – 1.12.2 | 1.13 – 26.4 |
| :--- | :--- | :--- |
| **Tab-complete** | `CoreLegacyTabBlocker` (built-in Netty interceptor) | Native API: `PlayerCommandSendEvent` + `TabCompleteEvent` |
| **Scoreboard** | 16 characters per `prefix`/`suffix` | 64 characters per part and HEX colors |
| **Materials** | Legacy names (`SIGN`, `GOLD_PLATE`, `SKULL_ITEM:3`) | Modern names (`OAK_SIGN`, `LIGHT_WEIGHTED_PRESSURE_PLATE`, `PLAYER_HEAD`) |
| **Sounds / potions** | `Sound.valueOf` / `getByName` | `Registry.SOUNDS` / `Registry.EFFECT` (1.21.3+) with legacy aliases |
| **Block protections** | Legacy lists | `org.bukkit.Tag` |

:::note[Why is ProtocolLib not needed?]
Tab-complete filtering is handled by [`CoreTabBlocker`](../../corelibbukkit/tab-complete/):
on **1.13 – 26.4** it uses native Bukkit events, and on **1.8 – 1.12.2** it delegates to
`CoreLegacyTabBlocker`, a self-contained Netty `ChannelDuplexHandler` without external dependencies.
:::

## Materials on 1.13+

Configuration files include dual keys for both generations, such as `material` / `material-old`
in items and menus, or `plate-block` / `plate-block-old` and `sound` / `sound-old` in `jump-pads`.
Name lookups use `CoreMaterial.matchMaterial(...)`, which applies legacy aliases only when a name
does not exist (`SIGN` → `OAK_SIGN`, `GRASS` → `GRASS_BLOCK`; for short grass on 1.20.3+ use `SHORT_GRASS`).
