---
title: Utilities, Cache & Bridges
description: CoreAsyncTtlCache, CoreNumberFormat, CoreTabComplete, CoreUtils.runSync, CoreVault, and CorePlayerPoints.
---

## `CoreAsyncTtlCache<T>`

`com.pedrojm96.core.cache.CoreAsyncTtlCache<T>` is a lightweight TTL cache designed for
leaderboards and other expensive queries:

- **O(1) non-blocking reads:** `get()`, `getOrDefault(T)`, and `peek()` never hit the database or block the main thread.
- **Anti-stampede protection:** an internal **`AtomicBoolean`** guarantees only one background refresh runs at a time even under heavy concurrent requests.
- **Main-thread callback delivery:** `getAsync(...)` and `refreshAsync(...)` automatically invoke callbacks via `CoreUtils.runSync`.

| Method | Description |
| :--- | :--- |
| `CoreAsyncTtlCache(Plugin, long ttlMillis, Supplier<T> loader[, T initialValue])` | Creates the cache with the given TTL in milliseconds and loader function. |
| `T get()` / `T getOrDefault(T defaultValue)` | Returns cached value immediately; triggers async refresh if expired. |
| `T peek()` | Returns cached value without triggering a refresh. |
| `void getAsync(Consumer<T> callback)` | Delivers cached value on the main thread, refreshing asynchronously if expired. |
| `void refreshAsync([Consumer<T> onComplete])` | Forces an async refresh if one is not already running. |
| `boolean isExpired()` / `isRefreshing()` / `hasValue()` | Cache state checks. |
| `void set(T value)` / `invalidate()` / `clear()` | Manual cache control. |

```java
import java.util.Collections;
import java.util.List;

import org.bukkit.plugin.Plugin;

import com.pedrojm96.core.cache.CoreAsyncTtlCache;

public final class LeaderboardCacheExample {
    private final CoreAsyncTtlCache<List<String>> topCache;

    public LeaderboardCacheExample(Plugin plugin) {
        this.topCache = new CoreAsyncTtlCache<>(
                plugin,
                45_000L,
                () -> loadTopFromSql(),
                Collections.emptyList()
        );
    }

    public List<String> snapshot() {
        return this.topCache.getOrDefault(Collections.emptyList());
    }

    private List<String> loadTopFromSql() {
        // Executed asynchronously off the main thread
        return Collections.singletonList("Steve: 12400");
    }
}
```

## `CoreNumberFormat`

`com.pedrojm96.core.CoreNumberFormat` provides thread-safe number formatting backed by
**`ThreadLocal<DecimalFormat>`** (`Locale.US`), with `HALF_UP` rounding and safe handling
of negative values.

| Method | Example Input | Output |
| :--- | :--- | :--- |
| `static String formatNumber(long value)` | `1500L` | `"1,500"` |
| `static String formatNumber(double value)` | `1500.5` | `"1,500.5"` |
| `static String formatNumberShort(long value)` | `1500L` / `2300000L` / `1000000000L` | `"1.5K"` / `"2.3M"` / `"1B"` |
| `static String formatNumberShort(double value)` | `1500.0` | `"1.5K"` |

```java
import com.pedrojm96.core.CoreNumberFormat;

String formatted = CoreNumberFormat.formatNumber(12400L);     // "12,400"
String compact = CoreNumberFormat.formatNumberShort(2300000L); // "2.3M"
```

## `CoreTabComplete`

`com.pedrojm96.core.command.CoreTabComplete` offers null-safe, case-insensitive helpers for
`TabCompleter` implementations:

| Method | Description |
| :--- | :--- |
| `static List<String> onlinePlayers(String prefix)` | Returns online player names matching `prefix`. |
| `static List<String> filterPrefix(Collection<String> candidates, String prefix)` | Filters a collection of candidate strings by prefix. |
| `static List<String> filterPrefix(String[] candidates, String prefix)` | Filters an array of candidate strings by prefix. |

```java
import java.util.Arrays;
import java.util.List;

import com.pedrojm96.core.command.CoreTabComplete;

public final class TabExample {
    public List<String> complete(String[] args) {
        if (args.length == 1) {
            return CoreTabComplete.filterPrefix(Arrays.asList("create", "remove"), args[0]);
        }
        if (args.length == 2) {
            return CoreTabComplete.onlinePlayers(args[1]);
        }
        return Arrays.asList();
    }
}
```

## `CoreUtils.runSync(plugin, task)`

`CoreUtils.runSync(Plugin plugin, Runnable task)` safely dispatches a task onto the main
server thread:

