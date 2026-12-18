# Plan: manejar la web desde el panel, con vista previa

**Estado: terminado y publicado el 17 de diciembre de 2026.**

Fue el documento que mandó para este trabajo: se siguió en orden y cada paso se
marcó acá cuando estuvo hecho y probado.

**Qué se pidió:** un panel tipo WordPress para manejar la landing sin tocar
código: cambiar fotos viendo cómo queda, y cambiar la tipografía y el tamaño de la
letra. Nació de dos pedidos puntuales: una foto de portada donde se vea mejor el
cuerpo, y una letra más delicada, no tan gruesa.

## 1. Lo que ya hay

La web corre sobre [Payload](https://payloadcms.com), que es eso mismo: un panel
tipo WordPress, en `/admin`. Hoy ya se editan ahí los textos, la foto de portada,
los botones del inicio, el menú, el contacto, los productos y los pedidos.

Lo que falta para lo que se pidió:

| Falta | Hoy |
|---|---|
| Ver cómo queda mientras se edita | Hay que guardar y abrir el sitio en otra pestaña. Lo guardado sale publicado al instante |
| Cambiar tipografía y tamaños | Están fijos en el código |
| Elegir bien el encuadre de una foto | La foto se recorta siempre desde arriba |
| Las fotos del kit a mano | La biblioteca del panel está vacía |
| Una cuenta para entrar | En producción no había ninguna. Se creó el 17 de diciembre de 2026 con `zsh crear-acceso.sh` |

## 2. Decisiones

| # | Decisión |
|---|---|
| D1 | **No se cambia de sistema.** Se completa Payload, que ya está andando, en vez de traer otro panel. |
| D2 | **Borrador y publicar.** Lo que se edita se guarda solo como borrador y se ve en la vista previa; el sitio cambia recién al tocar «Publicar». Hoy guardar es publicar. |
| D3 | **Tipografías de una lista**, no cualquiera: las que combinan con la marca y están probadas con el diseño. Cada una ajusta sola su tamaño para que los títulos sigan entrando. |
| D7 | **La letra se elige texto por texto** (fase 6), debajo de cada campo. Los ajustes globales de Diseño quedan sólo como base. |
| D4 | **Los tamaños van por pasos** (chico, normal, grande…), no por un número libre: así nada se rompe en el celular. |
| D5 | **El diseño de hoy es el valor por omisión.** Publicar este trabajo no cambia nada a la vista hasta que alguien toque el panel. |
| D6 | **La app no entra acá.** Este panel es de la web; la app tiene su kit fijo. |

## 3. Fases

### Fase 1 — Vista previa en vivo ✅
- [x] Borradores con guardado automático en Portada, Página de inicio y Contacto y menú.
- [x] La vista previa al lado del formulario, con tamaños de celular, tablet y computadora.
- [x] El sitio muestra el borrador sólo dentro de la vista previa; afuera, lo publicado.
- [x] La vista previa se refresca sola con cada cambio.
- [x] El sitio público se renueva sólo al publicar, no con cada borrador.

### Fase 2 — Diseño: tipografía y tamaños ✅
- [x] Sección nueva «Diseño» en el panel, con vista previa.
- [x] Letra de los títulos, a elegir de una lista (la actual y opciones más delicadas).
- [x] Grosor, tamaño, mayúsculas y espacio entre letras de los títulos.
- [x] Letra y tamaño del texto.
- [x] Color de acento, entre los de la marca.
- [x] Aplicado en todo el sitio: inicio, «Mi sitio web», tienda y pedido.

### Fase 3 — Fotos ✅
- [x] Punto de foco: se marca en la foto qué parte tiene que verse siempre, y la
      portada la encuadra ahí.
- [x] Las fotos del kit de Drive listas para cargar en la biblioteca del panel
      (`npm run fotos:kit`; son 10, en `apps/web/scripts/fotos-kit/`). Cargadas en local.
- [x] Probar el cambio de foto de portada con vista previa, en celular y computadora.

### Fase 4 — El panel, cómodo ✅
- [x] Accesos directos en la bienvenida: Diseño, Portada, Página de inicio.
- [x] Textos de ayuda en cada campo, en castellano.
- [x] El nombre y el ícono del panel al día.

### Fase 5 — Cierre ✅
- [x] Migración de la base y tipos generados.
- [x] `npm run smoke` en 19 de 19, lint y build.
- [x] Probado en un navegador: editar, ver la vista previa, publicar y ver el sitio.
- [x] `docs/web/web.md` al día.
- [x] Publicar, con el visto bueno. En línea desde el 17 de diciembre de 2026 (commit `c89d065`).
- [x] Cargar las fotos del kit en la biblioteca de producción, con el visto bueno. Son 10.

### Fase 6 — La letra de cada texto, por separado ✅
Pedido después de probar la fase 2: los ajustes globales obligan a «andarle
atinando», y no todos los títulos tienen el mismo tamaño ni la misma forma. Cada
texto tiene que poder cambiarse solo.
- [x] Debajo de cada título y cada texto, en Portada y en Página de inicio, un
      desplegable «Letra» con: tipografía, tamaño, grosor, mayúsculas y color.
- [x] Vale sólo para ese texto. Lo que no se toca queda «como está».
- [x] Textos con letra propia. En Portada: título, antetítulo y bajada del
      inicio; frase grande, primer párrafo y texto de Sobre mí; nombres y textos
      de los servicios; título, títulos de los pilares, textos y frase grande del
      método; título y citas de los testimonios; la cinta; título y texto del
      cierre. En Página de inicio: nombre, frase y botones.
- [x] El tamaño es relativo al del diseño («más chico», «más grande»), así sigue
      adaptándose al celular.
- [x] Diseño queda como la base de todo el sitio, para quien quiera cambiar todo
      de una vez. No hace falta tocarlo.
- [x] Migración, vista previa probada en un navegador, prueba en 19 de 19 y build.
- [x] Publicar, con el visto bueno. En línea desde el 17 de diciembre de 2026 (commit `aa8abca`).

- [x] Arreglo tras el primer uso real: «Fino» no hacía nada porque la letra
      original trae un solo grosor. Ahora el grosor elegido se respeta siempre,
      cambiando a una tipografía parecida si hace falta.

Son 20 desplegables: 17 en Portada y 3 en Página de inicio. El campo del panel está
en `src/globals/letra.ts` y lo aplica `src/sitio/letra.ts`.

## 4. Lo que queda afuera

- Mover o agregar secciones de la portada arrastrando: hoy el orden es fijo. Las
  páginas sueltas («Páginas») sí se arman con bloques.
- Subir una tipografía propia.
- Editar la app desde este panel.

## 5. Cómo se trabaja

- Se sigue el orden de las fases. Cada paso se marca acá en el mismo cambio.
- Cada fase termina probada en un navegador, no sólo compilando.
- Nada se publica sin el visto bueno.
