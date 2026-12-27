---
title: Inicio rápido
description: Cómo añadir CoreLibBukkit a tu proyecto.
---

**CoreLibBukkit** es una librería de utilidades para desarrollar plugins Bukkit
compatibles con múltiples versiones del juego.

## Añadir la dependencia

```xml
<!-- Maven (coordenadas de ejemplo) -->
<dependency>
  <groupId>com.tuusuario</groupId>
  <artifactId>CoreLibBukkit</artifactId>
  <version>1.0.0</version>
  <scope>provided</scope>
</dependency>
```

## `plugin.yml`

```yaml
depend: [CoreLibBukkit]
```

## Módulos

- [Utilidades de compatibilidad](../compatibilidad/)
- [Tab-Complete](../tab-complete/)
- [Scoreboard](../scoreboard/)
- [Vault](../vault/)
