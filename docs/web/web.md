# La web y la tienda

Vive en `apps/web`. Es [Payload](https://payloadcms.com/docs) 3.97 sobre Next.js:
el sitio, la tienda y el panel son un solo proyecto.

| | |
|---|---|
| En línea | <https://kafitness-web.vercel.app>, escondida de Google hasta el cambio de dominio |
| Panel | `/admin` |
| Vercel | Proyecto `kafitness-web`, carpeta raíz `apps/web`, funciones en São Paulo |
| Base | Neon `kafitness-web-db`, plan gratuito. Separada de la base de la app |
| Fotos | Vercel Blob `kafitness-fotos`, público |

Cada push a `main` que toque `apps/web` aplica las migraciones y publica.

## Primera cuenta del panel

Para crear de una vez la cuenta de Karin acá y en la app de entrenamiento, desde
la raíz del repo: `zsh crear-acceso.sh`. Ya está creada (usuario `karin`, desde el
17 de diciembre de 2026); el mismo comando le cambia la contraseña. Lo que sigue
es sólo para la web.

No hay registro público. En `apps/web`, desde una terminal:

```bash
npm run admin:alta
```

Pregunta usuario y contraseña (6 caracteres o más). Si la cuenta ya existe, le
cambia la contraseña: es también la forma de recuperarla, porque todavía no hay
envío de mails y «¿Olvidaste tu contraseña?» no llega a ningún lado. Las demás
cuentas se crean desde el panel, en Equipo.

Payload deja que el primero que llega se haga administrador. Está cerrado en
`src/proxy.ts`: no sacarlo.

## Direcciones

| Dirección | Qué es |
|---|---|
| `/` | La página de inicio: foto, nombre, frase y botones. Sin barra ni pie |
| `/links` | Redirige a `/`. Es la que está en la bio de Instagram |
| `/sitio` | «Mi sitio web»: portada, sobre mí, servicios, método, testimonios y contacto |
| `/tienda`, `/tienda/<producto>` | El catálogo y cada producto |
| `/pedido`, `/pedido/listo` | Los datos de quien compra y la confirmación |
| `/<página>` | Las páginas sueltas que se arman en el panel |
| `/admin` | El panel |

## Qué se maneja desde el panel

| Sección | Para qué |
|---|---|
| Tienda → Productos | Planes, asesorías y productos con envío: precio, stock, fotos y opciones |
| Tienda → Pedidos | Quién compró. Se marca el pago y el estado |
| Tienda → Categorías | Los filtros de la tienda |
| Sitio → Página de inicio | Lo primero que se ve al entrar (`/`): foto, frase y botones. Es la de la bio de Instagram |
| Sitio → Portada | Textos, foto y testimonios de «Mi sitio web» (`/sitio`), cada texto con su «Letra» |
| Sitio → Diseño | La base de letra, tamaños y color para todo el sitio. No hace falta tocarla |
| Sitio → Imágenes | La biblioteca de fotos. Ahí se marca el punto de foco de cada una |
| Sitio → Contacto y menú | WhatsApp, mail, redes y menú |
| Sitio → Páginas | Páginas nuevas, con bloques |
| Sitio → Formularios y Respuestas | Formularios para poner en una página |

### Borrador, vista previa y publicar

Página de inicio, Portada, Diseño y Contacto y menú se editan con **vista previa**:
el botón del ojo abre el sitio al lado del formulario, en tamaño de celular,
tablet o computadora. Lo que se escribe se guarda solo como **borrador** y la
vista previa lo muestra al instante; el sitio de verdad cambia recién al tocar
**«Publicar cambios»**. En «Versiones» queda el historial para volver atrás.

Quien usó la vista previa sigue viendo el borrador en ese navegador, con un aviso
abajo y un «Salir». Los productos, los pedidos y las categorías no tienen
borrador: lo que se guarda ahí se ve al momento.

### La letra de cada texto

En Página de inicio y en Portada, debajo de cada título y cada texto hay un
desplegable **«Letra»**: tipografía, tamaño, grosor, mayúsculas y color sólo para
ese texto. Lo que se deja vacío queda «como está». El tamaño es relativo al del
diseño («más chico», «más grande»), así sigue adaptándose al celular.

- El campo es `letra()` en `src/globals/letra.ts`; para sumarle un «Letra» a otro
  texto se agrega ahí donde está su campo y se aplica en la página con
  `letraDeTitulo` o `letraDeTexto` (`src/sitio/letra.ts`).
- El grosor elegido manda. Anton y Bebas Neue traen un solo grosor: si se pide uno
  más liviano se usa Oswald, que tiene la misma forma (`conGrosor`, en
  `src/sitio/opciones.ts`). En los textos comunes, para «Fino» y «Extra negrita»
  se usa Hanken.
- Todo sale de listas cerradas (`src/sitio/opciones.ts`). Cada tipografía sabe
  cuánto más ancha es que la original y los títulos se achican solos para seguir
  entrando. Para sumar una: agregarla en `opciones.ts` y en `src/sitio/fuentes.ts`.

**Diseño** es la base de todo el sitio (letra de títulos y de texto, grosor,
tamaño, espacio entre letras, mayúsculas y color de acento), por si se quiere
cambiar todo de una vez. No hace falta tocarla.

### Fotos

En Imágenes, al abrir una foto y tocar «Editar imagen», se marca el **punto de
foco**: es lo que queda a la vista cuando la foto se recorta (en la portada cambia
mucho entre celular y computadora). `npm run fotos:kit` carga en la biblioteca las
10 fotos de Karin del kit de Drive.

## Cómo funciona una compra

1. El carrito vive en la base; el navegador guarda su número y una clave.
2. `/pedido` pide los datos y, si hay algo con envío, la dirección.
3. El medio de pago es «a coordinar» (`src/pagos/acordar.ts`): el pedido entra al
   panel con pago «A coordinar», se descuenta el stock y la persona pasa a
   WhatsApp con el número de pedido.

Todo medio de pago tiene que usar `src/pagos/validarCompra.ts`, que vuelve a leer
productos, precios y stock de la base. **El plugin no alcanza**: no revisa el stock
de las variantes ni conoce los productos de muestra.

Mercado Pago se suma como otro adaptador igual a `acordar.ts`. El pedido se
confirma consultando el pago a Mercado Pago, nunca por la vuelta del navegador.

## Dónde está cada cosa

```
src/globals/        Portada, Links, Diseño y Ajustes, con el diseño y los textos originales por omisión
src/collections/    Productos, categorías, páginas, imágenes y equipo
src/plugins/        Configuración de la tienda, los formularios y las fotos
src/pagos/          Medios de pago y validación de la compra
src/sitio/          Estilos, letras, barra, pie, titulares, animaciones y lo que se
                    elige en el panel (opciones, letra, estilo, vista previa)
src/tienda/         Componentes y estilos de la tienda
src/panel/          Logo y bienvenida del panel
src/app/(app)/      «Mi sitio web» (/sitio), la tienda y las páginas sueltas
src/app/(enlaces)/  El inicio (/), sin barra ni pie. /links redirige ahí
src/migrations/     Cambios de la base
scripts/            Copia local, cuenta del panel, productos de muestra y fotos del kit
tests/smoke.ts      La prueba de compra (19 chequeos)
```

## Diseño

Toma como referencia <https://www.sebastianlundberg.dk>, con los colores y los
textos de Karin. Las letras están en [marca.md](../marca.md).

- `src/sitio/sitio.css` tiene la base y la portada; `src/tienda/tienda.css`, la
  tienda.
- **El inicio (`/`) es una página aparte**, igual a la `/links` del sitio original:
  foto redonda, nombre, frase, botones y redes, en una columna angosta. Tiene su
  propia hoja, `src/sitio/links.css`. El sitio completo empieza en `/sitio`.
- **La pantalla de entrada** (`src/sitio/Telon.tsx` y `telon.css`) es rosa, con el
  nombre en gigante que sube letra por letra. Sale al llegar al inicio o a
  `/sitio` desde afuera; moviéndose por el sitio no se repite.
- **Todo el sitio va sobre el crema de la marca.** No se alternan secciones
  claras y oscuras. El único bloque oscuro es el panel de contacto, que da
  vuelta `--texto`, `--suave`, `--raya` y `--acento`: usar esas variables y no un
  color fijo.
- **El rosa va en cosas chicas** (puntos, números, la entrada de «Sobre mí»),
  nunca en una palabra suelta de un título. La excepción es la frase grande del
  método, que se enciende al bajar.
- **`.fila`** pone la etiqueta a la izquierda y el contenido a la derecha.
- `src/sitio/Titular.tsx` mueve los textos: `Titular` letra por letra, `Parrafo`
  palabra por palabra y `Letras` para los enlaces que giran.
- Anton, la letra de fábrica de los títulos, va apretada (`letter-spacing:
  -0.032em`) y tiene un solo peso. Con menos de 1.13 de interlineado, las tildes
  tocan la línea de arriba.
- Los títulos no fijan su letra, peso, tamaño ni mayúsculas: los leen de
  variables (`--display`, `--titulo-peso`, `--titulo-escala`, `--titulo-caja`,
  `--titulo-espacio`) para que el panel pueda cambiarlos. Un título nuevo tiene
  que hacer lo mismo.
- La cinta repite el texto del botón principal de la portada.
- El formulario de contacto no guarda nada: arma el mensaje y abre WhatsApp.
- Sin testimonios cargados, la sección no aparece.

## Desarrollo

```bash
cd apps/web
npm install
npm run local
```

Abre <http://localhost:3000> con su propia base (necesita `brew install
postgresql@14`), los productos de muestra y una cuenta de prueba: usuario
**Karin**, contraseña **123456**. Sólo existe y sólo funciona en esa computadora.
Ctrl+C lo apaga y borrar `apps/web/.local` empieza de cero.

- ⚠️ `npm run dev` a secas usa `.env.local` (lo baja `vercel env pull`), que
  **apunta a la base publicada**.
- Cambios en colecciones o globales: `npm run db:generate -- <nombre>` y después
  `npm run generate:types`. Si se agregan componentes al panel,
  `npm run generate:importmap`.
- `npm run smoke` hace una compra completa en un navegador y prueba lo que no se
  puede. Crea sus productos y pedidos y los borra; mientras corre, se ven en la
  tienda.
- Los precios se guardan en centavos (`priceInARS`).
- Las fotos se achican al subirlas (200, 900 y hasta 2000 px, en WebP). No se usa el
  optimizador de imágenes de Vercel: el cupo del plan gratuito es de toda la
  cuenta y, cuando se acaba, responde 402 y las fotos desaparecen.
- Payload va fijo en 3.97.0, todos sus paquetes a la vez. La plantilla de tienda
  está en beta: leer los cambios antes de actualizar.

## Antes de que reemplace al sitio actual

El sitio se esconde de Google hasta que la variable `SITIO_PUBLICO` valga `1` en
Vercel. Se prende junto con el cambio de dominio (fase 5 del
[plan](../plan-web-y-app.md)).
