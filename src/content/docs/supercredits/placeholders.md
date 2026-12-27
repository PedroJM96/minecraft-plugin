---
title: Placeholders (PlaceholderAPI)
description: Complete reference for SuperCredits PlaceholderAPI 2.11.6 placeholders.
---

When **PlaceholderAPI (`2.11.6`)** is installed on your server, SuperCredits automatically
registers its built-in expansion (`identifier: supercredits`). Both **online and offline**
players are supported.

## Available Placeholders

| Placeholder | Description | Example Output |
| :--- | :--- | :--- |
| `%supercredits_credits%` | Player's raw credits balance (supports offline players). | `1500` |
| `%supercredits_credits-format%` | Comma-formatted credits balance (`Locale.US`). | `1,500` |
| `%supercredits_value%` | Alias of `%supercredits_credits%`. | `1500` |
| `%supercredits_credits_short%` | Compact human-readable balance (`K`, `M`, `B`). | `1.5K`, `2.3M` |
| `%supercredits_top_name_<1-10>%` | Player name at leaderboard rank `1`–`10` (returns `""` if empty). | `Steve` |
| `%supercredits_top_value_<1-10>%` | Credits balance at leaderboard rank `1`–`10` (returns `"0"` if empty). | `12400` |

:::tip[TTL-Cached Leaderboard Snapshot]
`%supercredits_top_name_<1-10>%` and `%supercredits_top_value_<1-10>%` read from a
**background TTL-cached snapshot (45 seconds)** instead of querying the database on every
placeholder request. You can safely place them in fast-refreshing scoreboards, tab lists,
or holograms without overloading MySQL or SQLite.
:::

## Usage Example (Scoreboard / Hologram)

```yaml
# Example lines for a scoreboard or hologram plugin with PlaceholderAPI
- '&6&lYOUR CREDITS'
- '&7Raw: &f%supercredits_credits%'
- '&7Formatted: &a%supercredits_credits-format%'
- '&7Compact: &b%supercredits_credits_short%'
- ''
- '&e&lTOP 3 CREDITS'
- '&6#1 &f%supercredits_top_name_1% &8- &a%supercredits_top_value_1%'
- '&7#2 &f%supercredits_top_name_2% &8- &a%supercredits_top_value_2%'
- '&c#3 &f%supercredits_top_name_3% &8- &a%supercredits_top_value_3%'
```

:::note
If no player is passed to a personal placeholder (for example in a global context), it
returns an empty string `""`. Values outside the `1`–`10` range for top placeholders are
not resolved.
:::
