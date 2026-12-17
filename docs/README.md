# Documentación de KA Fitness

Está separada como el código: lo de la web en `web/`, lo de la app en `app/`, y
acá arriba sólo lo que es de las dos.

## De las dos

| Documento | Qué tiene |
|---|---|
| **[plan-web-y-app.md](./plan-web-y-app.md)** | **El plan en curso**: la web con tienda, la app aparte y el camino a la App Store |
| [marca.md](./marca.md) | Nombre, voz, letras, colores, foto, íconos y datos de contacto. Es la misma en la web y en la app |

## La web (`apps/web`)

| Documento | Qué tiene |
|---|---|
| **[web/plan-panel-diseno.md](./web/plan-panel-diseno.md)** | **En curso:** manejar la web desde el panel, con vista previa, tipografía y fotos |
| [web/web.md](./web/web.md) | La página de inicio, el sitio y la tienda: el panel, el diseño, cómo funciona una compra y cómo se desarrolla |

## La app (`apps/entrenar`)

Las rutas como `src/…` son dentro de `apps/entrenar`.

| Documento | Qué tiene |
|---|---|
| **[app/plan-kit-guerreras.md](./app/plan-kit-guerreras.md)** | **En curso:** la app con el kit «Guerreras Fit» (logo, fotos, colores), fase por fase |
| [app/producto.md](./app/producto.md) | Para quién es la app, qué hace cada pantalla y las decisiones de producto |
| [app/diseno.md](./app/diseno.md) | Cómo se aplica la marca en la app: tokens, componentes y reglas |
| [app/coach-y-grupo.md](./app/coach-y-grupo.md) | Karin y sus alumnos: alta, invitación, permisos, panel, comentarios, ranking y desafíos |
| [app/gamificacion.md](./app/gamificacion.md) | XP, rangos, medallas y foto de perfil |
| [app/natacion.md](./app/natacion.md) | Las rutinas de natación por bloques |
| [app/arquitectura.md](./app/arquitectura.md) | Mapa del código, modelo de datos y lo que hay que saber de la infraestructura |
| [app/pendientes.md](./app/pendientes.md) | Lo que falta, empezando por lo que bloquea la publicación |

## Convenciones

- Los documentos y la interfaz van en español rioplatense (voseo). Lo que se ve
  en pantalla sale siempre de `src/i18n/`, nunca escrito en el componente.
- Los datos de la marca (nombre, WhatsApp, redes, mail) salen de
  `src/lib/marca.ts`.
- Si cambia cómo funciona algo, se actualiza su documento en el mismo commit.
- Nada se da por bueno porque compile: la referencia es `npm run smoke`.
- Esta versión de Next.js tiene cambios incompatibles con las anteriores: antes
  de escribir código, leer la guía que corresponda en
  `node_modules/next/dist/docs/` (ver [AGENTS.md](../apps/entrenar/AGENTS.md)).
