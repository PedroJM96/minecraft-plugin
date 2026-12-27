---
title: Info Commands (infocommands.yml)
description: Reference for creating custom informational chat commands in SuperLobbyDeluxe.
---

The `plugins/SuperLobby/infocommands.yml` file lets you create custom informational
commands—such as `/info`, `/youtubers`, `/socialpages`, `/rewards`, `/rules`, and `/help`—that
return multiple formatted lines of text in chat.

:::note[Required setting in `config.yml`]
For these commands to be registered when the server starts, make sure `info-commands: true`
is enabled in `config.yml`. You can reload updated text lines with `/superlobby reload`
(adding brand-new command names may require a restart to register cleanly in Bukkit's
command map).
:::

## Available Keys per Entry

Each entry uses a unique root identifier (such as `Info`, `Youtubers`, `socialpages`,
`rewards`, `rules`, or `help`) with three keys:

| Key | Type | Description |
| :--- | :--- | :--- |
| `command` | `string` | Command name without the leading `/` (e.g. `info`, `youtubers`, `socialpages`, `rewards`, `rules`, `help`). |
| `permission` | `string` | Permission required to run the command (e.g. `superlobby.info`, `superlobby.youtubers`, `superlobby.socialpages`, `superlobby.rewards`, `superlobby.rules`, `superlobby.help`). |
| `info` | `list` | List of text lines sent to the player when executing the command. Supports `&` color codes and blank lines (`' '`). |

## Default Commands Summary

| Entry | Command | Permission | Description |
| :--- | :--- | :--- | :--- |
| `Info` | `/info` | `superlobby.info` | General directory pointing players to `/menu`, `/server`, `/rewards`, `/help`, `/youtubers`, `/rules`, and `/socialpages`. |
| `Youtubers` | `/youtubers` | `superlobby.youtubers` | Requirements and terms for `MiniYT` and `Youtuber` creator ranks. |
| `socialpages` | `/socialpages` | `superlobby.socialpages` | Links to social pages, group, forum, website, and channel. |
| `rewards` | `/rewards` | `superlobby.rewards` | Information about earning referral rewards. |
| `rules` | `/rules` | `superlobby.rules` | Displays your server's rules. |
| `help` | `/help` | `superlobby.help` | Displays your server's custom help message. |

:::tip[Adding new info commands]
To add a custom command (for example `/discord`), copy any existing block under a new
unique root key, set `command`, `permission`, and `info`, and restart the server if the
command name is new.
:::

## Complete `infocommands.yml` Example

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
