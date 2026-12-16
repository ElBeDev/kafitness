# XP, rangos y medallas

La idea es premiar **el hábito**, no la fuerza: alguien que recién empieza sube
igual de rápido que alguien que levanta mucho.

## XP

| Acción | XP |
|---|---|
| Día entrenado (al menos una serie o un bloque de natación) | 100 |
| Serie completada, hasta 30 por día | 5 |
| Bloque de natación completado | 15 |
| Récord personal, uno por ejercicio y sesión | 15 |
| Semana en que cumplís tu meta de días | 150 |

Los estiramientos no suman series, pero el día cuenta. La primera vez que se hace
un ejercicio no es récord.

## Rangos

Bronce (0), Plata (1.500), Oro (4.000), Platino (8.000), Diamante (14.000),
Campeón (22.000) y Leyenda (32.000). Cada uno tiene tres divisiones (III, II, I),
menos Leyenda. No bajan por dejar de entrenar.

## Medallas

Días entrenados, semanas seguidas, semanas con los tres anillos cerrados, récords,
toneladas levantadas, kilómetros nadados y desafíos cumplidos o ganados. Se
muestran las ganadas y, de cada tipo, sólo la próxima.

## Cómo funciona

- **No se guarda nada**: XP y medallas se calculan del historial. Cambiar un valor
  es cambiar código, y corregir una serie corrige el XP.
- Las metas de semanas pasadas usan la meta actual de la persona, porque no hay
  historial de metas.
- Rangos de fuerza no hay, a propósito: 40 kg en una máquina no son 40 kg en
  otra.

| Qué | Dónde |
|---|---|
| Reglas, rangos y medallas | `src/lib/xp.ts` |
| Lectura del historial, una vez por petición | `src/db/timelines.ts` |
| Rangos para listas, resumen de sesión y desafíos | `src/db/gamificacion.ts` |
| Insignias y tarjetas | `src/components/Juego.tsx` |

## Foto de perfil

El teléfono la recorta a 256 × 256 antes de subirla y se guarda en la base
(`user_avatars`). Se sirve en `/api/avatar/[userId]`, sólo a quien puede ver a esa
persona. Sin foto, se muestra la inicial.
