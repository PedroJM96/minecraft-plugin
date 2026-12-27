---
title: Compatibilidad Multi-Versión
description: CoreParticleCompat, CoreSkullCompat, CoreSoundCompat, CoreEventCompat, CoreMenu, CorePotionCompat, CoreFirework y CoreMaterial.
---

CoreLibBukkit `2.1.4` ofrece utilidades seguras para **Spigot / Paper `1.8.8 – 26.4+`**
sin reflexión NMS frágil ni librerías externas abandonadas.

## `CoreParticleCompat`

`com.pedrojm96.core.effect.CoreParticleCompat` unifica el sistema de partículas para
**`1.8.8 – 26.4+`** reemplazando por completo a `xyz.xenondevs:particle`.

- Alias bidireccionales legacy ↔ moderno (`1.20.5+`) y alias inversos desde `org.bukkit.Effect`.
- Aísla `org.bukkit.Particle` en `ModernParticleBridge` para evitar `NoClassDefFoundError` en `1.8.8`.
- Soporta `Color` / `DustOptions` por reflexión pública en `1.9+` y hace fallback a `World#playEffect` / `Player#playEffect` en `1.8.8`.

| Método | Descripción |
| :--- | :--- |
| `static boolean exists(String particleName)` | Devuelve `true` si la partícula existe en el servidor actual. |
| `static boolean spawn(Location, String, int count)` | Genera partículas en una ubicación sin offset ni velocidad extra. |
| `static boolean spawn(Location, String, int count, double offX, double offY, double offZ, double extra)` | Genera partículas con offsets y parámetro extra/velocidad. |
| `static boolean spawn(Location, String, int count, double offX, double offY, double offZ, double extra, Color, float dustSize)` | Genera partículas con color/polvo (`DustOptions`) si la versión lo soporta. |
| `static boolean spawn(Player, Location, String, int count, double offX, double offY, double offZ, double extra[, Color, float])` | Envía partículas a un único jugador. |
| `static int playCircle(Plugin, Location center, double radius, int points, String particle[, long periodTicks[, Color, float]])` | Inicia un anillo periódico de partículas y devuelve su ID de tarea. |
| `static void cancel(int taskId)` | Cancela una tarea de partículas concreta. |
| `static void cancelAll()` | Cancela todas las tareas activas (úsalo en `onDisable()`). |

:::note[Adaptadores obsoletos (`@Deprecated`)]
`CoreParticleEffect` y `CoreBlockParticles` son ahora adaptadores **`@Deprecated`** que
delegan directamente en `CoreParticleCompat`. Usa `CoreParticleCompat` en código nuevo.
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
        // O cancelar todas las tareas en onDisable():
        CoreParticleCompat.cancelAll();
    }
}
```

## `CoreSkullCompat` y `CoreItemMaker`

`com.pedrojm96.core.inventory.CoreSkullCompat` y `CoreItemMaker` renderizan cabezas
personalizadas usando la API moderna **`PlayerProfile`** (`1.18.1+ – 26.4`) con fallback
escalonado para versiones anteriores (`setOwningPlayer` → `setOwner` / `GameProfile`).

Formatos aceptados: `url:<dirección>`, `textures:<Base64>`, `base64:<Base64>`, nombre de
jugador o UUID.

| Método | Descripción |
| :--- | :--- |
| `static ItemStack CoreSkullCompat.createBaseSkull()` | Crea una cabeza base compatible (`PLAYER_HEAD` / `SKULL_ITEM:3`). |
| `static ItemStack CoreSkullCompat.createSkull(String skin)` | Crea una cabeza con la textura indicada. |
| `static ItemStack CoreSkullCompat.createSkull(String skin, CorePlugin plugin)` | Igual, registrando logs vía `CorePlugin`. |
| `static ItemStack CoreSkullCompat.createSkull(String skin, CoreLog log)` | Igual, registrando logs vía `CoreLog`. |
| `static boolean CoreSkullCompat.applyPlayerSkin(SkullMeta meta, String skin[, CoreLog log])` | Aplica la skin a un `SkullMeta` existente. |
| `static boolean CoreItemMaker.applySkullTexture(SkullMeta meta, String value, String signature, boolean isDirectUrl, CoreLog log)` | Helper público con `PlayerProfile` en `1.18.1+` y fallback `GameProfile` en `<1.18.1`. |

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

`com.pedrojm96.core.effect.CoreSoundCompat` resuelve sonidos de forma segura en
**`1.8 – 26.4`**. En **`1.21.3+`** consulta estrictamente **`Registry.SOUNDS`** evitando
`Sound.valueOf(...)`, y traduce alias legacy (`1.8` / `1.9–1.12` → moderno).

| Método | Descripción |
| :--- | :--- |
| `static Sound resolve(String name)` | Resuelve un nombre moderno o legacy (`null` si no existe). |
| `static Sound resolve(String... names)` | Devuelve el primer sonido que exista. |
| `static boolean exists(String name)` | `true` si el sonido puede resolverse. |
| `static Sound random()` / `random(Random)` | Sonido aleatorio del registro. |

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

`com.pedrojm96.core.CoreEventCompat` ofrece comprobaciones de eventos seguras en
**`1.8.8 – 26.4+`**, aislando `org.bukkit.inventory.EquipmentSlot` en `OffHandBridge` para
evitar `NoClassDefFoundError` en `1.8.8`.

| Método | Descripción |
| :--- | :--- |
| `static boolean isOffHand(PlayerInteractEvent event)` | Devuelve `true` si el evento corresponde a la mano secundaria (`false` en `1.8.8`). |
| `static boolean isOffHand(PlayerInteractEntityEvent event)` | Igual para interacciones con entidades. |
| `static boolean isTopInventoryClick(InventoryClickEvent event)` | Devuelve `true` cuando el clic ocurrió en el inventario superior (menú GUI) y no en el del jugador. |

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
        // Manejar interacción de mano principal
    }

    @EventHandler
    public void onClick(InventoryClickEvent event) {
        if (!CoreEventCompat.isTopInventoryClick(event)) {
            return;
        }
        // Manejar clic en el menú GUI
    }
}
```

