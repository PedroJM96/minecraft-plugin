---
title: Scoreboard (CoreBoard)
description: Animated sidebar scoreboards with CoreBoard and CoreBoardLine.
---

`com.pedrojm96.core.scoreboard.CoreBoard` is a sidebar scoreboard engine **decoupled from YAML**
and **without internal tasks**: you control when `update()` is called (typically every tick).
It only stores the player's `UUID` (no strong references to `Player`).

It creates the objective using `Criteria.DUMMY` on 1.19.2 – 26.4+ (via reflection) and falls
back to `registerNewObjective(name, "dummy", displayName)` (1.13 – 1.19.1) and
`registerNewObjective(name, "dummy")` (1.8 – 1.12.2).

## `CoreBoard`

### Constructors

```java
CoreBoard(Player player, String title)
CoreBoard(Player player, List<String> titleFrames, int titleInterval)
CoreBoard(Player player, List<String> titleFrames, int titleInterval, ConfigurationSection linesSection)
CoreBoard(Player player, List<String> titleFrames, int titleInterval, List<String> staticLines)
```

`titleFrames` are the title animation frames and `titleInterval` is the number of `update()`
calls between frames. Lines are added top-to-bottom (scores 15 → 1).

### Methods

| Method | Description |
| :--- | :--- |
| `void setupLines(ConfigurationSection section)` | Creates lines from `<key>.content` (list) and `<key>.update` (int) nodes. |
| `CoreBoardLine addLine(String staticLine)` | Adds a static line. |
| `CoreBoardLine addLine(List<String> content, int updateInterval)` | Adds an animated line. Returns `null` if full. |
| `void update()` | Advances lines and title according to their intervals. |
| `void updateTitle()` / `void updateLines()` | Updates only the title or only the lines. |
| `void show()` | Assigns the scoreboard to the player if online. |
| `void destroy()` | Cleans up teams/objective and restores the main scoreboard. |
| `UUID getPlayerUUID()` · `Scoreboard getScoreboard()` · `Objective getObjective()` | Accessors. |
| `List<CoreBoardLine> getLines()` · `boolean isDestroyed()` | State helpers. |

Titles and lines are processed through `CoreVariables.replace(...)` (built-in placeholders such as
`<player>`, `<displayname>`, `<world>`, `<online>`, `<prefix>`, `<suffix>`, `<rank>`, plus
PlaceholderAPI if enabled) and `&` color codes.

### Example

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
        // CoreBoard creates no tasks: update all boards every tick.
        this.task = plugin.getServer().getScheduler().runTaskTimer(plugin, () -> {
            for (CoreBoard board : boards.values()) {
                board.update();
            }
        }, 0L, 1L);
    }

    public void apply(Player player) {
        CoreBoard board = new CoreBoard(player,
                Arrays.asList("&6&lMY SERVER", "&e&lMY SERVER"), 10);
        board.addLine(" ");
        board.addLine("&7Player: &f<player>");
        board.addLine(Arrays.asList("&aplay.myserver.net", "&bplay.myserver.net"), 20);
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

SuperLobbyDeluxe builds each board directly from `board.yml`:

```java
CoreBoard board = new CoreBoard(p, plugin.configBoard.getStringList("settings-title"),
        plugin.configBoard.getInt("settings-update-title"));
board.setupLines(plugin.configBoard.getConfigurationSection("board"));
board.show();
```

## `CoreBoardLine`

Each line is backed by a `Team` and splits text across `prefix` and `suffix` without
breaking classic color codes (`§x`) or **HEX** sequences (`§x§R§R§G§G§B§B`, 14 characters).

| Member | Description |
| :--- | :--- |
| `static final int MODERN_MAX_PART_LENGTH = 64` | Part limit on 1.13 – 26.4+. |
| `static final int LEGACY_MAX_PART_LENGTH = 16` | Part limit on versions older than 1.13. |
| `CoreBoardLine(Player, Team, String)` · `(Player, Team, List<String>, int)` · `(UUID, Team, List<String>, int)` | Constructors (usually created via `CoreBoard#addLine`). |
| `void update()` | Advances the counter and switches frames when due. |
| `void forceUpdate()` | Advances to the next frame immediately. |
| `void setText(String rawText)` | Applies specific text (with variables and colors). |
| `static int getDefaultMaxPartLength()` | Returns 64 or 16 depending on server version. |
| `static String[] splitPrefixSuffix(String text, int maxPartLength)` | Safe text splitting. |

```java
CoreBoardLine coins = board.addLine("&aCoins: &f0");
if (coins != null) {
    coins.setText("&aCoins: &f" + 250);
}
```
