---
title: Inicio rápido
description: Cómo añadir CoreLibBukkit 2.1.2 a tu proyecto Maven.
---

**CoreLibBukkit** es la librería utilitaria compartida por los plugins de PedroJM96 para
**Bukkit / Spigot / Paper 1.8 – 26.4**, diseñada para funcionar en múltiples versiones
**sin depender de ProtocolLib**.

| Aspecto | Soporte |
| :--- | :--- |
| **Artefacto Maven** | `com.pedrojm96:CoreLibBukkit:2.1.2` |
| **Bytecode** | Java 8 (`major version: 52`) |
| **Runtime** | Java 8, 17 y 21 |
| **Servidores** | Spigot / Paper 1.8 – 26.4 |

## 1. Instalar en el repositorio local

La librería no se publica en un repositorio remoto: compílala e instálala en `~/.m2`
desde la raíz del proyecto `CoreLibBukkit`:

```bash
mvn clean install
```

## 2. Añadir la dependencia

```xml
<dependency>
    <groupId>com.pedrojm96</groupId>
    <artifactId>CoreLibBukkit</artifactId>
    <version>2.1.2</version>
    <scope>compile</scope>
</dependency>
```

## 3. Empaquetar y relocalizar

CoreLibBukkit **no es un plugin** (no tiene `plugin.yml`): se empaqueta dentro de tu `.jar`
con `maven-shade-plugin`. Relocaliza el paquete para evitar colisiones con otros plugins
que usen otra versión de la librería:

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
                        <shadedPattern>tu.paquete.core</shadedPattern>
                    </relocation>
                </relocations>
            </configuration>
        </execution>
    </executions>
</plugin>
```

:::note
SuperLobbyDeluxe usa exactamente esta configuración (`scope` `compile` y relocalización a
`com.pedrojm96.superlobby`). Las APIs de terceros (Spigot, Vault, PlaceholderAPI,
ViaVersion, Netty…) se declaran como `provided` y no se empaquetan.
:::

## Interfaz `CorePlugin`

Varias clases (`CoreTabBlocker`, `CoreLegacyTabBlocker`…) aceptan un `CorePlugin`, que
expone el logger y la instancia del plugin:

```java
public interface CorePlugin {
    CoreLog getLog();
    JavaPlugin getInstance();
}
```

También aceptan directamente un `org.bukkit.plugin.Plugin`, así que implementarla es opcional.

## Módulos documentados

- [Utilidades de compatibilidad](../compatibilidad/): `CoreSoundCompat`, `CorePotionCompat`, `CoreFirework`, `CoreMaterial`, `CoreUtils`.
- [Tab-Complete](../tab-complete/): `CoreTabBlocker`, `CoreLegacyTabBlocker`.
- [Scoreboard](../scoreboard/): `CoreBoard`, `CoreBoardLine`.
- [Vault](../vault/): `CoreVault`.
