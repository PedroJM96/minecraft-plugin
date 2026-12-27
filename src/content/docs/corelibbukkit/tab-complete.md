---
title: Tab-Complete
description: Bloqueo de tab-complete con CoreTabBlocker y CoreLegacyTabBlocker.
---

CoreLibBukkit ofrece dos implementaciones según la versión del servidor.

| Clase | Versiones | Requiere ProtocolLib |
| ----- | --------- | -------------------- |
| `CoreTabBlocker` | 1.13 – 26.4 | No |
| `CoreLegacyTabBlocker` | 1.8 – 1.12.2 | Según implementación |

## `CoreTabBlocker`

Usa la API nativa (`PlayerCommandSendEvent`, `TabCompleteEvent`) para ocultar
comandos del árbol de Brigadier.

## `CoreLegacyTabBlocker`

Intercepta el tab-complete en versiones antiguas, donde no existe la API moderna.
