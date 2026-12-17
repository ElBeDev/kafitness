# Marca

Todo sale de <https://kafitness.com.ar> (la portada y `/links`), revisado el 16
de diciembre de 2026.
Es una sola para la web y la app. En la app, los datos viven en `src/lib/marca.ts` y los
colores en `src/app/globals.css`; en la web, en `src/sitio/sitio.css`.

## 1. Nombre y voz

- **KA Fitness** es la app: pestaña, pantalla de inicio, notificaciones y
  archivos que se descargan. Sale del dominio y del mail de Karin; el sitio en sí
  se firma "Karin Schröder". Se cambia en una sola línea (`MARCA.app`).
- **Karin Schröder** es la firma, en la letra de los titulares, igual que en la
  barra de la web (`Firma` en `src/components/Marca.tsx`).
- **Voz**: de vos, cálida y concreta. Sin promesas exageradas ni jerga.

Frases del sitio que usa la app:

| Frase | Dónde |
|---|---|
| El cambio que buscás es posible | Portada de login y del link de invitación, descripción al compartir |
| Entrenamiento, nutrición y mentalidad en un mismo lugar. Hábitos que se sostienen, resultados que duran. | Portada de login |
| Tu mejor versión se construye hábito a hábito | Recordatorio diario |
| Coach Fitness · Personal Trainer | Portada y pie |

## 2. Letras y colores

Las mismas en la web y en la app:

| Para qué | Letra |
|---|---|
| Títulos y números grandes | **Anton**, en mayúsculas |
| Acentos: etiquetas, antetítulos, entradas, precios | **Roboto Serif** ancha y fina |
| Todo lo demás | **Instrument Sans** |

Los colores también. Las dos van sobre crema, con la letra en tinta y el rosa
profundo como acento. En la web, el panel de contacto es el único bloque oscuro;
en la app, el oscuro existe sólo si la persona lo elige en Perfil.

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

## 3. Foto

`public/marca/karin.jpg` es un recorte (cabeza y hombros) de la foto de la
portada del sitio; el original está en `docs/marca/karin-original.jpg`. Para
rehacerlo:

```bash
magick ../../docs/marca/karin-original.jpg -crop 558x745+0+45 +repage -quality 86 public/marca/karin.jpg
```

⚠️ **Es temporal.** El código del sitio aclara que se tomó del Instagram de Karin
hasta que mande una foto profesional. Cuando llegue, se reemplaza el archivo con
el mismo nombre y se sube `VERSION` en `public/sw.js`.

## 4. Íconos e imagen para compartir

- El ícono es el monograma **KS** del favicon del sitio
  (`docs/marca/monograma.svg`), en degradado rosa a dorado sobre tinta. Se
  regeneran todos con `node scripts/marca/generar.mjs`.
- `src/app/opengraph-image.jpg` es la misma imagen que usa el sitio al
  compartirlo.

## 5. Contacto

| | |
|---|---|
| WhatsApp | +54 9 11 6053-1533 |
| Instagram | [@_karinschroder](https://instagram.com/_karinschroder) |
| TikTok | [@_karinschroder](https://tiktok.com/@_karinschroder) |
| Mail | kafitnessok@gmail.com |
