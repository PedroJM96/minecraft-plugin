---
title: Utilidades, Caché y Bridges
description: CoreAsyncTtlCache, CoreNumberFormat, CoreTabComplete, CoreUtils.runSync, CoreVault y CorePlayerPoints.
---

## `CoreAsyncTtlCache<T>`

`com.pedrojm96.core.cache.CoreAsyncTtlCache<T>` es una caché TTL ligera diseñada para
rankings y consultas costosas:

- **Lectura O(1) no bloqueante:** `get()`, `getOrDefault(T)` y `peek()` nunca bloquean el hilo principal ni consultan la base de datos.
- **Protección anti-stampede:** un **`AtomicBoolean`** interno garantiza que solo se ejecute un refresco en segundo plano a la vez incluso bajo alta concurrencia.
- **Callbacks en hilo principal:** `getAsync(...)` y `refreshAsync(...)` entregan resultados mediante `CoreUtils.runSync`.

| Método | Descripción |
| :--- | :--- |
| `CoreAsyncTtlCache(Plugin, long ttlMillis, Supplier<T> loader[, T initialValue])` | Crea la caché con el TTL en milisegundos y la función cargadora. |
| `T get()` / `T getOrDefault(T defaultValue)` | Devuelve el valor en caché al instante y dispara refresco asíncrono si expiró. |
| `T peek()` | Devuelve el valor actual sin disparar refresco. |
| `void getAsync(Consumer<T> callback)` | Entrega el valor en el hilo principal, refrescando en segundo plano si expiró. |
| `void refreshAsync([Consumer<T> onComplete])` | Fuerza un refresco asíncrono si no hay otro en curso. |
| `boolean isExpired()` / `isRefreshing()` / `hasValue()` | Comprobaciones de estado. |
| `void set(T value)` / `invalidate()` / `clear()` | Control manual de la caché. |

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
        // Ejecutado asíncronamente fuera del hilo principal
        return Collections.singletonList("Steve: 12400");
    }
}
```

## `CoreNumberFormat`

`com.pedrojm96.core.CoreNumberFormat` ofrece formateo numérico thread-safe respaldado por
**`ThreadLocal<DecimalFormat>`** (`Locale.US`), redondeo `HALF_UP` y manejo seguro de
números negativos.

| Método | Entrada de ejemplo | Salida |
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

`com.pedrojm96.core.command.CoreTabComplete` ofrece utilidades seguras contra `null` y
case-insensitive para implementar `TabCompleter`:

| Método | Descripción |
| :--- | :--- |
| `static List<String> onlinePlayers(String prefix)` | Devuelve nombres de jugadores en línea que coincidan con `prefix`. |
| `static List<String> filterPrefix(Collection<String> candidates, String prefix)` | Filtra una colección de candidatos por prefijo. |
| `static List<String> filterPrefix(String[] candidates, String prefix)` | Filtra un array de candidatos por prefijo. |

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

`CoreUtils.runSync(Plugin plugin, Runnable task)` ejecuta tareas de forma segura en el hilo
principal del servidor:

- Si ya está en el hilo principal (`Bukkit.isPrimaryThread()`), ejecuta `task.run()` inmediatamente (si `plugin == null || plugin.isEnabled()`).
- En caso contrario, si `plugin.isEnabled()`, la programa mediante `Bukkit.getScheduler().runTask(plugin, task)`.

```java
import org.bukkit.entity.Player;
import org.bukkit.plugin.Plugin;

import com.pedrojm96.core.CoreUtils;

CoreUtils.runSync(plugin, () -> {
    if (player.isOnline()) {
        player.sendMessage("¡Actualizado en el hilo principal!");
    }
});
```

Otros métodos estáticos útiles de `CoreUtils`:

| Método | Descripción |
| :--- | :--- |
| `static boolean setGameRule(World, String ruleName, boolean value)` | GameRule booleana por reflexión (`1.8 – 26.4+`, compatible con Paper 26.4). |
| `static boolean isInRadius(Location center, Location target, double radius)` | Comprobación cúbica en el mismo mundo. |
| `static double getMaxHealth(Player)` | Vida máxima compatible (atributo en `1.9+`). |
| `static int toint(String s, int fallback)` | Conversión segura a entero con valor por defecto. |
| `static String getTitleInventory(InventoryEvent)` | Título de inventario sin depender de `InventoryView`. |

## Bridges aislados

Tanto **VaultAPI** como **PlayerPoints** se declaran en `<scope>provided</scope>` y están
aislados dentro de bridges dedicados (**`CoreVaultBridge`** y **`CorePlayerPointsBridge`**).
Tu plugin **nunca lanzará `NoClassDefFoundError`** si alguno no está instalado: los métodos
devuelven `false`, `0`, `0.0` o `null`.

### `CoreVault` (`CoreVaultBridge`)

`com.pedrojm96.core.CoreVault` envuelve los servicios `Economy`, `Permission` y `Chat` de
Vault:

| Método | Descripción |
| :--- | :--- |
| `static boolean isVaultPresent()` | Comprueba si Vault está instalado y habilitado. |
| `static boolean setupEconomy()` · `setupPermissions()` · `setupChat()` · `setupAll()` | Inicializa los proveedores de Vault. |
| `static boolean hasEconomy()` · `hasPermissions()` · `hasChat()` | Comprueba si cada proveedor está disponible. |
| `static double getBalance(OfflinePlayer)` | Saldo del jugador (`0.0` si no hay economía). |
| `static boolean setBalance(OfflinePlayer, double)` | Ajusta el saldo al valor objetivo. |
| `static boolean deposit(OfflinePlayer, double)` · `withdraw(OfflinePlayer, double)` | Deposita o retira dinero. |
| `static String getPrimaryGroup(Player)` · `getPrefix(Player)` · `getSuffix(Player)` | Grupo principal, prefijo y sufijo. |
| `static void hookCoreServices()` / `reset()` | Conecta servicios con CoreLib / limpia referencias en `onDisable()`. |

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

`com.pedrojm96.core.CorePlayerPoints` envuelve **PlayerPoints** de forma segura:

| Método | Descripción |
| :--- | :--- |
| `static boolean isPlayerPointsPresent()` | Comprueba si PlayerPoints está instalado y habilitado. |
| `static boolean setup()` / `setupPlayerPoints()` | Conecta con la API de PlayerPoints. |
| `static boolean hasAPI()` / `isHooked()` | Comprueba si la API está lista. |
| `static int look(UUID/OfflinePlayer)` · `getBalance(UUID/OfflinePlayer)` | Devuelve el saldo de puntos (`0` si no está disponible). |
| `static String lookFormatted(UUID/OfflinePlayer)` | Devuelve el saldo de puntos formateado. |
| `static boolean give(UUID/OfflinePlayer, int)` · `take(...)` · `set(...)` | Modifica el saldo de puntos del jugador. |
| `static boolean reset(UUID/OfflinePlayer)` | Reinicia los puntos de un jugador. |
| `static boolean pay(UUID source, UUID target, int amount)` | Transfiere puntos entre jugadores. |
| `static void hookCoreServices()` / `reset()` | Conecta PlayerPoints con servicios core / limpia referencias en `onDisable()`. |

```java
import com.pedrojm96.core.CorePlayerPoints;

if (CorePlayerPoints.setup() && CorePlayerPoints.hasAPI()) {
    CorePlayerPoints.give(player, 100);
    int balance = CorePlayerPoints.getBalance(player);
}
```
