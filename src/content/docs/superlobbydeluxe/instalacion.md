---
title: Instalación
description: Cómo instalar o compilar SuperLobbyDeluxe.
---

## Requisitos

- Servidor **Spigot o Paper 1.8 – 26.4**.
- Java **8**, **17** o **21** (según lo que exija la versión del servidor).
- **No requiere ProtocolLib** ni ningún plugin obligatorio: [`CoreLibBukkit`](../../corelibbukkit/inicio-rapido/)
  y bStats van **empaquetados (shaded)** dentro del `.jar`.

### Dependencias opcionales (`softdepend`)

Declaradas en `plugin.yml` como `softdepend: [PlaceholderAPI,Vault,PlayerPoints,ViaVersion]`:

| Plugin | Versión API | Función |
| :--- | :--- | :--- |
| **PlaceholderAPI** | `2.11.6` | Variables dinámicas en mensajes, scoreboard, tab, menús y anuncios. |
| **Vault** | `1.7.1` | Permisos, prefijos/sufijos de chat y economía (`price` en menús). |
| **PlayerPoints** | `3.2.7` | Soporte de puntos en la ejecución de comandos. |
| **ViaVersion** | `5.1.1` | Verificación de versión del cliente en ítems y menús (`version-check`). |

## Instalar el plugin

1. Copia `SuperLobbyDeluxe-4.7.7-shaded.jar` en la carpeta `plugins/` del servidor.
2. Reinicia el servidor (evita `/reload`).
3. Edita los archivos generados en `plugins/SuperLobby/`.
4. Aplica los cambios con `/superlobby reload` (o `/sl reload`).

## Compilar desde el código fuente

Requisitos: **JDK 8+** y **Maven 3.8+**.

1. Instala `CoreLibBukkit:2.1.2` en tu repositorio Maven local, desde la raíz de `CoreLibBukkit`:
   ```bash
   mvn clean install
   ```
2. Compila SuperLobbyDeluxe desde la raíz de su repositorio (módulos `plugin` → `loader`):
   ```bash
   mvn clean package
   ```
3. El artefacto final queda en:
   ```text
   loader/target/SuperLobbyDeluxe-4.7.7-shaded.jar
   ```
