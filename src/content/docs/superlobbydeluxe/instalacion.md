---
title: Installation
description: How to install or build SuperLobbyDeluxe.
---

## Requirements

- **Spigot or Paper 1.8 – 26.4** server.
- Java **8**, **17**, or **21** (depending on your server version).
- **No ProtocolLib** or mandatory external plugins required: [`CoreLibBukkit`](../../corelibbukkit/inicio-rapido/)
  and bStats are **shaded** inside the `.jar`.

### Optional Dependencies (`softdepend`)

Declared in `plugin.yml` as `softdepend: [PlaceholderAPI,Vault,PlayerPoints,ViaVersion]`:

| Plugin | API Version | Purpose |
| :--- | :--- | :--- |
| **PlaceholderAPI** | `2.11.6` | Dynamic placeholders in messages, scoreboard, tab, menus, and announcers. |
| **Vault** | `1.7.1` | Permissions, chat prefixes/suffixes, and economy (`price` in menus). |
| **PlayerPoints** | `3.2.7` | Points support in command execution. |
| **ViaVersion** | `5.1.1` | Client version checking in items and menus (`version-check`). |

## Installing the Plugin

1. Copy `SuperLobbyDeluxe-4.7.7-shaded.jar` into your server's `plugins/` folder.
2. Restart the server (avoid `/reload`).
3. Edit the generated files in `plugins/SuperLobby/`.
4. Apply changes with `/superlobby reload` (or `/sl reload`).

## Building from Source

Requirements: **JDK 8+** and **Maven 3.8+**.

1. Install `CoreLibBukkit:2.1.2` into your local Maven repository from the `CoreLibBukkit` root:
   ```bash
   mvn clean install
   ```
2. Build SuperLobbyDeluxe from its repository root (`plugin` → `loader` modules):
   ```bash
   mvn clean package
   ```
3. The final artifact is generated at:
   ```text
   loader/target/SuperLobbyDeluxe-4.7.7-shaded.jar
   ```
