---
title: Compatibilidad
description: Versiones soportadas y dependencias según la versión del servidor.
---

SuperLobbyDeluxe soporta dos grandes rangos de versiones con comportamientos distintos.

| Rango de versiones | Implementación | ProtocolLib |
| ------------------ | -------------- | ----------- |
| **1.8 – 1.12.2**   | Legacy (materiales numéricos/`data values`, API antigua de sonidos y pociones) | Opcional / según función |
| **1.13 – 26.4**    | Moderna (materiales *flattened*, API nativa de comandos y tab-complete) | **No requerido** |

## 1.8 – 1.12.2 (legacy)

- Usa las capas de compatibilidad de CoreLibBukkit (`CoreMaterial`, `CoreSoundCompat`, ...).
- El bloqueo de tab-complete se realiza mediante `CoreLegacyTabBlocker`.

## 1.13 – 26.4 (moderno)

- Funciona **sin ProtocolLib**: se aprovechan eventos nativos como
  `PlayerCommandSendEvent` para ocultar comandos.
- El bloqueo de tab-complete se realiza mediante `CoreTabBlocker`.
