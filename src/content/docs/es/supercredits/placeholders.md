---
title: Placeholders (PlaceholderAPI)
description: Referencia completa de placeholders de SuperCredits para PlaceholderAPI 2.11.6.
---

Cuando **PlaceholderAPI (`2.11.6`)** está instalado en el servidor, SuperCredits registra
automáticamente su expansión integrada (`identifier: supercredits`). Es compatible tanto
con jugadores **en línea** como **desconectados**.

## Placeholders disponibles

| Placeholder | Descripción | Ejemplo |
| :--- | :--- | :--- |
| `%supercredits_credits%` | Saldo de créditos sin formato (soporta jugadores desconectados). | `1500` |
| `%supercredits_credits-format%` | Saldo formateado con comas (`Locale.US`). | `1,500` |
| `%supercredits_value%` | Alias de `%supercredits_credits%`. | `1500` |
| `%supercredits_credits_short%` | Saldo abreviado y legible (`K`, `M`, `B`). | `1.5K`, `2.3M` |
| `%supercredits_top_name_<1-10>%` | Nombre del jugador en el puesto `1`–`10` del ranking (devuelve `""` si está vacío). | `Steve` |
| `%supercredits_top_value_<1-10>%` | Créditos del jugador en el puesto `1`–`10` del ranking (devuelve `"0"` si está vacío). | `12400` |

:::tip[Ranking con caché TTL en segundo plano]
`%supercredits_top_name_<1-10>%` y `%supercredits_top_value_<1-10>%` leen desde una
**caché TTL en segundo plano (45 segundos)** en lugar de consultar la base de datos en cada
petición. Puedes usarlos con seguridad en scoreboards, tablists u hologramas de alta
frecuencia sin sobrecargar MySQL ni SQLite.
:::

## Ejemplo de uso (Scoreboard / Holograma)

```yaml
# Líneas de ejemplo para un plugin de scoreboard u hologramas con PlaceholderAPI
- '&6&lTUS CRÉDITOS'
- '&7Sin formato: &f%supercredits_credits%'
- '&7Formateado: &a%supercredits_credits-format%'
- '&7Abreviado: &b%supercredits_credits_short%'
- ''
- '&e&lTOP 3 CRÉDITOS'
- '&6#1 &f%supercredits_top_name_1% &8- &a%supercredits_top_value_1%'
- '&7#2 &f%supercredits_top_name_2% &8- &a%supercredits_top_value_2%'
- '&c#3 &f%supercredits_top_name_3% &8- &a%supercredits_top_value_3%'
```

:::note
Si no se pasa un jugador a un placeholder personal (p. ej. en un contexto global), devuelve
una cadena vacía `""`. Los valores fuera del rango `1`–`10` en los placeholders de top no
se resuelven.
:::
