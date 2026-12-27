---
title: Chat Formatting (chat.yml)
description: Reference for configuring per-group chat formatting and placeholders in SuperLobbyDeluxe.
---

The `plugins/SuperLobby/chat.yml` file customizes how player messages appear in chat
depending on each player's permission group. After editing `chat.yml`, apply your changes
with `/superlobby reload`.

## Configuration Structure

| Key | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `chat-format.enable` | `boolean` | `true` | Enables (`true`) or disables (`false`) custom chat formatting. |
| `chat-format.format` | `map` | `default`, `vip`, `admin` | Map of chat format strings keyed by permission group. You can add as many groups as needed to match the ranks/groups defined in your permissions plugin (resolved via **Vault**). |

## Built-in Placeholders

Format strings support standard `&` color codes along with the following placeholders:

| Placeholder | Description |
| :--- | :--- |
| `{PREFIX}` | Player or group prefix retrieved via **Vault**. |
| `{PLAYER_NAME}` | The player's username. |
| `{MESSAGE}` | The chat message sent by the player. |
| `{DISPLAY_NAME}` | The player's display name. |
| `{WORLD}` | Name of the world the player is currently in. |
| `{SUFFIX}` | Player or group suffix retrieved via **Vault**. |

:::tip[Adding custom rank formats]
To format additional ranks (for example `helper`, `mod`, or `mvp`), add a new key under
`chat-format.format` using the exact group name from your permissions plugin.
:::

## Clean `chat.yml` Example

```yaml
chat-format:
  enable: true
  format:
    default: '{PREFIX} &r{PLAYER_NAME} &e&l> &7{MESSAGE}'
    vip: '{PREFIX} &r{PLAYER_NAME} &e&l> &5{MESSAGE}'
    admin: '{PREFIX} &r{PLAYER_NAME} &e&l> &c{MESSAGE}'
```

:::caution[Typo in the default `admin` format]
If your generated `chat.yml` contains a stray `%` right after `{PLAYER_NAME}%` in the
`admin` entry, remove the trailing `%` so it reads `{PLAYER_NAME}` as shown above.
:::

## Permissions & Dependencies

:::note[Vault & Permissions Plugin]
For `{PREFIX}`, `{SUFFIX}`, and per-group formats to work properly, install **Vault**
alongside a compatible permissions plugin (such as **LuckPerms**). SuperLobbyDeluxe connects
to Vault automatically through [`CoreVault`](../../corelibbukkit/utilities-and-bridges/).
:::

| Permission | Description |
| :--- | :--- |
| `superLobby.chat.color` | Allows players to use `&` color codes in their chat messages. |
| `superLobby.chat.magic` | Allows players to use the `&k` obfuscated/magic format in chat. |
