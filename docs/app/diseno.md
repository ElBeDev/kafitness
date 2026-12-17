# Diseño

La marca ([marca.md](../marca.md)) llevada a una app que se usa con una mano y
transpirando: las mismas letras y colores que la web, pero con números grandes y
botones cómodos.

## Tokens

Viven en `src/app/globals.css` y se usan como clases de Tailwind (`bg-surface`,
`text-muted`…). No se escriben colores a mano en los componentes.

| Token | Claro | Oscuro |
|---|---|---|
| `background` | `#F6F1E9` crema | `#201C18` tinta |
| `surface` / `-2` / `-3` | `#FFFCF7` / `#EFE5D6` / `#E2D3BE` | `#2B2621` / `#39332C` / `#4B433A` |
| `foreground` | `#201C18` | `#F6F1E9` |
| `accent` | `#9E4F6B` | `#EDA9BE` |
| `primary` (botón principal) | tinta sobre crema | crema sobre tinta |
| `danger` / `danger-solid` | `#B3261E` | `#FF8A7A` como texto, `#B3372C` como fondo |

### Los tres datos

| Dato | Color | Texto (`--ring-*`) claro / oscuro | Forma (`--arc-*`) |
|---|---|---|---|
| Carga | rosa | `#9E4F6B` / `#EDA9BE` | `#9E4F6B` → `#C2748C` |
| Series | dorado | `#80602F` / `#D0B584` | `#B0894F` → `#D0B584` |
| Días | tinta | `#201C18` / `#F6F1E9` | `#201C18` → `#59504A` |

El dorado del sitio no tiene contraste suficiente como texto sobre crema: por eso
el de texto es más oscuro que el de los anillos.

## Reglas

- **Títulos y números grandes** en Anton y en mayúsculas (`font-display`; los
  `h1`, `h2` y `h3` ya lo traen). Anton tiene un solo peso: no ponerle negrita.
  El resto en Instrument Sans.
- **`.eyebrow`** es el antetítulo de la web: la serif fina con su punto. Uno por
  pantalla, como mucho. **`.label`** es la etiqueta de sección y de métrica.
- **Esquinas** como en la web: tarjetas y campos apenas redondeados, botones de
  píldora.
- **La portada** de las pantallas de entrada (`Portada`) es la de la web en chico:
  la foto fundida con el fondo y el título en tinta, sin palabras de otro color.
- Sobre `bg-sets`, `bg-load` y `bg-warning` el texto va en `text-background`, que
  da contraste en los dos temas. Sobre rojo, `bg-danger-solid` con blanco.
- Rojo es sólo para errores, borrar y quien lleva mucho sin entrenar. El rosa es
  la marca y la carga: no significa alerta.
- Una sola tarjeta con sombra (`hero`) por pantalla.
- El vidrio (`.glass`) es para la barra de abajo, el cronómetro y los avisos.
- Los gifs del catálogo son dibujos sobre blanco: van en un recuadro blanco, que
  en oscuro se atenúa (`ExerciseThumb`).
- El estado nunca se dice sólo con color: lleva ícono o texto.

## Tema

La app va en claro, como la web. En Perfil se puede elegir oscuro, o que siga al
teléfono.

`data-theme="light"|"dark"` en `<html>` manda sobre la preferencia del sistema. Lo
pone `src/lib/theme-script.ts` antes del primer pintado, para que no parpadee, y
también ajusta el `theme-color`. Por eso los tokens oscuros están dos veces en
`globals.css`: si se cambia uno, se cambian los dos bloques.

La preferencia es por dispositivo y cerrar sesión la borra.

## Componentes

| Archivo | Qué tiene |
|---|---|
| `src/components/ui.tsx` | Tarjetas, botones, campos, cabecera, tiles de métrica, listas |
| `src/components/Marca.tsx` | `Firma` y `Portada` (foto, degradado y título) |
| `src/components/Rings.tsx` | Anillos en SVG: trío, individual y miniatura |
| `src/components/Juego.tsx` | Insignia de rango, tarjeta de rango y medallas |
| `src/components/LegalFooter.tsx` | Pie con la firma, el contacto y los legales |
