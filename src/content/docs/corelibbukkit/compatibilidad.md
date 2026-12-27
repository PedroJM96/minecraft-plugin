---
title: Utilidades de compatibilidad
description: CoreSoundCompat, CorePotionCompat, CoreFirework, CoreMaterial y CoreUtils.
---

Clases estáticas que abstraen las diferencias de API entre Spigot/Paper **1.8** y **26.4+**.

## `CoreSoundCompat`

`com.pedrojm96.core.effect.CoreSoundCompat` resuelve un `Sound` a partir de su nombre. En
**1.21.3+** usa estrictamente `Registry.SOUNDS` (sin `Sound.valueOf`) y traduce alias legacy
(1.8 / 1.9–1.12 → moderno). Devuelve `null` si no encuentra el sonido.

| Método | Descripción |
| :--- | :--- |
| `static Sound resolve(String name)` | Resuelve un nombre (moderno o legacy). |
| `static Sound resolve(String... names)` | Devuelve el primero que exista. |
| `static boolean exists(String name)` | `true` si el nombre se puede resolver. |
| `static Sound random()` / `random(Random)` | Sonido aleatorio del registro. |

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

`com.pedrojm96.core.effect.CorePotionCompat` resuelve un `PotionEffectType`. En **1.21.3+**
usa `Registry.EFFECT` (accedido por reflexión) y mapea alias legacy:
`INCREASE_DAMAGE` → `strength`, `SLOW` → `slowness`, `FAST_DIGGING` → `haste`,
`SLOW_DIGGING` → `mining_fatigue`, `HEAL` → `instant_health`, `HARM` → `instant_damage`,
`JUMP` → `jump_boost`, `CONFUSION` → `nausea`, `DAMAGE_RESISTANCE` → `resistance`.

| Método | Descripción |
| :--- | :--- |
| `static PotionEffectType resolve(String name)` | Nombre legacy, moderno o `namespace:clave`. `null` si no existe. |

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

`com.pedrojm96.core.effect.CoreFirework` genera fuegos artificiales sin estado. Todos los
métodos devuelven el `Firework` creado (o `null` si la ubicación o su mundo son `null`).

| Método | Descripción |
| :--- | :--- |
| `static Firework spawnRandom(Location location)` | Tipo, colores, parpadeo, estela y potencia aleatorios. |
| `static Firework spawn(Location location, String typeName)` | Tipo por nombre (`"random"` o inválido → aleatorio). |
| `static Firework spawn(Location location, Type type)` | Tipo fijo, resto aleatorio. |
| `static Firework spawn(Location location, Type type, Color primary, Color fade, boolean flicker, boolean trail, int power)` | Control total. |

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

`com.pedrojm96.core.CoreMaterial` resuelve materiales legacy y modernos. Los alias legacy
solo se aplican cuando `Material.matchMaterial(...)` / `valueOf(...)` devuelven `null`
(`SIGN` → `OAK_SIGN`, `GRASS` → `GRASS_BLOCK`, `WATCH` → `CLOCK`,
`WORKBENCH` → `CRAFTING_TABLE`, `WOOD_DOOR` → `OAK_DOOR`).

| Método | Descripción |
| :--- | :--- |
| `static Material matchMaterial(String name)` | Acepta prefijo `minecraft:`. `null` si no hay equivalencia. |
| `static Material getMaterial(String name)` | Igual, pero devuelve `Material.AIR` si no existe. |
| `static Material getMaterial(String... names)` | Primer material válido o `AIR`. |
| `static Material getMaterial(int id)` | Por ID numérico legacy (tabla pre/post 1.13). |
| `static boolean isButton/isTrapdoor/isDoor/isFenceGate/isFarmland(Material)` | Detección por `org.bukkit.Tag` con fallback legacy. |
| `static boolean isMaterial(Material material, String... names)` | Compara con varios nombres. |
| `static void setDamage(ItemStack item, int damage)` | Durabilidad compatible entre versiones. |
| `static ItemStack createItem(String name, List<String> lore, String material, int data)` | Ítem con nombre y lore coloreados (`&`). |

```java
import java.util.Arrays;

import org.bukkit.Material;
import org.bukkit.block.Block;
import org.bukkit.inventory.ItemStack;

import com.pedrojm96.core.CoreMaterial;

public final class MaterialExample {
    public static ItemStack menuItem() {
        return CoreMaterial.createItem("&6Menú", Arrays.asList("&7Click derecho"), "OAK_SIGN", 0);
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

`com.pedrojm96.core.CoreUtils` agrupa utilidades multiversión. Métodos estáticos destacados:

| Método | Descripción |
| :--- | :--- |
| `static boolean isint(String)` / `isdouble(String)` | Validación numérica. |
| `static int toint(String s, int error)` | Convierte a `int` con valor por defecto. |
| `static String formatime(long segundos)` / `formatimeClear(long)` | Formatea una duración. |
| `static double getMaxHealth(Player)` | Vida máxima compatible (atributo en 1.9+). |
| `static boolean isInRadius(Location center, Location target, double radius)` | Comprobación cúbica en el mismo mundo. |
| `static boolean setGameRule(World world, String ruleName, boolean value)` | GameRule booleana por reflexión (1.8 – 26.4+). |
| `static ArrayList<Location> getCircleLocation(Location center, double radius, int amount)` | Puntos en círculo. |
| `static String getTitleInventory(InventoryEvent)` | Título del inventario sin depender de `InventoryView`. |
| `static String[] getTextureFromMojang(String name, CoreLog log)` | Textura de skin con caché y timeout de 5000 ms. |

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
`getItemInHand(Player)` y `setItemInHand(ItemStack, Player)` son métodos **de instancia**
(no estáticos): requieren `new CoreUtils()`.
:::
