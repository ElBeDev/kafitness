# Marca

Karin tiene **dos identidades**, una por producto:

| | La web | La app |
|---|---|---|
| Nombre | Karin Schröder | **Guerreras Fit** |
| De dónde sale | <https://kafitness.com.ar> (la portada y `/links`), revisado el 16 de diciembre de 2026 | El kit de la carpeta de Drive «APP FIT», del 17 de diciembre de 2026 ([plan](./app/plan-kit-guerreras.md)) |
| Dónde vive | `apps/web/src/sitio/sitio.css` | `apps/entrenar/src/lib/marca.ts` y `src/app/globals.css` |

Cambian los colores y la letra, pero comparten las formas: títulos grandes en
mayúsculas, antetítulo con punto, botones de píldora, esquinas apenas
redondeadas, superficies planas y un solo color de acento.

## 1. Nombre y voz

- **Guerreras Fit** es la app: pestaña, pantalla de inicio, notificaciones y
  archivos que se descargan. Se cambia en una sola línea (`MARCA.app`).
- **Karin Schröder** es la firma, en la letra de los títulos (`Firma` en
  `src/components/Marca.tsx`), y el nombre de la web.
- **Voz**: de vos, cálida y concreta. Sin promesas exageradas ni jerga. En la
  app le habla a «guerrera».

Frases que usa la app:

| Frase | Dónde |
|---|---|
| Entrenemos juntas, guerrera | Portada de login y del link de invitación, imagen al compartir |
| Empezá hoy | Botón de la portada |
| Tu mejor versión se construye hábito a hábito | Recordatorio diario |
| Coach Fitness · Personal Trainer | Pie |

No se usan las cifras de las portadas del kit («+500 entrenamientos, +100
recetas»): la app todavía no las tiene.

## 2. Letras y colores

| Para qué | Web | App |
|---|---|---|
| Títulos y números grandes | **Anton**, en mayúsculas (se puede cambiar texto por texto desde el panel) | **Montserrat** extra negrita, cursiva y mayúsculas |
| Acentos: etiquetas, entradas, precios | **Roboto Serif** ancha y fina | — |
| Todo lo demás | **Instrument Sans** | **Montserrat** |

### La app

| Color | Valor | Uso |
|---|---|---|
| Rosa del casco | `#EA0975` | Acento en formas: anillos, botones, lo activo |
| Rosa para leer | `#D6066A` | El mismo, apenas más oscuro, cuando es texto sobre blanco |
| Rosa claro | `#F568A7` | El del botón del kit; acento en el tema oscuro |
| Negro | `#0B0B0B` | Texto, botón principal y fondo del tema oscuro |
| Blanco | `#FFFFFF` | Fondo |
| Grises | `#F2F2F3`, `#E4E4E7`, `#8E8E93` | Superficies y texto tenue |

### La web

La web va sobre crema, con la letra en tinta y el rosa profundo como acento; el
panel de contacto es el único bloque oscuro.

| Color | Valor | Uso en el sitio |
|---|---|---|
| Crema | `#F6F1E9` | Fondo |
| Crema 2 | `#EFE5D6` | Secciones con tinte |
| Tinta | `#201C18` | Texto y secciones oscuras |
| Rosa profundo | `#9E4F6B` | Acento |
| Rosa | `#C2748C` | Acento vivo |
| Rosa claro | `#EDA9BE` | Acento sobre foto u oscuro |
| Dorado | `#B0894F` | Apoyo |
| Dorado suave | `#D0B584` | Apoyo sobre oscuro |

## 3. Fotos

**La app** usa las fotos del kit, achicadas, en `apps/entrenar/public/marca/`
(el detalle de cada archivo está en el [plan](./app/plan-kit-guerreras.md)). Los
originales quedan en el Drive. Cada rutina lleva una: la de su programa si el
nombre coincide (Start, Train, Moove, Fast, Booty, Extras) o una foto de Karin
sin texto (`src/lib/portadas.ts`).

**La web** usa por omisión `apps/web/public/karin.jpg`, la foto de la portada del
sitio original (`docs/marca/karin-original.jpg`), tomada del Instagram de Karin.
Se cambia desde el panel (Sitio → Portada): en la biblioteca ya están 10 fotos del
kit (`apps/web/scripts/fotos-kit/`), y a cada una se le marca el punto de foco.

## 4. Íconos e imagen para compartir

- **App:** el ícono es el casco de Guerreras Fit sobre blanco
  (`docs/marca/casco-1024.png`). Se regeneran todos con
  `node scripts/marca/generar.mjs`. `src/app/opengraph-image.jpg` es una foto del
  kit con «Entrenemos juntas, guerrera».
- **Web:** el monograma **KS** (`docs/marca/monograma.svg`), en degradado rosa a
  dorado sobre tinta.

## 5. Contacto

| | |
|---|---|
| WhatsApp | +54 9 11 6053-1533 |
| Instagram | [@_karinschroder](https://instagram.com/_karinschroder) |
| TikTok | [@_karinschroder](https://tiktok.com/@_karinschroder) |
| Mail | kafitnessok@gmail.com |
