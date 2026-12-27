---
title: Scoreboard (CoreBoard)
description: Scoreboards laterales animados con CoreBoard y CoreBoardLine.
---

`com.pedrojm96.core.scoreboard.CoreBoard` es un motor de sidebar **desacoplado de YAML** y
**sin tareas internas**: tú decides cuándo llamar a `update()` (normalmente cada tick).
Solo guarda el `UUID` del jugador (sin referencias fuertes a `Player`).

Crea el objetivo con `Criteria.DUMMY` en 1.19.2 – 26.4+ (por reflexión) y hace fallback a
`registerNewObjective(name, "dummy", displayName)` (1.13 – 1.19.1) y
`registerNewObjective(name, "dummy")` (1.8 – 1.12.2).

## `CoreBoard`

### Constructores

```java
CoreBoard(Player player, String title)
CoreBoard(Player player, List<String> titleFrames, int titleInterval)
CoreBoard(Player player, List<String> titleFrames, int titleInterval, ConfigurationSection linesSection)
CoreBoard(Player player, List<String> titleFrames, int titleInterval, List<String> staticLines)
```

`titleFrames` son los frames de animación del título y `titleInterval` el número de
llamadas a `update()` entre frames. Las líneas se añaden de arriba abajo (puntuación 15 → 1).

### Métodos

| Método | Descripción |
| :--- | :--- |
| `void setupLines(ConfigurationSection section)` | Crea líneas desde nodos `<clave>.content` (lista) y `<clave>.update` (int). |
| `CoreBoardLine addLine(String staticLine)` | Añade una línea estática. |
| `CoreBoardLine addLine(List<String> content, int updateInterval)` | Añade una línea animada. Devuelve `null` si no hay hueco. |
| `void update()` | Avanza líneas y título respetando sus intervalos. |
| `void updateTitle()` / `void updateLines()` | Actualiza solo el título o solo las líneas. |
| `void show()` | Asigna el scoreboard al jugador si está en línea. |
| `void destroy()` | Limpia equipos/objetivo y restaura el scoreboard principal. |
| `UUID getPlayerUUID()` · `Scoreboard getScoreboard()` · `Objective getObjective()` | Accesores. |
| `List<CoreBoardLine> getLines()` · `boolean isDestroyed()` | Estado. |

Títulos y líneas pasan por `CoreVariables.replace(...)` (variables como `<player>`,
`<displayname>`, `<world>`, `<online>`, `<prefix>`, `<suffix>`, `<rank>` y PlaceholderAPI si está
habilitado) y por los códigos de color `&`.

### Ejemplo

```java
import java.util.Arrays;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

import org.bukkit.entity.Player;
import org.bukkit.plugin.java.JavaPlugin;
import org.bukkit.scheduler.BukkitTask;

import com.pedrojm96.core.scoreboard.CoreBoard;

public final class BoardService {

    private final Map<UUID, CoreBoard> boards = new HashMap<UUID, CoreBoard>();
    private BukkitTask task;

    public void start(JavaPlugin plugin) {
        // CoreBoard no crea tareas: actualizamos todos los tableros cada tick.
        this.task = plugin.getServer().getScheduler().runTaskTimer(plugin, () -> {
            for (CoreBoard board : boards.values()) {
                board.update();
            }
        }, 0L, 1L);
    }

    public void apply(Player player) {
        CoreBoard board = new CoreBoard(player,
                Arrays.asList("&6&lMI SERVIDOR", "&e&lMI SERVIDOR"), 10);
        board.addLine(" ");
        board.addLine("&7Jugador: &f<player>");
        board.addLine(Arrays.asList("&aplay.miservidor.net", "&bplay.miservidor.net"), 20);
        board.show();
        CoreBoard old = boards.put(player.getUniqueId(), board);
        if (old != null) {
            old.destroy();
        }
    }

    public void remove(Player player) {
        CoreBoard board = boards.remove(player.getUniqueId());
        if (board != null) {
            board.destroy();
        }
    }

    public void stop() {
        if (task != null) {
            task.cancel();
        }
        for (CoreBoard board : boards.values()) {
            board.destroy();
        }
        boards.clear();
    }
}
```

SuperLobbyDeluxe construye cada tablero directamente desde `board.yml`:

```java
CoreBoard board = new CoreBoard(p, plugin.configBoard.getStringList("settings-title"),
        plugin.configBoard.getInt("settings-update-title"));
board.setupLines(plugin.configBoard.getConfigurationSection("board"));
board.show();
```

## `CoreBoardLine`

Cada línea está respaldada por un `Team` y divide el texto entre `prefix` y `suffix` sin
cortar códigos de color (`§x`) ni secuencias **HEX** (`§x§R§R§G§G§B§B`, 14 caracteres).

| Miembro | Descripción |
| :--- | :--- |
| `static final int MODERN_MAX_PART_LENGTH = 64` | Límite por parte en 1.13 – 26.4+. |
| `static final int LEGACY_MAX_PART_LENGTH = 16` | Límite por parte en versiones anteriores a 1.13. |
| `CoreBoardLine(Player, Team, String)` · `(Player, Team, List<String>, int)` · `(UUID, Team, List<String>, int)` | Constructores (normalmente se crean vía `CoreBoard#addLine`). |
| `void update()` | Avanza el contador y cambia de frame cuando corresponde. |
| `void forceUpdate()` | Pasa al siguiente frame inmediatamente. |
| `void setText(String rawText)` | Aplica un texto concreto (con variables y colores). |
| `static int getDefaultMaxPartLength()` | 64 o 16 según la versión. |
| `static String[] splitPrefixSuffix(String text, int maxPartLength)` | División segura del texto. |

```java
CoreBoardLine coins = board.addLine("&aCoins: &f0");
if (coins != null) {
    coins.setText("&aCoins: &f" + 250);
}
```
