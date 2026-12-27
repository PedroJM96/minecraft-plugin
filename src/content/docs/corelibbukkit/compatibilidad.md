---
title: Compatibility Utilities
description: CoreSoundCompat, CorePotionCompat, CoreFirework, CoreMaterial, and CoreUtils.
---

Static utility classes that abstract API differences between Spigot/Paper **1.8** and **26.4+**.

## `CoreSoundCompat`

`com.pedrojm96.core.effect.CoreSoundCompat` resolves a `Sound` from its name. On
**1.21.3+** it strictly uses `Registry.SOUNDS` (no `Sound.valueOf`) and translates legacy aliases
(1.8 / 1.9–1.12 → modern). Returns `null` if the sound cannot be found.

| Method | Description |
| :--- | :--- |
| `static Sound resolve(String name)` | Resolves a sound name (modern or legacy). |
| `static Sound resolve(String... names)` | Returns the first matching sound. |
| `static boolean exists(String name)` | `true` if the name can be resolved. |
| `static Sound random()` / `random(Random)` | Random sound from the registry. |

```java
import org.bukkit.Sound;
import org.bukkit.entity.Player;

import com.pedrojm96.core.effect.CoreSoundCompat;

public final class SoundExample {
    public static void playPling(Player player) {
        Sound pling = CoreSoundCompat.resolve("BLOCK_NOTE_BLOCK_PLING", "NOTE_PLING");
        if (pling != null) {
            player.playSound(player.getLocation(), pling, 1.0F, 1.0F);
        }
    }
}
```

## `CorePotionCompat`

`com.pedrojm96.core.effect.CorePotionCompat` resolves a `PotionEffectType`. On **1.21.3+**
it uses `Registry.EFFECT` (accessed via reflection) and maps legacy aliases:
`INCREASE_DAMAGE` → `strength`, `SLOW` → `slowness`, `FAST_DIGGING` → `haste`,
`SLOW_DIGGING` → `mining_fatigue`, `HEAL` → `instant_health`, `HARM` → `instant_damage`,
`JUMP` → `jump_boost`, `CONFUSION` → `nausea`, `DAMAGE_RESISTANCE` → `resistance`.

| Method | Description |
| :--- | :--- |
| `static PotionEffectType resolve(String name)` | Legacy name, modern name, or `namespace:key`. `null` if not found. |

```java
import org.bukkit.entity.Player;
import org.bukkit.potion.PotionEffect;
import org.bukkit.potion.PotionEffectType;

import com.pedrojm96.core.effect.CorePotionCompat;

public final class PotionExample {
    public static void giveStrength(Player player) {
        PotionEffectType strength = CorePotionCompat.resolve("INCREASE_DAMAGE");
        if (strength != null) {
            player.addPotionEffect(new PotionEffect(strength, 20 * 15, 0));
        }
    }
}
```

## `CoreFirework`

`com.pedrojm96.core.effect.CoreFirework` is a stateless helper for spawning fireworks. All
methods return the spawned `Firework` (or `null` if the location or its world is `null`).

| Method | Description |
| :--- | :--- |
| `static Firework spawnRandom(Location location)` | Random type, colors, flicker, trail, and power. |
| `static Firework spawn(Location location, String typeName)` | Type by name (`"random"` or invalid → random). |
| `static Firework spawn(Location location, Type type)` | Fixed type, random remaining properties. |
| `static Firework spawn(Location location, Type type, Color primary, Color fade, boolean flicker, boolean trail, int power)` | Full control. |

```java
import org.bukkit.Color;
import org.bukkit.FireworkEffect;
import org.bukkit.Location;

import com.pedrojm96.core.effect.CoreFirework;

public final class FireworkExample {
    public static void celebrate(Location location) {
        CoreFirework.spawnRandom(location);
        CoreFirework.spawn(location, "BALL_LARGE");
        CoreFirework.spawn(location, FireworkEffect.Type.STAR, Color.AQUA, Color.WHITE, true, true, 1);
    }
}
```

