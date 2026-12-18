# Plan: web con tienda, y app aparte

Arrancó el 16 de diciembre de 2026. Es el documento que manda sobre qué se hace
y en qué orden: cada paso se marca acá cuando está hecho y probado.

## 1. A dónde vamos

Lo digital de Karin pasa a ser **dos productos separados**, cada uno con su
identidad ([marca.md](./marca.md)):

| | **La web** | **La app** |
|---|---|---|
| Para quién | Cualquiera que llega por Instagram o Google | Los alumnos de Karin |
| Nombre | Karin Schröder | Guerreras Fit |
| Qué hace | Presenta a Karin, publica y **vende** | Entrenar, ver el progreso, los desafíos y las recetas |
| Dirección | `kafitness.com.ar` (hoy <https://kafitness-web.vercel.app>) | `app.kafitness.com.ar` (hoy <https://kafitness-seven.vercel.app>), y después la App Store |
| Quién la maneja | Karin, desde un panel tipo WordPress | Karin, desde `/panel` |
| Carpeta | `apps/web` | `apps/entrenar` |

Cada una tiene su proyecto de Vercel y su base. Si una se cae o se cambia, la otra
sigue.

## 2. Lo que hay hoy

Al 17 de diciembre de 2026 ([bitácora](./bitacora.md)):

- **La web nueva**, publicada en <https://kafitness-web.vercel.app> y escondida de
  Google: página de inicio con los botones, «Mi sitio web» en `/sitio`, tienda con
  productos de muestra y panel con vista previa.
- **La app**, publicada en <https://kafitness-seven.vercel.app>, con el nombre
  Guerreras Fit.
- **El sitio viejo de Karin**, en Netlify, que todavía es el que responde en
  `kafitness.com.ar`. Son dos páginas hechas en HTML sin panel: la portada y
  `/links`, la de la bio de Instagram. La web nueva conserva las dos direcciones:
  `/links` lleva al inicio.

### Qué muestra Karin en Instagram

Revisado el 16 de diciembre de 2026, [@_karinschroder](https://instagram.com/_karinschroder):

- Se presenta como *"Fitness & Recetas"*: recetas, gym y suplementos.
- Vende **planes online, para gym o para casa** ("Entrená conmigo").
- Publica **recetas** con proteína: avena tiramisú, trufas proteicas, wrap de
  atún, "5 comidas con proteína". Es contenido ideal para la web.
- Muestra **suplementos** en colaboración con la tienda Diziplina: Star Nutrition,
  pancakes proteicos de Granger, IronBar y un shaker.
- No publica precios.

## 3. Con qué se hace la tienda

**[Payload](https://payloadcms.com)**, con su plantilla oficial de ecommerce. No
se hace de cero: ya trae panel, productos con variantes y stock, carrito, pedidos,
compra sin cuenta, cuentas de clientes, páginas por bloques, medios, SEO y roles.

| Opción | Por qué sí o no |
|---|---|
| **Payload** | Abierto (MIT) y activo. Panel en español. Corre en el mismo Vercel y Neon, sin otro servidor. Se puede copiar el diseño del sitio tal cual |
| WooCommerce | Es WordPress de verdad, con Mercado Pago listo. Pide otro hosting, mantener plugins y rehacer el diseño como tema |
| Medusa | Tienda muy completa, pero necesita un servidor propio y no maneja páginas ni contenido |
| Shopify / Tiendanube | Lo más rápido, pero con cuota mensual y sin control del código, que es lo que se busca |

A tener en cuenta: la plantilla dice **beta**. Se fija la versión y se prueba antes
de cada actualización. Y **no trae Mercado Pago**: hay que escribir esa conexión
sobre la interfaz de pagos que ofrece. Se sacó lo que no hacía falta: Stripe, el
tema oscuro y las cuentas de clientes (se compra sin registrarse).

## 4. Qué se vende

| Producto | Tipo | Qué pasa al pagar |
|---|---|---|
| Plan de entrenamiento, gym o casa | Servicio | Karin recibe el aviso y suma a la persona a la app |
| Asesoría en suplementos | Servicio | Karin la contacta |
| Suplementos y accesorios | Físico, con stock y envío | Karin lo despacha |

Los productos que se cargan al principio son **de muestra**: salen de lo que
muestra su Instagram, con precios inventados, llevan la etiqueta "Muestra" y no se
pueden comprar. Los reales los carga Karin.

## 5. Fases

### Fase 0 — Ordenar ✅
- [x] Docs al día y este plan.

### Fase 1 — Separar ✅
- [x] La app pasa a `apps/entrenar`, sin cambios para quien la usa.
- [x] Vercel publica la app desde esa carpeta.

### Fase 1 bis — Todo separado, misma marca ✅
- [x] Documentación partida en `docs/web` y `docs/app`; arriba queda sólo lo común.
- [x] La app con su identidad propia, Guerreras Fit: logo, colores, fotos,
      programas y recetas ([plan](./app/plan-kit-guerreras.md)).

### Fase 2 — La web, copiada como está ✅
- [x] Payload en `apps/web`, con base y almacenamiento propios.
- [x] La portada y `/links` iguales al sitio actual. Comparadas píxel a píxel:
      menos de 0,05 % de diferencia, que es «Tienda» y el carrito en la barra.
- [x] Textos, foto y contacto editables desde el panel.
- [x] Publicada en una dirección provisoria, oculta a Google.

### Fase 3 — La tienda ✅
- [x] Catálogo, producto, carrito y pedido, con el diseño del sitio, en español y
      en pesos.
- [x] Productos de muestra.
- [x] Panel en español, con lo que Karin necesita a mano.
- [x] Pago «a coordinar con Karin»: el pedido entra al panel y se arregla por
      WhatsApp. Permite abrir la tienda antes de tener Mercado Pago.

### Fase 3 bis — Diseño nuevo y panel completo ✅
- [x] Diseño nuevo, con <https://www.sebastianlundberg.dk> de referencia y los
      colores de Karin, sobre crema.
- [x] El inicio (`/`) es la página de los botones, aparte, con el de Suplementos.
      El sitio completo vive en `/sitio`.
- [x] Panel con vista previa, borradores y «Publicar cambios»
      ([plan](./web/plan-panel-diseno.md)).
- [x] La letra de cada texto se elige por separado; fotos con punto de foco y las
      del kit en la biblioteca.

### Fase 4 — Cobrar con Mercado Pago
- [x] Cuenta de Karin en el panel (`zsh crear-acceso.sh`). Creada el 17 de
      diciembre de 2026.
- [ ] Checkout Pro: la persona paga en Mercado Pago y vuelve.
- [ ] El pedido se confirma **consultando el pago a Mercado Pago**, nunca porque
      alguien volvió a la página de "gracias".
- [ ] Mails de confirmación, a quien compra y a Karin.
- [ ] Envíos: zonas, costo y retiro.
- [ ] Legales de la tienda: arrepentimiento, cambios y privacidad.

### Fase 5 — Salir
- [ ] **Cambiar la contraseña de Karin** en los dos paneles por una segura, con
      `zsh crear-acceso.sh`. La de las pruebas es corta, y el panel de la tienda va
      a tener datos de clientes.
- [ ] Productos y precios reales, cargados con Karin.
- [ ] Compra de prueba de punta a punta.
- [ ] `kafitness.com.ar` apunta a la web nueva y `app.` a la app. El sitio de
      Netlify se apaga recién cuando la nueva funcione.
- [ ] Visible en Google.

### Fase 6 — La web y la app se hablan
- [ ] Quien compra un plan recibe su invitación a la app.
- [x] Recetas en la app (17 de diciembre de 2026). Las carga Karin.
- [ ] Recetas en la web.
- [ ] Cuentas de clientes, si hacen falta.

### Fase 7 — App de verdad para iPhone
- [ ] API propia en `apps/entrenar`, con las reglas que ya viven en `src/server/`.
- El panel de Karin (`/panel`) **no entra en la app de las tiendas**: se queda como
  web. La app nativa sólo lee lo que se carga ahí, así que sumar una receta o
  corregir un ejercicio no pide versión nueva ni revisión
  ([app/plan-panel-app.md](./app/plan-panel-app.md), decisión P2).
- [ ] App nativa con Expo (React Native) en `apps/ios`.
- [ ] Borrar la cuenta desde la app.
- [ ] TestFlight con algunos alumnos, y después la App Store.

## 6. Lo que pide Apple, y por qué conviene separar ahora

Según las [reglas de la App Store](https://developer.apple.com/app-store/review/guidelines/)
(versión del 16 de octubre de 2026):

- **No alcanza con meter la web en una app** (4.2): tiene que ser más que un sitio
  empaquetado. Por eso la fase 7 es nativa.
- **Lo que se desbloquea dentro de la app se cobra con Apple** (3.1.1). Un plan
  escrito que se compra en la web y se abre en la app probablemente entre ahí.
- **Fuera de Estados Unidos la app no puede invitar a comprar en la web** (3.1.1(a)).
- **Los productos físicos van por fuera de Apple** (3.1.3(e)), y el entrenamiento
  uno a uno en tiempo real también puede (3.1.3(d)).
- Si se puede crear una cuenta, **se tiene que poder borrar desde la app**
  (5.1.1(v)).

Consecuencia: la tienda vive sólo en la web y la app no muestra precios ni links de
compra. Cómo tratar los planes es el punto más delicado y las reglas no lo
resuelven del todo: **hay que consultarlo con Apple antes de empezar la fase 7**.

## 7. Lo que hace falta de afuera

| Qué | Quién | Para la fase |
|---|---|---|
| Productos, precios y fotos reales | Karin | 5 |
| Sus recetas, y los ejercicios de cada programa | Karin | La app |
| Sus testimonios, reales y con permiso | Karin | La web |
| Si los suplementos los vende ella o la tienda con la que colabora | Karin | 4 |
| Cuenta de Mercado Pago de vendedor y sus credenciales | Karin | 4 |
| Zonas y costos de envío | Karin | 4 |
| Monotributo o CUIT, y revisión legal de la tienda | Karin y su contador | 4 |
| Un servicio para mandar mails | A elegir | 4 |
| Acceso al DNS de `kafitness.com.ar` (hoy en Netlify) | Quien armó el sitio | 5 |
| Cuenta de desarrollador de Apple (pago anual) | Karin | 7 |
