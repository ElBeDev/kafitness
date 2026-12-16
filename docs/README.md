# Documentación de KA Fitness

| Documento | Qué tiene |
|---|---|
| **[plan-web-y-app.md](./plan-web-y-app.md)** | **El plan en curso**: la web con tienda, la app aparte y el camino a la App Store |
| [web.md](./web.md) | El sitio y la tienda: el panel, cómo funciona una compra y cómo se desarrolla |

De la app de entrenamiento (las rutas como `src/…` son dentro de `apps/entrenar`):

| Documento | Qué tiene |
|---|---|
| [producto.md](./producto.md) | Para quién es la app, qué hace cada pantalla y las decisiones de producto |
| [marca.md](./marca.md) | Lo que se tomó de kafitness.com.ar: nombre, voz, letras, colores, foto, íconos y datos de contacto |
| [diseno.md](./diseno.md) | Cómo se aplica la marca en la app: tokens, componentes y reglas |
| [coach-y-grupo.md](./coach-y-grupo.md) | Karin y sus alumnos: alta, invitación, permisos, panel, comentarios, ranking y desafíos |
| [gamificacion.md](./gamificacion.md) | XP, rangos, medallas y foto de perfil |
| [natacion.md](./natacion.md) | Las rutinas de natación por bloques |
| [arquitectura.md](./arquitectura.md) | Mapa del código, modelo de datos y lo que hay que saber de la infraestructura |
| [pendientes.md](./pendientes.md) | Lo que falta, empezando por lo que bloquea la publicación |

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
