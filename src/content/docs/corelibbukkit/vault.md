---
title: Vault (CoreVault)
description: Safe integration with Vault economy, permissions, and chat.
---

`com.pedrojm96.core.CoreVault` is a lightweight static wrapper around Vault's `Economy`,
`Permission`, and `Chat` providers. All references to `net.milkbowl.vault.*` are isolated in
`CoreVaultBridge`, so **no `NoClassDefFoundError` occurs if Vault is not installed**:
methods simply return `false`, `0.0`, or `null`.

## Methods

| Method | Description |
| :--- | :--- |
| `static boolean isVaultPresent()` | Checks if Vault is installed and enabled. |
| `static boolean setupEconomy()` · `setupPermissions()` · `setupChat()` | Initializes each provider. |
| `static boolean setupAll()` | Initializes all three providers. |
| `static boolean hasEconomy()` · `hasPermissions()` · `hasChat()` | Checks whether each provider is available. |
| `static double getBalance(OfflinePlayer)` | Player balance (or `0.0` without economy). |
| `static boolean setBalance(OfflinePlayer, double)` | Sets the balance to the target amount (via `depositPlayer`/`withdrawPlayer`). |
| `static boolean deposit(OfflinePlayer, double)` · `withdraw(OfflinePlayer, double)` | Deposits or withdraws money. |
| `static String getPrimaryGroup(Player)` | Primary group (permissions provider). |
| `static String getPrefix(Player)` · `getSuffix(Player)` | Chat prefix and suffix (chat provider). |
| `static void hookCoreServices()` | Connects providers with `CoreVariables` and `CoreExecuteComands`. |
| `static void reset()` | Clears cached references (useful in `onDisable()`). |

## Example

Declare Vault as a soft dependency in `plugin.yml`:

```yaml
softdepend: [Vault]
```

```java
import org.bukkit.entity.Player;
import org.bukkit.plugin.java.JavaPlugin;

import com.pedrojm96.core.CoreVault;

public final class MyPlugin extends JavaPlugin {

    @Override
    public void onEnable() {
        CoreVault.setupAll();
        CoreVault.hookCoreServices();
        if (CoreVault.hasEconomy()) {
            getLogger().info("Hooked Vault economy");
        }
    }

    public boolean buy(Player player, double price) {
        if (!CoreVault.hasEconomy() || CoreVault.getBalance(player) < price) {
            return false;
        }
        return CoreVault.withdraw(player, price);
    }

    public String chatTag(Player player) {
        String group = CoreVault.hasPermissions() ? CoreVault.getPrimaryGroup(player) : "default";
        String prefix = CoreVault.hasChat() ? CoreVault.getPrefix(player) : "";
        return prefix + " [" + group + "]";
    }

    @Override
    public void onDisable() {
        CoreVault.reset();
    }
}
```

:::note
SuperLobbyDeluxe follows this exact pattern: it calls `CoreVault.setupAll()` and
`CoreVault.hookCoreServices()` on startup, uses `getPrimaryGroup`/`getPrefix`/`getSuffix` for
`chat.yml` formatting, `getBalance` for menu item `price` checks, and `CoreVault.reset()` on shutdown.
:::
