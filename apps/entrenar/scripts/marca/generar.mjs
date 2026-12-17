/**
 * Genera los íconos de la app a partir del casco de Guerreras Fit
 * (docs/marca/casco-1024.png, del kit de la app). Se corre desde
 * `apps/entrenar`, con ImageMagick 7:
 *
 *   node scripts/marca/generar.mjs
 */
import { execFileSync } from "node:child_process";

const CASCO = "../../docs/marca/casco-1024.png";

// [archivo, lado, cuánto del lado ocupa el casco]. Fondo blanco a sangre, sin
// esquinas redondeadas: iOS y Android recortan solos. El maskable va más
// chico porque Android recorta hasta un círculo del 80 %.
const SALIDAS = [
  ["src/app/icon.png", 512, 0.74],
  ["public/icon-512.png", 512, 0.74],
  ["public/icon-192.png", 192, 0.74],
  ["public/apple-touch-icon.png", 180, 0.74],
  ["public/icon-maskable-512.png", 512, 0.56],
  ["../../docs/marca/icono-1024.png", 1024, 0.74],
];

const dibujar = (ruta, lado, parte, extra = []) => {
  const casco = Math.round(lado * parte);
  execFileSync("magick", [
    CASCO, "-resize", `${casco}x${casco}`,
    "-background", "white", "-gravity", "center", "-extent", `${lado}x${lado}`, "-flatten",
    ...extra, ruta,
  ]);
};

for (const [ruta, lado, parte] of SALIDAS) dibujar(ruta, lado, parte);
dibujar("src/app/favicon.ico", 256, 0.86, ["-define", "icon:auto-resize=48,32,16"]);
console.log("listo");
