/**
 * Qué foto lleva cada rutina (docs/app/plan-kit-guerreras.md, D5). Las fotos
 * son las del kit, en public/marca/. No se guarda nada en la base: sale del
 * nombre y del id, así que una misma rutina tiene siempre la misma.
 */

/** Programas del kit con portada propia: el nombre ya viene escrito en la foto. */
const CON_VARIANTES = ["start", "train", "fast", "booty"] as const;

/** Fotos de Karin sin texto, para las rutinas que no son de un programa. */
const SIN_TEXTO = [
  "start-1", "train-3", "fast-1", "moove-3", "start-3", "train-1", "fast-3", "sentadilla", "moove-1",
  "start-2", "train-4", "fast-2", "patada", "train-2", "fast-4", "moove-2", "start-4",
];

/**
 * Los programas del kit, con el nombre que hay que ponerle a la rutina para que
 * lleve su portada. Son los del nivel 1; el nivel 2 se arma agregando «2».
 */
export const PROGRAMAS = [
  "Start Home", "Start Gym", "Train Home", "Train Gym", "Moove",
  "Fast Home", "Fast Gym", "Booty Home", "Booty Gym", "Extras",
] as const;

/** Compara nombres sin mayúsculas, tildes ni espacios de más. */
export const mismoNombre = (a: string, b: string) => limpiar(a).trim() === limpiar(b).trim();

export type PortadaRutina = {
  src: string;
  /** La foto ya dice el nombre del programa: no hace falta escribirlo encima. */
  conNombre: boolean;
};

function limpiar(texto: string) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function numeroDe(id: string): number {
  let n = 0;
  for (let i = 0; i < id.length; i++) n = (n * 31 + id.charCodeAt(i)) >>> 0;
  return n;
}

export function portadaDe(rutina: { id: string; name: string }): PortadaRutina {
  const nombre = limpiar(rutina.name);
  const tiene = (palabra: RegExp) => palabra.test(nombre);
  const programa = (archivo: string): PortadaRutina => ({ src: `/marca/programas/${archivo}.webp`, conNombre: true });

  if (tiene(/\bextras?\b/)) return programa("extras");
  if (tiene(/\bmoo?ve\b/)) {
    const nivel = Number(nombre.match(/\b([123])\b/)?.[1] ?? 1);
    return programa(`moove-${nivel}`);
  }
  for (const p of CON_VARIANTES) {
    if (!tiene(new RegExp(`\\b${p}\\b`))) continue;
    // 1 y 2 son el nivel 1 (Home y Gym); 3 y 4, el nivel 2.
    const gym = tiene(/\b(gym|gimnasio)\b/);
    const nivel2 = tiene(/\b(2|ii)\b/);
    return programa(`${p}-${(nivel2 ? 2 : 0) + (gym ? 2 : 1)}`);
  }
  return { src: `/marca/fotos/${SIN_TEXTO[numeroDe(rutina.id) % SIN_TEXTO.length]}.webp`, conNombre: false };
}
