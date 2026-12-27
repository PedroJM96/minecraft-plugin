---
title: Tab-Complete
description: Tab-complete filtering with CoreTabBlocker and CoreLegacyTabBlocker, without ProtocolLib.
---

CoreLibBukkit blocks or filters command tab-completion **without ProtocolLib** and without
reading YAML files (configuration is passed programmatically).

| Class | Versions | Mechanism |
| :--- | :--- | :--- |
| `CoreTabBlocker` | 1.8 – 26.4+ (facade) | Automatically selects the mechanism based on `CoreVersion`. |
| ↳ modern mode | 1.13 – 26.4+ | `PlayerCommandSendEvent` + `TabCompleteEvent` and `Player#updateCommands()`. |
| ↳ `CoreLegacyTabBlocker` | 1.8 – 1.12.2 | Netty interceptor (`ChannelDuplexHandler`) for `PacketPlayInTabComplete`. |

## `CoreTabBlocker`

`com.pedrojm96.core.command.CoreTabBlocker` is the class you should use directly.

### Constructors

```java
CoreTabBlocker(CorePlugin plugin, boolean enabled, String bypassPermission,
               boolean whitelistMode, Collection<String> commands)
CoreTabBlocker(Plugin plugin, boolean enabled, String bypassPermission,
               boolean whitelistMode, Collection<String> commands)
CoreTabBlocker(Plugin plugin, CoreLog log, boolean enabled, String bypassPermission,
               boolean whitelistMode, Collection<String> commands)
```

- `bypassPermission`: bypass permission node; if `null` or empty, only OPs bypass.
- `whitelistMode`: `true` = only allow listed commands; `false` = block listed commands.
- `commands`: normalized automatically (leading `/` removed, lowercased, `plugin:` prefix stripped).

### Methods

| Method | Description |
| :--- | :--- |
| `void enable()` | Registers the listener (without duplicating) and applies config to online players. |
| `void disable()` | Unregisters the listener; on legacy removes all Netty handlers. |
| `void updateConfig(boolean enabled, String bypassPermission, boolean whitelistMode, Collection<String> commands)` | Hot-reloads configuration. |
| `void reload(...)` | Alias of `updateConfig` with the same parameters. |
| `boolean isEnabled()` | Active and enabled by configuration. |
| `boolean isModernMode()` | `true` on 1.13+; `false` when using legacy Netty. |
| `boolean hasBypass(Player)` | OP or has the bypass permission. |
| `boolean shouldBlockCommand(String)` / `shouldBlockTabInput(String)` | Evaluates a command or input buffer against the current config. |
| `static String normalizeCommand(String)` | `"/Bukkit:PL arg"` → `"pl"`. |

### Example

```java
import java.util.Arrays;
import java.util.List;

import org.bukkit.plugin.java.JavaPlugin;

import com.pedrojm96.core.command.CoreTabBlocker;

public final class MyPlugin extends JavaPlugin {

    private CoreTabBlocker tabBlocker;

    @Override
    public void onEnable() {
        List<String> whitelist = Arrays.asList("/spawn", "/menu", "/tpa");
        this.tabBlocker = new CoreTabBlocker(this, true, "myplugin.tab.bypass", true, whitelist);
        this.tabBlocker.enable();
    }

    public void reloadTab(boolean enabled, List<String> whitelist) {
        this.tabBlocker.updateConfig(enabled, "myplugin.tab.bypass", true, whitelist);
    }

    @Override
    public void onDisable() {
        if (this.tabBlocker != null) {
            this.tabBlocker.disable();
            this.tabBlocker = null;
        }
    }
}
```

SuperLobbyDeluxe initializes it from `config.yml` like this:

```java
this.tabBlocker = new CoreTabBlocker(
        this.loader,
        config.getBoolean("disable-tab-complete.enable"),
        config.getString("disable-tab-complete.bypass"),
        true,
        config.getStringList("disable-tab-complete.whitelist"));
this.tabBlocker.enable();
```

## `CoreLegacyTabBlocker`

`com.pedrojm96.core.command.CoreLegacyTabBlocker` is the low-level interceptor for
Spigot **1.8 – 1.12.2** (`v1_8_R1` – `v1_12_R1`). `CoreTabBlocker` manages it automatically
(injecting on `PlayerJoinEvent`, uninjecting on `PlayerQuitEvent`), so you only need it directly
for custom use cases. On 1.13+ it is a **safe no-op**.

| Member | Description |
| :--- | :--- |
| `CoreLegacyTabBlocker(CorePlugin)` · `(Plugin, CoreLog)` · `(String pluginName, CoreLog)` | Handler name is `corelib_tab_blocker_<plugin>`. |
| `static boolean isSupported()` | `true` only on 1.8 – 1.12.2. |
| `String getHandlerName()` | Netty pipeline handler name. |
| `void inject(Player, Predicate<String> shouldBlock)` | If the predicate returns `true` for the requested text, the packet is dropped. |
| `void uninject(Player)` · `uninject(UUID)` | Removes the handler for a player. |
| `void uninjectAll()` | Removes all handlers (call in `onDisable()`). |

```java
import org.bukkit.entity.Player;
import org.bukkit.event.EventHandler;
import org.bukkit.event.Listener;
import org.bukkit.event.player.PlayerJoinEvent;
import org.bukkit.event.player.PlayerQuitEvent;
import org.bukkit.plugin.Plugin;

import com.pedrojm96.core.command.CoreLegacyTabBlocker;

public final class LegacyTabListener implements Listener {

    private final CoreLegacyTabBlocker blocker;

    public LegacyTabListener(Plugin plugin) {
        this.blocker = new CoreLegacyTabBlocker(plugin, null);
    }

    @EventHandler
    public void onJoin(PlayerJoinEvent event) {
        Player player = event.getPlayer();
        if (CoreLegacyTabBlocker.isSupported() && !player.isOp()) {
            blocker.inject(player, text -> text.startsWith("/"));
        }
    }

    @EventHandler
    public void onQuit(PlayerQuitEvent event) {
        blocker.uninject(event.getPlayer());
    }

    public void shutdown() {
        blocker.uninjectAll();
    }
}
```