## `CoreMaterial`

`com.pedrojm96.core.CoreMaterial` resolves legacy and modern materials. Legacy aliases are
only applied when `Material.matchMaterial(...)` / `valueOf(...)` return `null`
(`SIGN` → `OAK_SIGN`, `GRASS` → `GRASS_BLOCK`, `WATCH` → `CLOCK`,
`WORKBENCH` → `CRAFTING_TABLE`, `WOOD_DOOR` → `OAK_DOOR`).

| Method | Description |
| :--- | :--- |
| `static Material matchMaterial(String name)` | Accepts `minecraft:` prefix. `null` if no match exists. |
| `static Material getMaterial(String name)` | Same, but returns `Material.AIR` if not found. |
| `static Material getMaterial(String... names)` | First valid material or `AIR`. |
| `static Material getMaterial(int id)` | By legacy numeric ID (pre/post-1.13 table). |
| `static boolean isButton/isTrapdoor/isDoor/isFenceGate/isFarmland(Material)` | Detection via `org.bukkit.Tag` with legacy fallback. |
| `static boolean isMaterial(Material material, String... names)` | Matches against multiple names. |
| `static void setDamage(ItemStack item, int damage)` | Cross-version durability helper. |
| `static ItemStack createItem(String name, List<String> lore, String material, int data)` | Item with `&`-colored name and lore. |

```java
import java.util.Arrays;

import org.bukkit.Material;
import org.bukkit.block.Block;
import org.bukkit.inventory.ItemStack;

import com.pedrojm96.core.CoreMaterial;

public final class MaterialExample {
    public static ItemStack menuItem() {
        return CoreMaterial.createItem("&6Menu", Arrays.asList("&7Right click"), "OAK_SIGN", 0);
    }

    public static Material pressurePlate() {
        return CoreMaterial.getMaterial("LIGHT_WEIGHTED_PRESSURE_PLATE", "GOLD_PLATE");
    }

    public static boolean isDoor(Block block) {
        return CoreMaterial.isDoor(block.getType());
    }
}
```

## `CoreUtils`

`com.pedrojm96.core.CoreUtils` provides multi-version helpers. Key static methods:

| Method | Description |
| :--- | :--- |
| `static boolean isint(String)` / `isdouble(String)` | Numeric validation. |
| `static int toint(String s, int error)` | Parses `int` with a fallback value. |
| `static String formatime(long seconds)` / `formatimeClear(long)` | Formats a duration. |
| `static double getMaxHealth(Player)` | Cross-version max health (attribute on 1.9+). |
| `static boolean isInRadius(Location center, Location target, double radius)` | Cubic distance check in the same world. |
| `static boolean setGameRule(World world, String ruleName, boolean value)` | Reflective boolean GameRule setter (1.8 – 26.4+). |
| `static ArrayList<Location> getCircleLocation(Location center, double radius, int amount)` | Points along a circle. |
| `static String getTitleInventory(InventoryEvent)` | Inventory title without depending directly on `InventoryView`. |
| `static String[] getTextureFromMojang(String name, CoreLog log)` | Cached skin texture lookup with 5000 ms HTTP timeout. |

```java
import org.bukkit.Location;
import org.bukkit.World;
import org.bukkit.entity.Player;

import com.pedrojm96.core.CoreUtils;

public final class UtilsExample {
    public static void setup(World lobby) {
        CoreUtils.setGameRule(lobby, "doDaylightCycle", false);
        CoreUtils.setGameRule(lobby, "announceAdvancements", false);
    }

    public static boolean nearSpawn(Player player, Location spawn, String radiusArg) {
        int radius = CoreUtils.toint(radiusArg, 0);
        return CoreUtils.isInRadius(spawn, player.getLocation(), radius);
    }
}
```

:::caution
`getItemInHand(Player)` and `setItemInHand(ItemStack, Player)` are **instance** methods
(not static): they require `new CoreUtils()`.
:::
