# Documentación

Está separada como el código: lo de la web en `web/`, lo de la app en `app/`, y
acá arriba sólo lo que es de las dos.

## Dónde estamos

Al 17 de diciembre de 2026. El detalle de lo hecho, día por día, está en la
[bitácora](./bitacora.md).

| | La web | La app |
|---|---|---|
| Nombre | Karin Schröder | Guerreras Fit |
| En línea | <https://kafitness-web.vercel.app> | <https://kafitness-seven.vercel.app> |
| Qué tiene | Página de inicio con los botones, «Mi sitio web», tienda con pedido a coordinar, y panel con vista previa | Rutinas con fotos y programas del kit, entrenar, progreso, desafíos, recetas y panel propio (`/panel`) |
| Diseño | Crema, tinta y rosa; títulos en Anton. Se cambia texto por texto desde el panel | El kit del Drive: blanco, negro y el rosa del casco; Montserrat |
| Cuenta de Karin | Creada (`karin`) | Creada (`karin`, coach y mantenimiento) |
| Pruebas | `npm run smoke`: 19 chequeos | `npm run smoke`: 40 chequeos |

Lo que falta, en orden:

1. **Contenido de Karin:** productos y precios reales en la tienda (hoy son de
   muestra), sus recetas, los ejercicios de cada programa y sus testimonios.
2. **Cobrar con Mercado Pago** (fase 4 del [plan general](./plan-web-y-app.md)).
3. **Salir:** contraseña segura, dominio `kafitness.com.ar` para la web y
   `app.` para la app, y visible en Google (fase 5).
4. Lo propio de la app está en [app/pendientes.md](./app/pendientes.md).

## De las dos

| Documento | Qué tiene |
|---|---|
| **[plan-web-y-app.md](./plan-web-y-app.md)** | **El plan general**: la web con tienda, la app aparte y el camino a la App Store. Dice qué fase sigue |
| [bitacora.md](./bitacora.md) | Qué se hizo y cuándo, con el commit de cada cosa |
| [marca.md](./marca.md) | Las dos identidades (la de la web y la de la app): nombre, voz, letras, colores, fotos, íconos y contacto |

## La web (`apps/web`)

| Documento | Qué tiene |
|---|---|
| [web/web.md](./web/web.md) | La página de inicio, el sitio y la tienda: el panel, el diseño, cómo funciona una compra y cómo se desarrolla |
| [web/plan-panel-diseno.md](./web/plan-panel-diseno.md) | Terminado: el panel con vista previa, borradores, letra por texto y fotos. Queda como registro de las decisiones |

## La app (`apps/entrenar`)

Las rutas como `src/…` son dentro de `apps/entrenar`.

| Documento | Qué tiene |
|---|---|
| [app/producto.md](./app/producto.md) | Para quién es la app, qué hace cada pantalla y las decisiones de producto |
| [app/diseno.md](./app/diseno.md) | Cómo se aplica el kit en la app: tokens, componentes y reglas |
| [app/coach-y-grupo.md](./app/coach-y-grupo.md) | Karin y sus alumnos: alta, invitación, permisos, panel, comentarios, ranking y desafíos |
| [app/plan-instrucciones-es.md](./app/plan-instrucciones-es.md) | Las instrucciones de los 1500 ejercicios en español: cómo se tradujeron y cómo se corrigen |
| [app/plan-panel-app.md](./app/plan-panel-app.md) | El panel de la app (`/panel`): qué se decidió, las fases y cómo se probó. Terminado y publicado |
| [app/gamificacion.md](./app/gamificacion.md) | XP, rangos, medallas y foto de perfil |
| [app/natacion.md](./app/natacion.md) | Las rutinas de natación por bloques |
| [app/arquitectura.md](./app/arquitectura.md) | Mapa del código, modelo de datos y lo que hay que saber de la infraestructura |
| [app/pendientes.md](./app/pendientes.md) | Lo que falta de la app |
| [app/plan-kit-guerreras.md](./app/plan-kit-guerreras.md) | Terminado: la app con el kit «Guerreras Fit», los programas y las recetas. Guarda las ideas pendientes de la referencia |

## Convenciones

- Los documentos y la interfaz van en español rioplatense (voseo). Lo que se ve
  en pantalla sale siempre de `src/i18n/`, nunca escrito en el componente.
- Los datos de la marca de la app (nombre, WhatsApp, redes, mail) salen de
  `src/lib/marca.ts`; los de la web, del panel (Sitio → Contacto y menú).
- Si cambia cómo funciona algo, se actualiza su documento en el mismo commit.
- Nada se da por bueno porque compile: la referencia es `npm run smoke`, en cada
  proyecto, y mirar la pantalla en un navegador.
- Los trabajos grandes se hacen con un plan escrito en `docs/`, que se sigue en
  orden y se va marcando. Nada se publica sin el visto bueno.
- Cuando hay una referencia (otra página, un kit), se replica su estructura tal
  cual con el diseño propio: no se reinterpreta ni se mezcla con otra cosa.
- Esta versión de Next.js tiene cambios incompatibles con las anteriores: antes
  de escribir código, leer la guía que corresponda en
  `node_modules/next/dist/docs/` (ver [AGENTS.md](../apps/entrenar/AGENTS.md)).
