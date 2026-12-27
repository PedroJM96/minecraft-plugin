---
title: Utilidades de compatibilidad
description: CoreSoundCompat, CorePotionCompat, CoreFirework, CoreMaterial y CoreUtils.
---

Clases que abstraen las diferencias de API entre 1.8 y las versiones modernas.

## `CoreSoundCompat`

Resuelve nombres de sonidos entre versiones (p. ej. `NOTE_PLING` ↔ `BLOCK_NOTE_BLOCK_PLING`).

## `CorePotionCompat`

Mapea tipos de efectos de poción cuyo nombre cambió entre versiones.

## `CoreFirework`

Utilidad para lanzar fuegos artificiales con efectos personalizados de forma segura en todas las versiones.

## `CoreMaterial`

Resuelve materiales legacy (con `data value`) y modernos (*flattened*, 1.13+).

## `CoreUtils`

Utilidades generales: colores, detección de versión del servidor, helpers de texto, etc.