## Correcciones en `CoreMenu`

`com.pedrojm96.core.inventory.menu.CoreMenu` incluye dos correcciones importantes en
CoreLibBukkit `2.1.4`:

- **`setSound(String)`:** ahora resuelve sonidos de forma segura mediante `CoreSoundCompat.resolve(...)` en lugar de fallar con nombres legacy/modernos (y acepta `null` o cadenas vacías).
- **Materiales de cristal decorativo:** corregidos a **`GREEN_STAINED_GLASS_PANE`** (color `13`) y **`LIGHT_BLUE_STAINED_GLASS_PANE`** (color `3`).

## Helpers adicionales

### `CorePotionCompat`

`com.pedrojm96.core.effect.CorePotionCompat` resuelve `PotionEffectType` mediante
`Registry.EFFECT` en `1.21.3+` (con alias legacy como `INCREASE_DAMAGE` → `strength`,
`SLOW` → `slowness`, `JUMP` → `jump_boost`):

| Método | Descripción |
| :--- | :--- |
| `static PotionEffectType resolve(String name)` | Nombre legacy, moderno o `namespace:clave` (`null` si no existe). |

### `CoreFirework`

`com.pedrojm96.core.effect.CoreFirework` genera fuegos artificiales sin estado:

| Método | Descripción |
| :--- | :--- |
| `static Firework spawnRandom(Location)` | Tipo, colores, parpadeo, estela y potencia aleatorios. |
| `static Firework spawn(Location, String typeName)` | Tipo por nombre (`"random"` o inválido → aleatorio). |
| `static Firework spawn(Location, Type, Color primary, Color fade, boolean flicker, boolean trail, int power)` | Control completo del efecto. |

### `CoreMaterial`

`com.pedrojm96.core.CoreMaterial` resuelve materiales legacy y modernos (aplicando alias
solo cuando `Material.matchMaterial(...)` / `valueOf(...)` devuelven `null`):

| Método | Descripción |
| :--- | :--- |
| `static Material matchMaterial(String name)` | Acepta prefijo `minecraft:`; devuelve `null` si no existe. |
| `static Material getMaterial(String name)` / `(String... names)` | Primer material válido o `Material.AIR`. |
| `static Material getMaterial(int id)` | Búsqueda por ID numérico legacy. |
| `static boolean isButton/isTrapdoor/isDoor/isFenceGate/isFarmland(Material)` | Detección mediante `org.bukkit.Tag` con fallback legacy. |
| `static void setDamage(ItemStack, int)` | Durabilidad compatible entre versiones. |
| `static ItemStack createItem(String name, List<String> lore, String material, int data)` | Crea un ítem con nombre y lore coloreados (`&`). |
