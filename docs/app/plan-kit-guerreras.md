# Plan: la app con el kit «Guerreras Fit»

**Estado: terminado y publicado el 17 de diciembre de 2026.** Quedan abiertas sólo
las ideas de la sección 4, que no eran parte del plan.

Fue el documento que mandó para este trabajo: se siguió en orden y cada paso se
marcó acá cuando estuvo hecho y probado.

**Origen del material:** la carpeta de Drive «APP FIT»
(<https://drive.google.com/drive/folders/1XZZh1vegv0UAiX5uAy8fK7N3kwxUuwpt>).

## 1. Qué hay en la carpeta

| Carpeta | Qué trae | Cantidad |
|---|---|---|
| LOGO | El casco con penacho rosa, «Guerreras Fit», en PNG transparente y JPG (4267 px) | 2 |
| INICIO | 5 portadas armadas, 3 fotos sueltas de Karin, fondo gris de cemento, botón «Empezá hoy» (rosa y blanco), flechas (grises y rosas), maqueta de celular, tipografía Montserrat | 16 |
| RUTINAS | Portadas de programas con el nombre ya escrito: Start, Train, Fast y Booty (Home y Gym, niveles 1 y 2), Moove (sin elementos, 1 a 3) y Extras. Verticales, y 4 horizontales | 24 |
| RECETAS | Portadas de 8 categorías, en vertical y horizontal: Desayunos y meriendas, Almuerzos y cenas, Ensaladas y aderezos, Meal prep, Vegan, Snacks, Postres, Bebidas | 16 |
| PRUEBA GRATUITA, NUTRICIÓN, GUÍA DE USO, EXTRAS | Vacías | 0 |
| Video (4 min 38 s) | Grabación de pantalla de **otra** app, Shefit (de otra entrenadora): su publicidad, su página, su cuestionario de alta y sus planes | 1 |

Lo que el kit define:

- **Colores:** rosa fucsia del logo `#EA0975`, rosa del botón `#F568A7`, negro,
  blanco y gris de cemento.
- **Letra:** Montserrat. Los títulos van en extra negrita, cursiva y mayúsculas
  («ENTRENEMOS JUNTAS, GUERRERA»), con la última palabra sólo en contorno.
- **Formas:** una ola que corta la foto, botón de píldora con borde, flechas en
  triple.
- **Las maquetas** muestran la app en blanco, con el casco arriba a la izquierda,
  la grilla de rutinas de a dos con foto, y el rosa en lo activo.

## 2. Decisiones

Confirmadas el 17 de diciembre de 2026.

| # | Decisión | Estado |
|---|---|---|
| D1 | **La app toma la identidad del kit** (blanco y gris, rosa fucsia, negro, Montserrat) y deja el crema con Anton que se le puso hoy. Ese diseño queda sólo para la web. | Confirmada |
| D2 | **La app pasa a llamarse «Guerreras Fit»**: pestaña, pantalla de inicio, notificaciones y textos. | Confirmada |
| D3 | **El video de Shefit es sólo referencia** de estructura e ideas. No se copian sus textos, fotos, nombres ni marca. | Firme |
| D4 | **Al repo van las imágenes achicadas**, no los originales (pesan 150 MB). Los originales quedan en el Drive. | Firme |
| D5 | **Portada de cada rutina:** si el nombre coincide con un programa del kit (Start, Train, Moove, Fast, Booty, Extras), lleva su portada. Las demás llevan una foto de Karin sin texto, siempre la misma para la misma rutina. No se le pide nada a Karin ni se toca la base. | Firme, se revisa en la fase 4 |
| D7 | **Tiene que congeniar con la web.** Cambian los colores y la letra, pero se mantienen sus formas: títulos grandes en mayúsculas, antetítulo con punto, botones de píldora, esquinas apenas redondeadas, superficies planas y un solo color de acento. | Confirmada |
| D6 | **Recetas se arma con cargador:** el Drive trae las portadas de las categorías pero ninguna receta, así que la sección sale con las categorías y Karin las va cargando desde la app. No se inventa contenido. | Confirmada |

## 3. Fases

### Fase 0 — Inventario ✅
- [x] Recorrer la carpeta y bajar el material a una carpeta temporal.
- [x] Ver el video cuadro por cuadro y anotar qué muestra.
- [x] Este plan.

### Fase 1 — El material, al repo ✅
Nada cambia a la vista todavía.
- [x] Logo del casco en `apps/entrenar/public/marca/`, transparente, en 2 tamaños.
- [x] Fotos de Karin sin texto (las 3 de INICIO) y el fondo de cemento.
- [x] Las 24 portadas de programas, en WebP de 720 px de ancho.
- [x] Recortes sin texto de esas portadas, para las rutinas que no son de un programa.
- [x] Las 16 portadas de recetas, guardadas para la fase 6.
- [x] Anotar acá qué archivo es cada cosa y cuánto pesa todo.

Todo está en `apps/entrenar/public/marca/` y pesa 5,7 MB (los originales, 150 MB):

| Qué | Dónde | Notas |
|---|---|---|
| Casco | `casco-512.png`, `casco-160.png` | Transparente, recortado al dibujo |
| Fondo de cemento | `fondo-cemento.webp` | El gris de las portadas |
| Fotos sin texto | `fotos/portada.webp`, `sentadilla.webp`, `patada.webp` | Las de INICIO. `portada` es la de «Entrenemos juntas» |
| Recortes sin texto | `fotos/start-1…4`, `train-1…4`, `moove-1…3`, `fast-1…4` | La parte de arriba de cada portada de programa, sin el nombre |
| Portadas de programas | `programas/start-1…4`, `train-1…4`, `moove-1…3`, `fast-1…4`, `booty-1…4`, `extras` | Con el nombre escrito. Impares de Start, Train, Fast y Booty son Home; pares, Gym. 1 y 2 son nivel 1; 3 y 4, nivel 2 |
| Portadas horizontales | `programas/start-horizontal-21`, `-22`, `fast-horizontal-23`, `-24` | 21 y 23 son Home; 22 y 24, Gym |
| Recetas | `recetas/v-1…8` (verticales), `h-09…16` (horizontales) | En orden: Desayunos y meriendas, Almuerzos y cenas, Ensaladas y aderezos, Meal prep, Vegan, Snacks, Postres, Bebidas |

No se bajaron al repo el zip de Montserrat (se usa la de Google Fonts), las
portadas ya armadas ni la maqueta del celular (son referencia), ni el video.

### Fase 2 — Identidad ✅
- [x] Colores en `src/app/globals.css`: fondo blanco, superficies grises, acento
      rosa, texto negro. Los tres datos (carga, series, días) con la paleta nueva.
- [x] Tema oscuro en negro con el mismo rosa, sólo si se elige en Perfil.
- [x] Montserrat en `src/app/layout.tsx`; títulos en extra negrita cursiva.
- [x] Botones, etiquetas y esquinas como en las maquetas.
- [x] Casco en la barra de arriba y en la firma (`src/components/Marca.tsx`).
- [x] Nombre «Guerreras Fit» en `src/lib/marca.ts`, el manifest y los textos.
- [x] Íconos de la app y colores del manifest con el casco.
- [x] Imagen para compartir el link, con una foto del kit.
- [x] Revisar todas las pantallas en claro y oscuro.

Notas: el rosa como texto es `#D6066A` (el del casco, `#EA0975`, no llega al
contraste mínimo sobre blanco). La palabra en contorno se dibuja con un filtro,
porque con borde de texto Montserrat muestra las uniones de cada letra. El casco
va siempre sobre un círculo blanco para que no se pierda en oscuro.


### Fase 3 — Las pantallas de entrada ✅
- [x] Portada de login como «portada 1» del kit: foto, ola, «Entrenemos juntas,
      guerrera» con la última palabra en contorno, flechas y botón «Empezá hoy».
- [x] Versión baja para registro y para el link de invitación.
- [x] Textos en `src/i18n` (español e inglés).

### Fase 4 — Rutinas con fotos ✅
- [x] Regla de portada (D5) en `src/lib/`.
- [x] Lista de rutinas en grilla de a dos, con foto, como la maqueta.
- [x] Foto grande en la cabecera de cada rutina.
- [x] En Hoy, la rutina del día como tarjeta con foto y botón de empezar.

### Fase 5 — Inicio ✅
Ideas tomadas de la referencia, con lo que la app ya tiene.
- [x] Saludo con el nombre.
- [x] La semana a la vista, con los días entrenados marcados.
- [x] Orden: rutina de hoy o entrenamiento en curso, después anillos y rango.

### Fase 6 — Recetas ✅
Pedida el 17 de diciembre de 2026: una sección de recetas en el menú de abajo.
El Drive trae las portadas de las 8 categorías, pero **ninguna receta escrita**
(se revisó dos veces: Recetas tiene sólo las 16 portadas; Nutrición, Extras y
Guía de uso están vacías). Por eso la sección se arma con el cargador incluido.
- [x] Tabla de recetas en la base: categoría, título, foto, tiempo, porciones,
      ingredientes, preparación y nota. Cada receta es del coach que la cargó.
- [x] «Recetas» en el menú de abajo.
- [x] Pantalla de categorías con las 8 portadas del kit y cuántas recetas tiene cada una.
- [x] Lista de cada categoría y pantalla de la receta.
- [x] Cargador para el coach: agregar, editar y borrar, con foto opcional.
- [x] Cada alumna ve las recetas de su coach; sin coach, la invitación a sumarse.
- [x] Textos en español e inglés.
- [x] Prueba de humo ampliada, lint y build.
- [x] Publicar, con el visto bueno. En línea desde el 17 de diciembre de 2026 (commit `c441f0d`).

Dónde está cada cosa: las tablas `recipes` y `recipe_photos` en
`src/db/schema.ts`; la regla de quién ve qué en `src/server/recetas.ts`; las
pantallas en `src/app/recetas/`; las categorías y sus portadas en
`src/lib/recetas.ts`. La foto la achica el teléfono antes de subirla y se guarda
en la base, como la de perfil. La prueba de humo quedó en 35 chequeos.

No se inventan recetas: las carga Karin. Hasta entonces cada categoría dice que
todavía no hay nada.

### Fase 7 — Cierre ✅
- [x] `docs/marca.md` y `docs/app/diseno.md` al día: la app con su identidad.
- [x] `npm run smoke` en 31 de 31, lint y build.
- [x] Capturas de cada pantalla, claro y oscuro.
- [x] Publicar, con el visto bueno. En línea desde el 17 de diciembre de 2026 (commit `0001293`).

### Fase 8 — Que no se vea vacía ✅
Una cuenta sin rutinas no mostraba ninguna foto: las portadas sólo salían con las
rutinas. Lo notó el primer uso real, con la cuenta de Karin recién creada.
- [x] En Rutinas, los programas del kit a la vista (Start, Train, Moove, Fast,
      Booty y Extras, con Home y Gym) aunque no haya ninguna rutina.
- [x] Para el coach, tocar un programa crea la rutina con ese nombre y su portada.
      Los que ya creó no se repiten.
- [x] Para una alumna sin rutinas, tocar un programa se lo pide a Karin por WhatsApp.
- [x] En Inicio, sin rutinas, una foto y el acceso a los programas en vez del
      recuadro vacío.
- [x] Prueba en 31 de 31 y capturas de las dos vistas (coach y alumna).

Los programas son los diez del nivel 1 (`PROGRAMAS`, en `src/lib/portadas.ts`). El
nivel 2 se arma creando la rutina con el mismo nombre y un «2» al final.

## 4. Lo que muestra la referencia y la app no tiene

No entra en este plan. Queda anotado para decidir después, una cosa por vez.

| Idea | Qué haría falta |
|---|---|
| Cuestionario de alta (cuánto venís entrenando, qué días, tu nombre) | Guardar las respuestas y usarlas para sugerir la rutina |
| «Tu camino»: nivel y cuántos entrenamientos faltan para el siguiente | Ya hay rangos y XP; sería presentarlos así |
| Calendario del mes con los días entrenados | Los datos ya están; falta la pantalla |
| Programas cortos en video | Videos de Karin y dónde alojarlos |
| Nutrición: calorías según el objetivo, cómo armar el plato | Contenido y criterio de Karin |
| Planes mensual, trimestral y anual con Mercado Pago | Está en la fase 4 del [plan general](../plan-web-y-app.md), del lado de la tienda |
| Comunidad de WhatsApp | Un link; lo decide Karin |

## 5. Cómo se trabaja

- Se sigue el orden de las fases. No se empieza una sin cerrar la anterior.
- Cada paso se marca acá en el mismo cambio que lo hace.
- Cada fase termina con la app recorrida en un navegador, no sólo compilando.
- Nada se publica sin el visto bueno.
