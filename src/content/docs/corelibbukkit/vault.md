---
title: Vault (CoreVault)
description: Integración con economía, permisos y chat vía Vault.
---

`CoreVault` encapsula la conexión con los servicios de **Vault** (economía, permisos y chat).

```java
// Ejemplo ilustrativo
if (CoreVault.hasEconomy()) {
    CoreVault.getEconomy().depositPlayer(player, 100.0);
}
```

:::caution
Declara `softdepend: [Vault]` en tu `plugin.yml` si Vault es opcional.
:::
