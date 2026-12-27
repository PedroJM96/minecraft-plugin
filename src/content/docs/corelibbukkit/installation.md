---
title: Installation & Maven
description: How to install CoreLibBukkit 2.1.4 locally and configure Maven shading in single or multi-module projects.
---

**CoreLibBukkit** is not a standalone Bukkit plugin (it has no `plugin.yml`). It is shaded
and relocated directly into your plugin `.jar` via Maven.

## 1. Install Locally

From the root of the `CoreLibBukkit` repository:

```bash
mvn clean install
```

On JDK 9+, the `java9-plus-release-8` Maven profile activates `<release>8</release>` so the
compiled JAR keeps Java 8 bytecode and API compatibility. You can verify the classfile
version with `javap`:

```bash
javap -cp target/CoreLibBukkit-2.1.4.jar -v com.pedrojm96.core.CoreReflection | findstr "major version"
# major version: 52
```

## 2. Add the Dependency (`pom.xml`)

Declare the version property and dependency in your plugin's `pom.xml`:

```xml
<properties>
    <corelib.version>2.1.4</corelib.version>
</properties>

<dependencies>
    <dependency>
        <groupId>com.pedrojm96</groupId>
        <artifactId>CoreLibBukkit</artifactId>
        <version>${corelib.version}</version>
        <scope>compile</scope>
    </dependency>
</dependencies>
```

:::tip[Avoid package collisions]
Always relocate `com.pedrojm96.core` with `maven-shade-plugin` so your plugin never
conflicts with another plugin bundling a different version of CoreLibBukkit.
:::

## 3. Multi-Module Shading (`plugin` + `loader` / `jarinjar`)

Plugins like **SuperLobbyDeluxe** and **SuperCredits** split the build into two Maven
modules:

- **`plugin` module:** contains the full plugin logic and shades `CoreLibBukkit` (excluding unused packages and deprecated adapters), producing `../loader/src/<name>-plugin.jarinjar`.
- **`loader` module:** contains only the minimal bootstrap classes needed to load the nested JAR at runtime.

### `plugin/pom.xml`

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
                <outputFile>../loader/src/myplugin-plugin.jarinjar</outputFile>
                <relocations>
                    <relocation>
                        <pattern>com.pedrojm96.core</pattern>
                        <shadedPattern>com.example.myplugin</shadedPattern>
                    </relocation>
                </relocations>
                <filters>
                    <filter>
                        <artifact>com.pedrojm96:CoreLibBukkit</artifact>
                        <excludes>
                            <exclude>com/pedrojm96/core/CoreEncryption*.class</exclude>
                            <exclude>com/pedrojm96/core/CoreMaterial2*.class</exclude>
                            <exclude>com/pedrojm96/core/RabbitmqMessagingService*.class</exclude>
                            <exclude>com/pedrojm96/core/data/CoreMongoDB*.class</exclude>
                            <exclude>com/pedrojm96/core/effect/CoreBlockParticles*.class</exclude>
                            <exclude>com/pedrojm96/core/effect/CoreParticleEffect*.class</exclude>
                            <exclude>com/pedrojm96/core/effect/CoreSound.class</exclude>
                            <exclude>com/pedrojm96/core/effect/CoreSound$*.class</exclude>
                        </excludes>
                    </filter>
                    <filter>
                        <artifact>*:*</artifact>
                        <excludes>
                            <exclude>todo.txt</exclude>
                            <exclude>META-INF/**</exclude>
                            <exclude>*.bak</exclude>
                        </excludes>
                    </filter>
                </filters>
            </configuration>
        </execution>
    </executions>
</plugin>
```

### `loader/pom.xml`

Include only the bootstrap classes from `CoreLibBukkit` and exclude leftover metadata or
backup files:

```xml
<filters>
    <filter>
        <artifact>com.pedrojm96:CoreLibBukkit</artifact>
        <includes>
            <include>com/pedrojm96/core/libraryloader/*.class</include>
            <include>com/pedrojm96/core/CorePlugin*.class</include>
            <include>com/pedrojm96/core/CoreLog*.class</include>
            <include>com/pedrojm96/core/CoreColor*.class</include>
            <include>com/pedrojm96/core/CoreVersion*.class</include>
            <include>com/pedrojm96/core/HEXChaColor*.class</include>
        </includes>
    </filter>
    <filter>
        <artifact>*:*</artifact>
        <excludes>
            <exclude>todo.txt</exclude>
            <exclude>META-INF/**</exclude>
            <exclude>*.bak</exclude>
        </excludes>
    </filter>
</filters>
```

## The `CorePlugin` Interface

Several CoreLibBukkit components (`CoreSQLiteConnection`, `CoreTabBlocker`,
`CoreSkullCompat`) accept a `CorePlugin` exposing your logger and `JavaPlugin` instance:

```java
public interface CorePlugin {
    CoreLog getLog();
    JavaPlugin getInstance();
}
```
