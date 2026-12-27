---
title: Tab-Complete
description: Bloqueo de tab-complete con CoreTabBlocker y CoreLegacyTabBlocker, sin ProtocolLib.
---

CoreLibBukkit bloquea o filtra el autocompletado de comandos **sin ProtocolLib** y sin leer
archivos YAML (la configuración se pasa por código).

| Clase | Versiones | Mecanismo |
| :--- | :--- | :--- |
| `CoreTabBlocker` | 1.8 – 26.4+ (fachada) | Elige automáticamente el mecanismo según `CoreVersion`. |
| ↳ modo moderno | 1.13 – 26.4+ | `PlayerCommandSendEvent` + `TabCompleteEvent` y `Player#updateCommands()`. |
| ↳ `CoreLegacyTabBlocker` | 1.8 – 1.12.2 | Interceptor Netty (`ChannelDuplexHandler`) para `PacketPlayInTabComplete`. |

## `CoreTabBlocker`

`com.pedrojm96.core.command.CoreTabBlocker` es la clase que debes usar normalmente.

### Constructores

```java
CoreTabBlocker(CorePlugin plugin, boolean enabled, String bypassPermission,
               boolean whitelistMode, Collection<String> commands)
CoreTabBlocker(Plugin plugin, boolean enabled, String bypassPermission,
               boolean whitelistMode, Collection<String> commands)
CoreTabBlocker(Plugin plugin, CoreLog log, boolean enabled, String bypassPermission,
               boolean whitelistMode, Collection<String> commands)
```

- `bypassPermission`: permiso de bypass; si es `null` o vacío, solo los OP tienen bypass.
- `whitelistMode`: `true` = solo se permiten los comandos de la lista; `false` = se bloquean los de la lista.
- `commands`: se normalizan (se quita `/`, se pasa a minúsculas y se elimina el prefijo `plugin:`).

### Métodos

| Método | Descripción |
| :--- | :--- |
| `void enable()` | Registra el listener (sin duplicarlo) y aplica la configuración a los jugadores conectados. |
| `void disable()` | Desregistra el listener; en legacy retira todos los handlers Netty. |
| `void updateConfig(boolean enabled, String bypassPermission, boolean whitelistMode, Collection<String> commands)` | Recarga en caliente. |
| `void reload(...)` | Alias de `updateConfig` con los mismos parámetros. |
| `boolean isEnabled()` | Activo y habilitado por configuración. |
| `boolean isModernMode()` | `true` en 1.13+; `false` si usa Netty legacy. |
| `boolean hasBypass(Player)` | OP o con el permiso de bypass. |
| `boolean shouldBlockCommand(String)` / `shouldBlockTabInput(String)` | Evalúan un comando o buffer según la configuración. |
| `static String normalizeCommand(String)` | `"/Bukkit:PL arg"` → `"pl"`. |

### Ejemplo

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

SuperLobbyDeluxe lo crea así a partir de `config.yml`:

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

`com.pedrojm96.core.command.CoreLegacyTabBlocker` es el interceptor de bajo nivel para
Spigot **1.8 – 1.12.2** (`v1_8_R1` – `v1_12_R1`). `CoreTabBlocker` lo gestiona
automáticamente (inyección en `PlayerJoinEvent`, retirada en `PlayerQuitEvent`), así que solo
necesitas usarlo directamente para casos avanzados. En 1.13+ es un **no-op seguro**.

| Miembro | Descripción |
| :--- | :--- |
| `CoreLegacyTabBlocker(CorePlugin)` · `(Plugin, CoreLog)` · `(String pluginName, CoreLog)` | El handler se llama `corelib_tab_blocker_<plugin>`. |
| `static boolean isSupported()` | `true` solo en 1.8 – 1.12.2. |
| `String getHandlerName()` | Nombre del handler en el pipeline de Netty. |
| `void inject(Player, Predicate<String> shouldBlock)` | Si el predicado devuelve `true` para el texto pedido, el paquete se descarta. |
| `void uninject(Player)` · `uninject(UUID)` | Retira el handler de un jugador. |
| `void uninjectAll()` | Retira todos los handlers (úsalo en `onDisable()`). |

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
