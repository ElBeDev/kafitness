# Arquitectura de la app

La app vive en `apps/entrenar`. Todas las rutas y comandos de este documento son
desde ahí.

## Mapa del código

```
src/app/            Pantallas y server actions
  login, registro, unirse/[code]   Entrada
  page.tsx                          Hoy
  rutinas, entrenar, progreso       Armar, entrenar y ver
  recetas                           Categorías, receta y cargador del coach
  retos                             Desafíos, ranking y tarjeta de alumno
  perfil                            Ajustes, metas, peso corporal, Mi coach
  panel                             Panel de Karin: alumnos, recetas, ejercicios, programas,
                                    desafíos y mantenimiento (plan-panel-app.md)
  coach                             Ficha de cada alumno y copiar rutinas (lo demás va a /panel)
  admin                             Mantenimiento (gifs), para quien no es coach
  terminos, privacidad              Legales
  api/                              Búsqueda, avatar, foto de receta y de ejercicio, CSV y cron del recordatorio
src/server/         Reglas sin cookies ni redirects: permisos (acceso), alta de coach
                    (coaches), vínculos, copia de rutinas, recetas y catálogo de ejercicios
src/db/             Esquema (schema.ts) y consultas
src/lib/            Marca, fechas, sesión, push, XP, sugerencias, cola offline, tema,
                    la foto de cada rutina (portadas) y las categorías de recetas
src/i18n/           Textos: es/ manda y en/ tiene que tener las mismas claves
src/components/     Componentes compartidos (ver diseno.md)
public/sw.js        Service worker
public/marca/       El casco y las fotos del kit, achicadas (docs/marca.md)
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
| `exercises`, `exercise_photos` | Catálogo (`user_id` nulo) y ejercicios propios. `measure` dice cómo se registra: `reps`, `seconds` (estiramientos), `hold` (isométricos) o `minutes` (cardio). `hidden` lo saca del buscador. La foto que se le sube desde el panel va aparte |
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
- La foto de una rutina no se guarda: sale de su nombre y su id
  (`src/lib/portadas.ts`).
- La foto de una receta se guarda en la base, ya achicada por el teléfono, igual
  que la de perfil. La de un ejercicio subida desde el panel, también:
  `gif_blob_url` apunta a `/api/ejercicio/<id>/foto` y toda la app la toma sola.
- Los pasos de un ejercicio en español van en `instructions_es`, con el formato
  del catálogo ("Step:1 … Step:2 …"). Se escriben desde el panel, uno por renglón
  (`src/lib/pasos.ts`).
- Un ejercicio del catálogo no se borra, se oculta: puede estar en rutinas e
  historial. Sólo se borra uno creado en el panel que nadie usó.

## Dónde vive

| | |
|---|---|
| Código | <https://github.com/ElBeDev/kafitness>. Cada push a `main` publica |
| En línea | <https://kafitness-seven.vercel.app> |
| Vercel | Proyecto `kafitness`, con `apps/entrenar` como carpeta raíz; funciones en São Paulo (`gru1`, en `vercel.json`) |
| Base | Neon `kafitness-db`, plan gratuito, también en São Paulo |

⚠️ **Hay una sola base.** El `.env.local` que baja `vercel env pull` apunta a la
misma que usa la app publicada: correr algo en local es tocar datos reales.

⚠️ **Las migraciones se aplican a mano.** Publicar no las corre: después de
`npm run db:generate` hay que correr `npm run db:migrate` **antes** de subir el
código que usa lo nuevo. Sólo migraciones que sumen (tablas o columnas nuevas),
para que la versión publicada siga andando mientras tanto.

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

**Pasos en español del catálogo.** `scripts/instrucciones-es.json` trae cada frase
del catálogo traducida una vez (son unas 2000 que se repiten) y
`npm run instrucciones:es -- --apply` arma con eso `instructions_es` de cada
ejercicio. No pisa lo escrito a mano desde el panel, salvo con `--todo`
([plan-instrucciones-es.md](./plan-instrucciones-es.md)).

**Equipo de cada ejercicio.** En la base va como vino del catálogo, en inglés
(«dumbbell»), y se traduce al mostrarlo: los nombres están en
`ejercicios.equipos` del diccionario y la regla en `src/lib/equipos.ts`. Es lo
mismo que se hace con las zonas del cuerpo.

**Gifs.** Se sirven desde `static.exercisedb.dev`. Si hay un store **público** de
Vercel Blob, Panel → Mantenimiento los copia a almacenamiento propio. Sin él, tampoco se
guardan las fotos de ejercicios propios.

**El panel (`/panel`).** Es una página web dentro de la misma app, con su propio
marco ancho (`src/components/Marco.tsx` decide el marco según la dirección; la
barra de abajo no sale ahí). Entra sólo el coach, y cada página y cada acción lo
vuelve a comprobar. El catálogo de ejercicios es de toda la app: lo cambia sólo
quien además tiene `is_admin` (`src/server/ejercicios.ts`). **No va dentro de la
app de las tiendas**: se queda como web y la app nativa sólo lee lo que se carga
ahí, así que cargar contenido no necesita una versión nueva ni revisión.

## Probar

`npm run smoke` recorre la app en un navegador (40 chequeos) y crea y borra
cuentas en la base de `DATABASE_URL`. Las cuentas no aparecen en el ranking de nadie. Contra el sitio
publicado: `BASE_URL=https://<dominio> npm run smoke`.
