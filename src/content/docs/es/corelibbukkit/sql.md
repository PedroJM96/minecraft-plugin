---
title: Base de Datos y SQL Seguro
description: Consultas parametrizadas con PreparedStatement, índices idempotentes y acceso seguro a SQLite/MySQL en CoreLibBukkit 2.1.4.
---

El paquete `com.pedrojm96.core.data` ofrece una capa de base de datos unificada y protegida
contra inyección SQL tanto para **MySQL** (`CoreMySQL` + HikariCP vía `CoreMySQLConnection`)
como para **SQLite** (`CoreSQLite` vía `CoreSQLiteConnection`). Todas las operaciones
parametrizadas emplean **`PreparedStatement`** con **`try-with-resources`**.

:::caution[Ejecuta siempre las consultas SQL de forma asíncrona]
Nunca ejecutes consultas a base de datos en el hilo principal del servidor. Lanza toda
operación de `CoreSQL` dentro de `Bukkit.getScheduler().runTaskAsynchronously(plugin, () -> { ... })`
y vuelve al hilo principal con [`CoreUtils.runSync(plugin, task)`](../utilities-and-bridges/#coreutilsrunsyncplugin-task)
cuando necesites actualizar entidades, inventarios o enviar mensajes en Bukkit.
:::

## API parametrizada (`CoreSQL` y `CoreWHERE`)

| Clase / Método | Descripción |
| :--- | :--- |
| `CoreWHERE.of(column, value)` | Inicia una cláusula `WHERE` parametrizada con marcadores `?` (`=`). |
| `CoreWHERE.of(column, operator, value)` | Igual, validando el operador contra una lista blanca. |
| `where.and(column, [operator,] value)` | Añade otra condición `AND` parametrizada. |
| `where.getParameterized()` / `getParameters()` | Devuelve la cláusula SQL con `?` y sus valores asociados. |
| `executeUpdate(String sql, Object... params)` | Ejecuta `INSERT`, `UPDATE` o `DELETE` parametrizado y devuelve las filas afectadas. |
| `query(String sql, CoreResultSetMapper<T> mapper, Object... params)` | Ejecuta un `SELECT` parametrizado y mapea el `ResultSet` dentro de `try-with-resources`. |
| `queryRows(String sql, Object... params)` | Helper que devuelve `List<HashMap<String, String>>`. |
| `checkDataOrThrow(CoreWHERE where, String column)` | Comprueba si existe una fila coincidente propagando `SQLException` ante errores. |
| `CoreSQL.validateTableName(String tableName)` | Valida nombres de tabla contra `^[A-Za-z_][A-Za-z0-9_]{0,63}$`. |
| `CoreSQL.validateIdentifier(String id, String label)` | Valida cualquier identificador SQL (tabla, índice o columna) con el mismo patrón seguro. |
| `ensureIndex(String indexName, String columnName, boolean unique)` | Crea un índice de forma idempotente si no existe (`INFORMATION_SCHEMA.STATISTICS` en MySQL y `CREATE [UNIQUE] INDEX IF NOT EXISTS` en SQLite). |
| `ensureIndexWithFallback(String indexName, String columnName)` | Intenta crear un índice `UNIQUE` y, si falla por duplicados, crea uno no único como respaldo. |
| `ensureIndexWithFallback(String uniqueName, String fallbackName, String columnName)` | Igual, usando nombres distintos para el índice único y el de respaldo. |

## Concurrencia segura en SQLite

`CoreSQLiteConnection` evita errores `SQLITE_BUSY` cuando múltiples tareas asíncronas
acceden a la conexión compartida:

- Sincroniza apertura, cierre y consultas mediante un **`ReentrantLock`** (`connection.getLock()`).
- Configura `PRAGMA busy_timeout = 5000;` al inicializar.
- Activa `PRAGMA journal_mode = WAL;` (con fallback seguro registrado en modo debug si no está soportado).

## Ejemplo completo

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
                        player.sendMessage("Saldo: " + balance);
                    }
                });
            } catch (SQLException e) {
                this.plugin.getLogger().warning("Error cargando saldo: " + e.getMessage());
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