- If already on the main thread (`Bukkit.isPrimaryThread()`), it runs `task.run()` immediately (if `plugin == null || plugin.isEnabled()`).
- Otherwise, if `plugin.isEnabled()`, it schedules the task with `Bukkit.getScheduler().runTask(plugin, task)`.

```java
import org.bukkit.entity.Player;
import org.bukkit.plugin.Plugin;

import com.pedrojm96.core.CoreUtils;

CoreUtils.runSync(plugin, () -> {
    if (player.isOnline()) {
        player.sendMessage("Updated on main thread!");
    }
});
```

Other frequently used static methods in `CoreUtils`:

| Method | Description |
| :--- | :--- |
| `static boolean setGameRule(World, String ruleName, boolean value)` | Reflective boolean `GameRule` setter (`1.8 – 26.4+`, Paper 26.4 safe). |
| `static boolean isInRadius(Location center, Location target, double radius)` | Cubic distance check in the same world. |
| `static double getMaxHealth(Player)` | Cross-version max health (attribute on `1.9+`). |
| `static int toint(String s, int fallback)` | Safe integer parser with fallback. |
| `static String getTitleInventory(InventoryEvent)` | Inventory title without depending on `InventoryView`. |

## Isolated Plugin Bridges

Both **VaultAPI** and **PlayerPoints** are kept in `<scope>provided</scope>` and isolated
inside dedicated bridge classes (**`CoreVaultBridge`** and **`CorePlayerPointsBridge`**).
Your plugin will **never throw `NoClassDefFoundError`** when either optional plugin is not
installed—calls simply return `false`, `0`, `0.0`, or `null`.

### `CoreVault` (`CoreVaultBridge`)

`com.pedrojm96.core.CoreVault` wraps Vault's `Economy`, `Permission`, and `Chat` services:

| Method | Description |
| :--- | :--- |
| `static boolean isVaultPresent()` | Checks if Vault is installed and enabled. |
| `static boolean setupEconomy()` · `setupPermissions()` · `setupChat()` · `setupAll()` | Initializes Vault providers. |
| `static boolean hasEconomy()` · `hasPermissions()` · `hasChat()` | Checks provider availability. |
| `static double getBalance(OfflinePlayer)` | Player balance (`0.0` if unavailable). |
| `static boolean setBalance(OfflinePlayer, double)` | Adjusts balance to the target value. |
| `static boolean deposit(OfflinePlayer, double)` · `withdraw(OfflinePlayer, double)` | Deposits or withdraws money. |
| `static String getPrimaryGroup(Player)` · `getPrefix(Player)` · `getSuffix(Player)` | Permissions group and chat affixes. |
| `static void hookCoreServices()` / `reset()` | Connects providers with core services / clears cached references in `onDisable()`. |

```java
import org.bukkit.entity.Player;

import com.pedrojm96.core.CoreVault;

CoreVault.setupAll();
CoreVault.hookCoreServices();

if (CoreVault.hasEconomy() && CoreVault.getBalance(player) >= 50.0) {
    CoreVault.withdraw(player, 50.0);
}
```

### `CorePlayerPoints` (`CorePlayerPointsBridge`)

`com.pedrojm96.core.CorePlayerPoints` wraps **PlayerPoints** safely:

| Method | Description |
| :--- | :--- |
| `static boolean isPlayerPointsPresent()` | Checks if PlayerPoints is installed and enabled. |
| `static boolean setup()` / `setupPlayerPoints()` | Hooks the PlayerPoints API. |
| `static boolean hasAPI()` / `isHooked()` | Checks whether the API is ready. |
| `static int look(UUID/OfflinePlayer)` · `getBalance(UUID/OfflinePlayer)` | Returns the player's points balance (`0` if unavailable). |
| `static String lookFormatted(UUID/OfflinePlayer)` | Returns the formatted points balance. |
| `static boolean give(UUID/OfflinePlayer, int)` · `take(...)` · `set(...)` | Modifies a player's points. |
| `static boolean reset(UUID/OfflinePlayer)` | Resets a player's points balance. |
| `static boolean pay(UUID source, UUID target, int amount)` | Transfers points between players. |
| `static void hookCoreServices()` / `reset()` | Connects PlayerPoints with core services / clears references in `onDisable()`. |

```java
import com.pedrojm96.core.CorePlayerPoints;

if (CorePlayerPoints.setup() && CorePlayerPoints.hasAPI()) {
    CorePlayerPoints.give(player, 100);
    int balance = CorePlayerPoints.getBalance(player);
}
```
