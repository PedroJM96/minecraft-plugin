---
title: Multi-Version Compatibility
description: CoreParticleCompat, CoreSkullCompat, CoreSoundCompat, CoreEventCompat, CoreMenu, CorePotionCompat, CoreFirework, and CoreMaterial.
---

CoreLibBukkit `2.1.4` provides version-safe helpers covering **Spigot / Paper `1.8.8 – 26.4+`**
without fragile NMS reflection or abandoned third-party libraries.

## `CoreParticleCompat`

`com.pedrojm96.core.effect.CoreParticleCompat` is the unified particle engine for
**`1.8.8 – 26.4+`**—completely replacing `xyz.xenondevs:particle`.

- Bidirectional legacy ↔ modern (`1.20.5+`) particle name aliases plus reverse aliases from `org.bukkit.Effect`.
- Isolates `org.bukkit.Particle` inside `ModernParticleBridge` so `1.8.8` servers never throw `NoClassDefFoundError`.
- Supports `Color` / `DustOptions` via public reflection on `1.9+` and falls back to `World#playEffect` / `Player#playEffect` on `1.8.8`.

| Method | Description |
| :--- | :--- |
| `static boolean exists(String particleName)` | Returns `true` if the particle resolves on the current server. |
| `static boolean spawn(Location, String, int count)` | Spawns particles at a location with zero offset/extra. |
| `static boolean spawn(Location, String, int count, double offX, double offY, double offZ, double extra)` | Spawns particles with offsets and speed/extra. |
| `static boolean spawn(Location, String, int count, double offX, double offY, double offZ, double extra, Color, float dustSize)` | Spawns colored dust/redstone particles when supported. |
| `static boolean spawn(Player, Location, String, int count, double offX, double offY, double offZ, double extra[, Color, float])` | Sends particles to a single player. |
| `static int playCircle(Plugin, Location center, double radius, int points, String particle[, long periodTicks[, Color, float]])` | Starts a repeating particle ring task and returns its task ID. |
| `static void cancel(int taskId)` | Cancels a single particle ring task. |
| `static void cancelAll()` | Cancels all active particle tasks (call in `onDisable()`). |

:::note[Deprecated adapters]
`CoreParticleEffect` and `CoreBlockParticles` are now **`@Deprecated`** adapters that
delegate directly to `CoreParticleCompat`. Migrate new code to `CoreParticleCompat`.
:::

```java
import org.bukkit.Color;
import org.bukkit.Location;
import org.bukkit.plugin.Plugin;

import com.pedrojm96.core.effect.CoreParticleCompat;

public final class ParticleExample {
    public static int startPortalRing(Plugin plugin, Location center) {
        CoreParticleCompat.spawn(center, "REDSTONE", 8, 0.2, 0.2, 0.2, 0.0, Color.AQUA, 1.0F);
        return CoreParticleCompat.playCircle(plugin, center, 2.0, 10, "PORTAL");
    }

    public static void stop(int taskId) {
        CoreParticleCompat.cancel(taskId);
        // Or cancel every active task in onDisable():
        CoreParticleCompat.cancelAll();
    }
}
```

## `CoreSkullCompat` & `CoreItemMaker`

`com.pedrojm96.core.inventory.CoreSkullCompat` and `CoreItemMaker` render custom player
heads using Bukkit's modern **`PlayerProfile`** API (`1.18.1+ – 26.4`) with tiered legacy
fallback (`setOwningPlayer` → `setOwner` / `GameProfile`).

Supported skin values: `url:<address>`, `textures:<Base64>`, `base64:<Base64>`, player name,
or player UUID.

| Method | Description |
| :--- | :--- |
| `static ItemStack CoreSkullCompat.createBaseSkull()` | Creates a version-safe blank player head (`PLAYER_HEAD` / `SKULL_ITEM:3`). |
| `static ItemStack CoreSkullCompat.createSkull(String skin)` | Creates a head item with the given skin. |
| `static ItemStack CoreSkullCompat.createSkull(String skin, CorePlugin plugin)` | Same with logging via `CorePlugin`. |
| `static ItemStack CoreSkullCompat.createSkull(String skin, CoreLog log)` | Same with logging via `CoreLog`. |
| `static boolean CoreSkullCompat.applyPlayerSkin(SkullMeta meta, String skin[, CoreLog log])` | Applies a skin onto an existing `SkullMeta`. |
| `static boolean CoreItemMaker.applySkullTexture(SkullMeta meta, String value, String signature, boolean isDirectUrl, CoreLog log)` | Public texture helper using `PlayerProfile` on `1.18.1+` with `GameProfile` fallback on `<1.18.1`. |

```java
import org.bukkit.inventory.ItemStack;
import org.bukkit.inventory.meta.SkullMeta;

import com.pedrojm96.core.CorePlugin;
import com.pedrojm96.core.inventory.CoreItemMaker;
import com.pedrojm96.core.inventory.CoreSkullCompat;

public final class SkullExample {
    public static ItemStack createHead(String skin, CorePlugin plugin) {
        return CoreSkullCompat.createSkull(skin, plugin);
    }

    public static void applyUrlTexture(SkullMeta meta, String url, CorePlugin plugin) {
        CoreItemMaker.applySkullTexture(meta, url, null, true, plugin.getLog());
    }
}
```

