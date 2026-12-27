---
title: Vault (CoreVault)
description: Integración segura con economía, permisos y chat de Vault.
---

`com.pedrojm96.core.CoreVault` es un wrapper estático y ligero sobre `Economy`, `Permission`
y `Chat` de Vault. Todas las referencias a `net.milkbowl.vault.*` están aisladas en
`CoreVaultBridge`, por lo que **no se produce `NoClassDefFoundError` si Vault no está
instalado**: los métodos simplemente devuelven `false`, `0.0` o `null`.

## Métodos

| Método | Descripción |
| :--- | :--- |
| `static boolean isVaultPresent()` | Vault está instalado y habilitado. |
| `static boolean setupEconomy()` · `setupPermissions()` · `setupChat()` | Inicializa cada proveedor. |
| `static boolean setupAll()` | Inicializa los tres proveedores. |
| `static boolean hasEconomy()` · `hasPermissions()` · `hasChat()` | Comprueba si el proveedor está disponible. |
| `static double getBalance(OfflinePlayer)` | Saldo (o `0.0` sin economía). |
| `static boolean setBalance(OfflinePlayer, double)` | Ajusta el saldo al valor indicado (con `depositPlayer`/`withdrawPlayer`). |
| `static boolean deposit(OfflinePlayer, double)` · `withdraw(OfflinePlayer, double)` | Ingresa o retira dinero. |
| `static String getPrimaryGroup(Player)` | Grupo principal (proveedor de permisos). |
| `static String getPrefix(Player)` · `getSuffix(Player)` | Prefijo y sufijo (proveedor de chat). |
| `static void hookCoreServices()` | Conecta los proveedores con `CoreVariables` y `CoreExecuteComands`. |
| `static void reset()` | Limpia las referencias cacheadas (útil en `onDisable()`). |

## Ejemplo

Declara Vault como dependencia opcional en tu `plugin.yml`:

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
SuperLobbyDeluxe sigue este mismo patrón: llama a `CoreVault.setupAll()` y
`CoreVault.hookCoreServices()` al iniciar, usa `getPrimaryGroup`/`getPrefix`/`getSuffix` para el
formato de `chat.yml`, `getBalance` para el `price` de los menús y `CoreVault.reset()` al apagarse.
:::
