---
title: Quick Start
description: How to add CoreLibBukkit 2.1.2 to your Maven project.
---

**CoreLibBukkit** is the shared utility library used by PedroJM96's **Bukkit / Spigot / Paper 1.8 – 26.4**
plugins, designed to work across multiple Minecraft versions **without depending on ProtocolLib**.

| Aspect | Support |
| :--- | :--- |
| **Maven Artifact** | `com.pedrojm96:CoreLibBukkit:2.1.2` |
| **Bytecode** | Java 8 (`major version: 52`) |
| **Runtime** | Java 8, 17, and 21 |
| **Servers** | Spigot / Paper 1.8 – 26.4 |

## 1. Install in Your Local Repository

The library is not published to a remote repository: build and install it into `~/.m2`
from the `CoreLibBukkit` project root:

```bash
mvn clean install
```

## 2. Add the Dependency

```xml
<dependency>
    <groupId>com.pedrojm96</groupId>
    <artifactId>CoreLibBukkit</artifactId>
    <version>2.1.2</version>
    <scope>compile</scope>
</dependency>
```

## 3. Shade & Relocate

CoreLibBukkit **is not a plugin** (it has no `plugin.yml`): it is packaged inside your `.jar`
using `maven-shade-plugin`. Relocate the package to avoid collisions with other plugins
using a different version of the library:

```xml
<plugin>
    <groupId>org.apache.maven.plugins</groupId>
    <artifactId>maven-shade-plugin</artifactId>
    <version>3.6.0</version>
    <executions>
        <execution>
            <phase>package</phase>
            <goals>
                <goal>shade</goal>
            </goals>
            <configuration>
                <relocations>
                    <relocation>
                        <pattern>com.pedrojm96.core</pattern>
                        <shadedPattern>your.package.core</shadedPattern>
                    </relocation>
                </relocations>
            </configuration>
        </execution>
    </executions>
</plugin>
```

:::note
SuperLobbyDeluxe uses this exact setup (`compile` scope and relocation to
`com.pedrojm96.superlobby`). Third-party APIs (Spigot, Vault, PlaceholderAPI,
ViaVersion, Netty, etc.) are declared as `provided` and are not shaded.
:::

## `CorePlugin` Interface

Several classes (`CoreTabBlocker`, `CoreLegacyTabBlocker`, etc.) accept a `CorePlugin`, which
exposes the logger and plugin instance:

```java
public interface CorePlugin {
    CoreLog getLog();
    JavaPlugin getInstance();
}
```

They also accept a `org.bukkit.plugin.Plugin` directly, so implementing `CorePlugin` is optional.

## Documented Modules

- [Compatibility Utilities](../compatibilidad/): `CoreSoundCompat`, `CorePotionCompat`, `CoreFirework`, `CoreMaterial`, `CoreUtils`.
- [Tab-Complete](../tab-complete/): `CoreTabBlocker`, `CoreLegacyTabBlocker`.
- [Scoreboard](../scoreboard/): `CoreBoard`, `CoreBoardLine`.
- [Vault](../vault/): `CoreVault`.