## `CoreSoundCompat`

`com.pedrojm96.core.effect.CoreSoundCompat` resolves `Sound` safely across **`1.8 – 26.4`**.
On **`1.21.3+`** it queries **`Registry.SOUNDS`** strictly and avoids `Sound.valueOf(...)`,
while mapping legacy aliases (`1.8` / `1.9–1.12` → modern).

| Method | Description |
| :--- | :--- |
| `static Sound resolve(String name)` | Resolves a modern or legacy sound name (`null` if missing). |
| `static Sound resolve(String... names)` | Returns the first sound that exists. |
| `static boolean exists(String name)` | `true` if the sound can be resolved. |
| `static Sound random()` / `random(Random)` | Picks a random sound from the registry. |

```java
import org.bukkit.Sound;
import org.bukkit.entity.Player;

import com.pedrojm96.core.effect.CoreSoundCompat;

public final class SoundExample {
    public static void playPling(Player player) {
        Sound sound = CoreSoundCompat.resolve("BLOCK_NOTE_BLOCK_PLING", "NOTE_PLING");
        if (sound != null) {
            player.playSound(player.getLocation(), sound, 1.0F, 1.0F);
        }
    }
}
```

## `CoreEventCompat`

`com.pedrojm96.core.CoreEventCompat` provides safe event checks across **`1.8.8 – 26.4+`**,
isolating `org.bukkit.inventory.EquipmentSlot` inside `OffHandBridge` to prevent
`NoClassDefFoundError` on `1.8.8`.

| Method | Description |
| :--- | :--- |
| `static boolean isOffHand(PlayerInteractEvent event)` | Returns `true` if the interact event fired for the off-hand (`false` on `1.8.8`). |
| `static boolean isOffHand(PlayerInteractEntityEvent event)` | Same for entity interactions. |
| `static boolean isTopInventoryClick(InventoryClickEvent event)` | Returns `true` when the player clicked inside the top inventory rather than their own. |

```java
import org.bukkit.event.EventHandler;
import org.bukkit.event.Listener;
import org.bukkit.event.inventory.InventoryClickEvent;
import org.bukkit.event.player.PlayerInteractEvent;

import com.pedrojm96.core.CoreEventCompat;

public final class SafeEventsListener implements Listener {
    @EventHandler
    public void onInteract(PlayerInteractEvent event) {
        if (CoreEventCompat.isOffHand(event)) {
            return;
        }
        // Handle main-hand interaction
    }

    @EventHandler
    public void onClick(InventoryClickEvent event) {
        if (!CoreEventCompat.isTopInventoryClick(event)) {
            return;
        }
        // Handle GUI menu click
    }
}
```

## `CoreMenu` Fixes

`com.pedrojm96.core.inventory.menu.CoreMenu` includes two important cross-version fixes in
CoreLibBukkit `2.1.4`:

- **`setSound(String)`:** now resolves sounds safely via `CoreSoundCompat.resolve(...)` instead of failing on legacy or modern enum names (and accepts `null`/empty strings safely).
- **Glass pane material names:** fixed mapping to **`GREEN_STAINED_GLASS_PANE`** (color `13`) and **`LIGHT_BLUE_STAINED_GLASS_PANE`** (color `3`).

## Additional Helpers

### `CorePotionCompat`

`com.pedrojm96.core.effect.CorePotionCompat` resolves `PotionEffectType` via
`Registry.EFFECT` on `1.21.3+` (with legacy aliases such as `INCREASE_DAMAGE` → `strength`,
`SLOW` → `slowness`, `JUMP` → `jump_boost`):

| Method | Description |
| :--- | :--- |
| `static PotionEffectType resolve(String name)` | Legacy name, modern name, or `namespace:key` (`null` if missing). |

### `CoreFirework`

`com.pedrojm96.core.effect.CoreFirework` spawns fireworks without state:

| Method | Description |
| :--- | :--- |
| `static Firework spawnRandom(Location)` | Spawns a firework with random type, colors, flicker, trail, and power. |
| `static Firework spawn(Location, String typeName)` | Spawns a firework by type name (`"random"` or invalid → random). |
| `static Firework spawn(Location, Type, Color primary, Color fade, boolean flicker, boolean trail, int power)` | Full control over the firework effect. |

### `CoreMaterial`

`com.pedrojm96.core.CoreMaterial` resolves legacy and modern materials (applying aliases
only when `Material.matchMaterial(...)` / `valueOf(...)` return `null`):

| Method | Description |
| :--- | :--- |
| `static Material matchMaterial(String name)` | Accepts `minecraft:` prefix; returns `null` if unknown. |
| `static Material getMaterial(String name)` / `(String... names)` | Returns the first valid material or `Material.AIR`. |
| `static Material getMaterial(int id)` | Legacy numeric ID lookup. |
| `static boolean isButton/isTrapdoor/isDoor/isFenceGate/isFarmland(Material)` | `org.bukkit.Tag` detection with legacy fallback. |
| `static void setDamage(ItemStack, int)` | Cross-version durability helper. |
| `static ItemStack createItem(String name, List<String> lore, String material, int data)` | Creates an item with `&`-colored name and lore. |
