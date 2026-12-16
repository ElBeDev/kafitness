/**
 * Genera los íconos de la app a partir del monograma KS del sitio de Karin
 * (docs/marca/monograma.svg, el favicon de kafitness.com.ar). Se corre desde
 * `apps/entrenar`, en una Mac (usa Georgia, la misma letra del favicon.png
 * del sitio) y con ImageMagick 7 para el .ico:
 *
 *   node scripts/marca/generar.mjs
 */
import { chromium } from "playwright";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// Fondo a sangre, sin esquinas redondeadas: iOS y Android recortan solos.
const svg = (lado, letra) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${lado}" height="${lado}">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#C2748C"/><stop offset="1" stop-color="#D0B584"/>
  </linearGradient></defs>
  <rect width="64" height="64" fill="#201C18"/>
  <text x="32" y="33" font-family="Georgia, serif" font-size="${letra}" font-weight="500" fill="url(#g)"
    text-anchor="middle" dominant-baseline="central" letter-spacing="-1">KS</text>
</svg>`;

// El maskable va más chico: Android recorta hasta un círculo del 80 %.
const SALIDAS = [
  ["src/app/icon.png", 512, 32],
  ["public/icon-512.png", 512, 32],
  ["public/icon-192.png", 192, 32],
  ["public/apple-touch-icon.png", 180, 32],
  ["public/icon-maskable-512.png", 512, 25],
  ["../../docs/marca/icono-1024.png", 1024, 32],
];

const browser = await chromium.launch();
const page = await browser.newPage();
async function dibujar(ruta, lado, letra) {
  await page.setViewportSize({ width: lado, height: lado });
  await page.setContent(`<style>*{margin:0}svg{display:block}</style>${svg(lado, letra)}`);
  await page.screenshot({ path: ruta });
}
for (const [ruta, lado, letra] of SALIDAS) await dibujar(ruta, lado, letra);

const tmp = mkdtempSync(join(tmpdir(), "marca-"));
await dibujar(join(tmp, "favicon.png"), 256, 36);
execFileSync("magick", [join(tmp, "favicon.png"), "-define", "icon:auto-resize=48,32,16", "src/app/favicon.ico"]);
rmSync(tmp, { recursive: true });
await browser.close();
console.log("listo");
