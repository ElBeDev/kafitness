# Arquitectura de la app

La app vive en `apps/entrenar`. Todas las rutas y comandos de este documento son
desde ahí.

## Mapa del código

```
src/app/            Pantallas y server actions
  login, registro, unirse/[code]   Entrada
  page.tsx                          Hoy
  rutinas, entrenar, progreso       Armar, entrenar y ver
  retos                             Desafíos, ranking y tarjeta de alumno
  perfil                            Ajustes, metas, peso corporal, Mi coach
  coach                             Panel de Karin
  admin                             Mantenimiento (gifs)
  terminos, privacidad              Legales
  api/                              Búsqueda, avatar, CSV y cron del recordatorio
src/server/         Reglas sin cookies ni redirects: permisos (acceso), alta de coach
                    (coaches), vínculos y copia de rutinas
src/db/             Esquema (schema.ts) y consultas
src/lib/            Marca, fechas, sesión, push, XP, sugerencias, cola offline, tema
src/i18n/           Textos: es/ manda y en/ tiene que tener las mismas claves
src/components/     Componentes compartidos (ver diseno.md)
public/sw.js        Service worker
scripts/            Catálogo, traducción de nombres, gifs, alta de coach e íconos
tests/smoke.mjs     Suite de humo
```

Las server actions son delgadas: sacan quién pide de la sesión, llaman a
`src/server/` y deciden a dónde ir.

## Modelo de datos

`src/db/schema.ts` es la fuente de verdad.

| Tabla | Qué guarda |
|---|---|
| `users`, `sessions`, `user_avatars` | Cuenta, metas y preferencias; sesiones; foto |
| `exercises` | Catálogo (`user_id` nulo) y ejercicios propios. `measure` dice cómo se registra: `reps`, `seconds` (estiramientos), `hold` (isométricos) o `minutes` (cardio) |
| `routines`, `routine_exercises`, `swim_blocks` | Rutinas y su contenido. `created_by` es quien la armó |
| `workout_sessions`, `set_logs`, `swim_block_logs` | Lo entrenado. Una sola sesión abierta por rutina |
| `body_weights` | Peso corporal |
| `coaches`, `coach_clients` | Karin y sus vínculos con alumnos |
| `coach_comments`, `challenges` | Comentarios y desafíos |
| `push_subscriptions` | Dispositivos con notificaciones |
| `recipes`, `recipe_photos` | Recetas de cada coach y su foto |

- Borrar un usuario se lleva todo lo suyo. Borrar una rutina conserva sus
  sesiones.
- Cada serie guarda la unidad en la que se anotó (`set_logs.weight_unit`). Cambiar
  la unidad de un ejercicio no toca el historial.
- Los segundos y minutos se guardan en `reps`; `measure` dice cómo leerlos.

## Dónde vive

| | |
|---|---|
| Código | <https://github.com/ElBeDev/kafitness>. Cada push a `main` publica |
| En línea | <https://kafitness-seven.vercel.app> |
| Vercel | Proyecto `kafitness`, con `apps/entrenar` como carpeta raíz; funciones en São Paulo (`gru1`, en `vercel.json`) |
| Base | Neon `kafitness-db`, plan gratuito, también en São Paulo |

⚠️ **Hay una sola base.** El `.env.local` que baja `vercel env pull` apunta a la
misma que usa la app publicada: correr algo en local es tocar datos reales.

Función y base tienen que seguir en la misma región: cada pantalla hace varias
consultas.

## Lo que hay que saber

**Fechas.** El servidor corre en UTC. "Hoy" y "esta semana" se calculan en
`America/Argentina/Buenos_Aires` con `src/lib/dates.ts`. No usar `new Date()` suelto para decidir
días.

**Números.** En español los decimales van con coma y los miles con punto: usar
`src/lib/format.ts` o `decimal()` de `src/i18n/es/numero.ts`, nunca un número
crudo en pantalla.

**Base de datos.**
- El cliente (`src/db/index.ts`) se conecta recién en la primera consulta, porque
  `next build` importa los módulos antes de tener las variables.
- Usa un pool propio de `undici`. Con el `fetch` global, las consultas en paralelo
  terminaban yendo de a una.
- El driver HTTP de Neon no tiene transacciones interactivas. Para operaciones
  atómicas, `db.batch`.

**Streaming.** Como hay `loading.tsx`, `notFound()` y `redirect()` dentro de una
página responden 200. Las pruebas revisan el contenido, no el código.

**Service worker.** `VERSION` en `public/sw.js` y `PAGE_CACHE` en
`src/components/Connectivity.tsx` van siempre juntos. Los íconos y la foto se
sirven primero desde la caché: si cambian, hay que subir la versión.

**Claves del teléfono.** Todo en `localStorage` empieza con `kafitness:` y se borra
al cerrar sesión. La cookie de idioma es `kafitness:idioma`.

**Notificaciones.** En iPhone sólo funcionan con la app instalada en la pantalla de
inicio. El recordatorio sale de un cron diario (`vercel.json`, `0 22 * * *` UTC,
las 19 en Buenos Aires). Siempre van en español, porque el idioma vive en una
cookie.

**Nombres en español del catálogo.** Los genera `src/lib/translate-exercise.ts`.
`translate-exercises.ts` reescribe todos; `retranslate-changed.ts` respeta los
corregidos a mano.

**Gifs.** Se sirven desde `static.exercisedb.dev`. Si hay un store **público** de
Vercel Blob, `/admin` los copia a almacenamiento propio. Sin él, tampoco se
guardan las fotos de ejercicios propios.

## Probar

`npm run smoke` recorre la app en un navegador y crea y borra cuentas en la base
de `DATABASE_URL`. Las cuentas no aparecen en el ranking de nadie. Contra el sitio
publicado: `BASE_URL=https://<dominio> npm run smoke`.
