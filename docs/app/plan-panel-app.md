# Plan: el panel de la app («Guerreras Fit»)

**Estado: terminado y publicado el 17 de diciembre de 2026** (`d5a6253`). Queda
abierto sólo lo de la sección 4.

Es el documento que manda para este trabajo: se sigue en orden y cada paso se
marca acá cuando está hecho y probado en el navegador.

**El pedido:** un panel de administración para la app, tan completo como el de la
web, para cargar y cambiar recetas, ejercicios y lo demás sin tocar código. Lo
que ya hace el panel del coach (`/coach`) entra acá, mejorado. Tiene que servir
hoy para las pruebas y seguir sirviendo cuando la app esté en las tiendas.

## 1. Qué hay hoy

| Dónde | Qué hace | Problema |
|---|---|---|
| `/coach` | Invitación (link, QR, código), solicitudes, lista de alumnos | Pensado para el teléfono, una sola columna |
| `/coach/usuarios/[id]` | Ficha de un alumno: sesiones, rutinas, comentarios | Se queda como está |
| `/coach/retos` | Crear y borrar desafíos | Sin lugar propio |
| `/recetas/...` | El coach carga recetas dentro de la misma sección que ven los alumnos | No hay una lista de todas juntas |
| `/admin` | Respaldo de gifs (mantenimiento) | Suelto |
| Ejercicios | **No hay nada.** El catálogo (1500 ejercicios) no se puede corregir: las instrucciones están en inglés, las planchas y el cardio piden kilos y repeticiones, y no se puede ocultar ni agregar ejercicios para todos | Es lo que más falta |

## 2. Decisiones

| # | Decisión |
|---|---|
| P1 | **El panel vive dentro de la app, en `/panel`**, y es una página web: se abre desde la computadora o el teléfono con el usuario de coach. No se usa el panel de la web (Payload): son dos productos separados, con bases separadas. |
| P2 | **Tiendas:** el panel **no va dentro de la app de las tiendas**. Se queda como web, en la misma dirección. La app de las tiendas sólo *lee* lo que se carga acá (misma base), así que una receta o un ejercicio nuevo aparece al instante, **sin publicar una versión nueva ni pasar revisión de Apple o Google**. Las reglas de quién puede qué ya están en `src/server/`, que es lo que va a usar la API de la app nativa (fase 7 de [plan-web-y-app.md](../plan-web-y-app.md)). |
| P3 | **Quién entra:** sólo el coach. **El catálogo de ejercicios es de toda la app**, así que lo cambia quien además tiene mantenimiento (`is_admin`); hoy es Karin, que tiene las dos cosas. Si un día hay otro coach, ve el catálogo pero no lo cambia. |
| P4 | **Mismo diseño de la app** (blanco, negro, rosa, Montserrat), pero ancho: menú a la izquierda en computadora, arriba en el teléfono. Tablas en vez de tarjetas. |
| P5 | **Fotos de ejercicios en la base**, como las de las recetas: todavía no hay almacenamiento de archivos (pendiente técnico). Sólo fotos por ahora; video o gif propio queda para cuando lo haya. |
| P6 | **Un ejercicio del catálogo no se borra**: puede estar en rutinas e historial. Se **oculta** del buscador. Sólo se borra uno creado en el panel que nadie usó. |
| P7 | **No se duplica:** `/coach` y `/coach/retos` pasan a llevar al panel. La ficha de cada alumno sigue donde está. |

## 3. Fases

### Fase 0 — Plan ✅
- [x] Leer lo que existe (panel del coach, recetas, ejercicios, permisos).
- [x] Este plan.

### Fase 1 — El armazón ✅
- [x] `/panel` con su propio marco ancho, sin la barra de abajo de la app.
- [x] Menú: Inicio, Alumnos, Recetas, Ejercicios, Programas, Desafíos, Mantenimiento.
- [x] Sólo entra el coach; el resto va a Hoy.
- [x] Inicio con los números (alumnos, solicitudes, recetas, ejercicios, desafíos) y accesos.
- [x] Entrada desde Perfil.

### Fase 2 — Recetas ✅
- [x] Tabla con todas las recetas: foto, nombre, categoría, minutos, porciones.
- [x] Filtro por categoría y buscador.
- [x] Crear, editar y borrar desde el panel (con foto).

### Fase 3 — Ejercicios ✅
- [x] Migración (sólo agrega): columna `hidden` y tabla `exercise_photos`.
- [x] Tabla del catálogo con buscador, filtros (zona, equipo, sin instrucciones en español, ocultos, creados acá) y páginas.
- [x] Editar: nombre en español, zona, equipo, cómo se mide (repeticiones / tiempo / minutos), instrucciones en español (un paso por renglón), foto y ocultar.
- [x] Crear un ejercicio para todos.
- [x] Borrar uno creado en el panel que nadie usó.
- [x] El buscador de la app no muestra los ocultos.

Cómo quedó: la migración `0008` ya está aplicada. La foto que se sube queda en
`exercise_photos` y `gif_blob_url` apunta a `/api/ejercicio/<id>/foto`, así que
todas las pantallas de la app la toman sin cambios. Los pasos se escriben uno por
renglón y se guardan en el formato del catálogo (`src/lib/pasos.ts`).

### Fase 4 — Alumnos ✅
- [x] Tabla: nombre, última vez, 30 días, rutinas; arriba los que dejaron de venir.
- [x] Solicitudes para aceptar o rechazar.
- [x] Invitación: link, QR, código y WhatsApp.
- [x] Cada fila abre la ficha que ya existe.

### Fase 5 — Desafíos ✅
- [x] Lista, crear y borrar dentro del panel.

### Fase 6 — Programas ✅
- [x] Lista de las rutinas del coach con su portada y cuántos ejercicios tienen.
- [x] Crear los programas del kit que falten, abrir el editor y copiar a alumnos.

### Fase 7 — Mantenimiento ✅
- [x] El respaldo de gifs dentro del panel (sólo con `is_admin`).

### Fase 8 — Cierre
- [x] `/coach` y `/coach/retos` llevan al panel (los avisos y links viejos siguen andando).
- [x] Textos también en inglés.
- [x] Prueba de humo con 4 chequeos nuevos (39 en total); build y lint limpios.
- [x] Documentación al día (arquitectura, coach y grupo, pendientes, bitácora).
- [x] Publicado: <https://kafitness-seven.vercel.app/panel>. La prueba de humo pasa
      39 de 39 contra la app publicada.

**Cómo se probó:** con cuentas desechables en un navegador, 53 chequeos: crear,
editar y borrar una receta con foto; crear un ejercicio con foto y pasos, verlo
desde una cuenta de alumno en el buscador de la app, ocultarlo (deja de salir),
editarlo y borrarlo; corregir uno del catálogo y ver los pasos en español en la
app; aceptar una solicitud; crear y borrar un desafío; crear una rutina; que un
alumno no entra al panel y que un coach sin mantenimiento ve el catálogo pero no
lo cambia; y que nada se sale de la pantalla en computadora ni en teléfono. La
base quedó como estaba.

## 4. Para después

- Ficha del alumno dentro del panel (hoy abre la pantalla del teléfono).
- Video o gif propio por ejercicio, cuando haya almacenamiento de archivos.
- Traducir de una vez las instrucciones de los 1500 ejercicios.
- Cargar varias recetas juntas desde un archivo.
