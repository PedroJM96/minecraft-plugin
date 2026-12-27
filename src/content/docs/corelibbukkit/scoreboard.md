---
title: Scoreboard (CoreBoard)
description: Creación de scoreboards sin parpadeo con CoreBoard.
---

`CoreBoard` permite crear y actualizar scoreboards laterales por jugador.

```java
// Ejemplo ilustrativo
CoreBoard board = new CoreBoard(player);
board.setTitle("&b&lMI SERVIDOR");
board.setLines(
    "&7Jugador: &f" + player.getName(),
    "&7Online: &a" + Bukkit.getOnlinePlayers().size()
);
```
