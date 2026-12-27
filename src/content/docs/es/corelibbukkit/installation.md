---
title: Instalación y Maven
description: Cómo instalar CoreLibBukkit 2.1.4 en local y configurar maven-shade-plugin en proyectos simples o multi-módulo.
---

**CoreLibBukkit** no es un plugin independiente de Bukkit (no incluye `plugin.yml`). Se
empaqueta y relocaliza directamente dentro del `.jar` de tu plugin mediante Maven.

## 1. Instalar localmente

Desde la raíz del repositorio `CoreLibBukkit`:

```bash
mvn clean install
```

En JDK 9+, el perfil `java9-plus-release-8` activa `<release>8</release>` para garantizar
bytecode y API compatibles con Java 8. Puedes comprobarlo con `javap`:

```bash
javap -cp target/CoreLibBukkit-2.1.4.jar -v com.pedrojm96.core.CoreReflection | findstr "major version"
# major version: 52
```

## 2. Agregar la dependencia (`pom.xml`)

Declara la propiedad de versión y la dependencia en el `pom.xml` de tu plugin:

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

:::tip[Evita colisiones de paquetes]
Relocaliza siempre `com.pedrojm96.core` con `maven-shade-plugin` para que tu plugin no
entre en conflicto con otros plugins que empaqueten otra versión de CoreLibBukkit.
:::

## 3. Empaquetado multi-módulo (`plugin` + `loader` / `jarinjar`)

Plugins como **SuperLobbyDeluxe** y **SuperCredits** dividen la compilación en dos módulos
Maven:

- **Módulo `plugin`:** contiene la lógica del plugin y empaqueta `CoreLibBukkit` (excluyendo paquetes sin usar y adaptadores obsoletos), generando `../loader/src/<nombre>-plugin.jarinjar`.
- **Módulo `loader`:** incluye únicamente las clases mínimas de arranque necesarias para cargar el JAR anidado en tiempo de ejecución.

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

Incluye solo las clases de arranque de `CoreLibBukkit` y excluye metadatos o archivos de
respaldo innecesarios:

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

## Interfaz `CorePlugin`

Varios componentes (`CoreSQLiteConnection`, `CoreTabBlocker`, `CoreSkullCompat`) aceptan un
`CorePlugin` que expone el logger y la instancia de `JavaPlugin`:

```java
public interface CorePlugin {
    CoreLog getLog();
    JavaPlugin getInstance();
}
```
