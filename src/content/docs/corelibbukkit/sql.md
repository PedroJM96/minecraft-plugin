---
title: Database & Safe SQL
description: Parameterized PreparedStatement queries, idempotent indexes, and thread-safe SQLite/MySQL access in CoreLibBukkit 2.1.4.
---

The `com.pedrojm96.core.data` package provides a unified, SQL-injection-safe database
layer supporting both **MySQL** (`CoreMySQL` + HikariCP via `CoreMySQLConnection`) and
**SQLite** (`CoreSQLite` via `CoreSQLiteConnection`). All parameterized operations use
**`PreparedStatement`** with **`try-with-resources`**.

:::caution[Always run SQL asynchronously]
Never execute database queries on the main server thread. Run every `CoreSQL` operation
inside `Bukkit.getScheduler().runTaskAsynchronously(plugin, () -> { ... })`, and jump back
to the main thread with [`CoreUtils.runSync(plugin, task)`](../utilities-and-bridges/#coreutilsrunsyncplugin-task)
whenever you need to update Bukkit entities, inventories, or messages.
:::

## Parameterized API (`CoreSQL` & `CoreWHERE`)

| Class / Method | Description |
| :--- | :--- |
| `CoreWHERE.of(column, value)` | Starts a parameterized `WHERE` clause using `?` placeholders (`=`). |
| `CoreWHERE.of(column, operator, value)` | Same with an operator validated against an allowlist. |
| `where.and(column, [operator,] value)` | Appends another parameterized `AND` condition. |
| `where.getParameterized()` / `getParameters()` | Returns the `?`-placeholder SQL clause and its bound values. |
| `executeUpdate(String sql, Object... params)` | Executes a parameterized `INSERT`, `UPDATE`, or `DELETE` and returns affected rows. |
| `query(String sql, CoreResultSetMapper<T> mapper, Object... params)` | Runs a parameterized `SELECT` and maps the `ResultSet` inside `try-with-resources`. |
| `queryRows(String sql, Object... params)` | Convenience helper returning `List<HashMap<String, String>>`. |
| `checkDataOrThrow(CoreWHERE where, String column)` | Checks whether a matching row exists, propagating `SQLException` on errors. |
| `CoreSQL.validateTableName(String tableName)` | Validates table names against `^[A-Za-z_][A-Za-z0-9_]{0,63}$`. |
| `CoreSQL.validateIdentifier(String id, String label)` | Validates any SQL identifier (table, index, or column) against the same safe pattern. |
| `ensureIndex(String indexName, String columnName, boolean unique)` | Idempotently creates an index if missing (`INFORMATION_SCHEMA.STATISTICS` in MySQL, `CREATE [UNIQUE] INDEX IF NOT EXISTS` in SQLite). |
| `ensureIndexWithFallback(String indexName, String columnName)` | Tries to create a `UNIQUE` index and falls back to a non-unique index if duplicates already exist. |
| `ensureIndexWithFallback(String uniqueName, String fallbackName, String columnName)` | Same with distinct names for the unique and fallback indexes. |

## Safe SQLite Concurrency

`CoreSQLiteConnection` prevents `SQLITE_BUSY` errors when multiple async tasks access the
shared SQLite connection:

- Synchronizes every connection/close and query path with a **`ReentrantLock`** (`connection.getLock()`).
- Configures `PRAGMA busy_timeout = 5000;` on initialization.
- Enables `PRAGMA journal_mode = WAL;` (with safe fallback logged at debug level if unsupported).

## Complete Example

```java
import java.sql.SQLException;
import java.util.UUID;

import org.bukkit.Bukkit;
import org.bukkit.entity.Player;
import org.bukkit.plugin.java.JavaPlugin;

import com.pedrojm96.core.CoreUtils;
import com.pedrojm96.core.data.CoreSQL;
import com.pedrojm96.core.data.CoreWHERE;

public final class CreditsRepository {

    private final JavaPlugin plugin;
    private final CoreSQL sql;
    private final String table;

    public CreditsRepository(JavaPlugin plugin, CoreSQL sql, String rawTable) {
        this.plugin = plugin;
        this.sql = sql;
        this.table = CoreSQL.validateTableName(rawTable);
    }

    public void initIndexes() {
        this.sql.table(this.table);
        this.sql.ensureIndexWithFallback("idx_credits_uuid", "uuid");
        this.sql.ensureIndex("idx_credits_name", "name", false);
        this.sql.ensureIndex("idx_credits_value", "value", false);
    }

    public void loadBalanceAsync(Player player) {
        UUID uuid = player.getUniqueId();
        Bukkit.getScheduler().runTaskAsynchronously(this.plugin, () -> {
            try {
                CoreWHERE where = CoreWHERE.of("uuid", uuid.toString());
                String query = "SELECT value FROM " + this.table + " WHERE " + where.getParameterized();
                Integer balance = this.sql.query(
                        query,
                        rs -> rs.next() ? rs.getInt("value") : 0,
                        where.getParametersArray()
                );

                CoreUtils.runSync(this.plugin, () -> {
                    if (player.isOnline()) {
                        player.sendMessage("Balance: " + balance);
                    }
                });
            } catch (SQLException e) {
                this.plugin.getLogger().warning("Failed to load balance: " + e.getMessage());
            }
        });
    }

    public int addBalanceAtomic(UUID uuid, int amount) throws SQLException {
        return this.sql.executeUpdate(
                "UPDATE " + this.table + " SET value = value + ? WHERE uuid = ?",
                amount,
                uuid.toString()
        );
    }
}
```
