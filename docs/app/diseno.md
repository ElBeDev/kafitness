# Diseño

El kit de Guerreras Fit ([marca.md](../marca.md)) llevado a una app que se usa con
una mano y transpirando: blanco, negro y el rosa del casco, con las fotos de
Karin, números grandes y botones cómodos. Congenia con la web en las formas, no
en los colores.

## Tokens

Viven en `src/app/globals.css` y se usan como clases de Tailwind (`bg-surface`,
`text-muted`…). No se escriben colores a mano en los componentes; la excepción es
lo que va encima de una foto, que es siempre blanco.

| Token | Claro | Oscuro |
|---|---|---|
| `background` | `#FFFFFF` | `#0B0B0B` |
| `surface` / `-2` / `-3` | `#FFFFFF` / `#F2F2F3` / `#E4E4E7` | `#161616` / `#222224` / `#333336` |
| `foreground` | `#0B0B0B` | `#FFFFFF` |
| `accent` | `#D6066A` | `#F568A7` |
| `primary` (botón principal) | negro sobre blanco | blanco sobre negro |
| `danger` / `danger-solid` | `#C62828` | `#FF8A7A` como texto, `#B3372C` como fondo |

### Los tres datos

| Dato | Color | Texto (`--ring-*`) claro / oscuro | Forma (`--arc-*`) |
|---|---|---|---|
| Carga | rosa | `#D6066A` / `#F568A7` | `#EA0975` → `#F568A7` |
| Series | negro (blanco en oscuro) | `#0B0B0B` / `#FFFFFF` | `#0B0B0B` → `#55555A` |
| Días | gris | `#6B6B70` / `#A1A1A6` | `#8E8E93` → `#C7C7CC` |

El rosa del casco no llega al contraste mínimo como texto sobre blanco: por eso
el de texto es apenas más oscuro que el de las formas.

## Reglas

- **Títulos y números grandes** en Montserrat extra negrita, cursiva y
  mayúsculas (`font-display`; los `h1`, `h2` y `h3` ya lo traen). El resto, en
  Montserrat normal.
- **`.eyebrow`** es el antetítulo, con su punto. Uno por pantalla, como mucho.
  **`.label`** es la etiqueta de sección y de métrica.
- **`.boton-kit`** es el botón del kit: píldora con borde y mayúsculas. Va en la
  portada; los demás botones son píldoras llenas.
- **`.contorno`** deja una palabra sólo en borde, como «GUERRERA». Usa un filtro
  que está en `Portada`: sólo funciona donde ese filtro está en la página.
- **Esquinas** como en la web: tarjetas y campos apenas redondeados, botones de
  píldora.
- **El casco** (`Casco`) va arriba a la izquierda en las pantallas principales,
  siempre sobre un círculo blanco para que no se pierda en oscuro.
- **La portada** de las pantallas de entrada (`Portada`) es la del kit: la foto,
  la ola que la corta, el título con la última palabra en contorno y, en la de
  login, las flechas y el botón «Empezá hoy».
- **Cada rutina lleva foto** (`PortadaRutina`, `MiniaturaRutina`). La regla está
  en `src/lib/portadas.ts`; no se guarda nada en la base.
- **Rutinas nunca queda vacía:** debajo van los programas del kit con su portada
  (`src/app/rutinas/Programas.tsx`). El coach toca uno y queda creada la rutina;
  una alumna sin rutinas se lo pide a Karin por WhatsApp.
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

La app va en claro. En Perfil se puede elegir oscuro, o que siga al teléfono.

`data-theme="light"|"dark"` en `<html>` manda sobre la preferencia del sistema. Lo
pone `src/lib/theme-script.ts` antes del primer pintado, para que no parpadee, y
también ajusta el `theme-color`. Por eso los tokens oscuros están dos veces en
`globals.css`: si se cambia uno, se cambian los dos bloques.

La preferencia es por dispositivo y cerrar sesión la borra.

## Componentes

| Archivo | Qué tiene |
|---|---|
| `src/components/ui.tsx` | Tarjetas, botones, campos, cabecera, tiles de métrica, listas |
| `src/components/Marca.tsx` | `Casco`, `Logo`, `Firma` y `Portada` (foto, ola y título) |
| `src/components/PortadaRutina.tsx` | La foto de cada rutina, grande y en miniatura |
| `src/components/Rings.tsx` | Anillos en SVG: trío, individual y miniatura |
| `src/components/Juego.tsx` | Insignia de rango, tarjeta de rango y medallas |
| `src/components/LegalFooter.tsx` | Pie con la firma, el contacto y los legales |
