import { DICCIONARIOS } from "@/i18n/dicts";

/**
 * El equipo de cada ejercicio. En la base va como vino del catálogo (en inglés:
 * "dumbbell", "cable"…) y la etiqueta que se ve sale del diccionario, en
 * `ejercicios.equipos`, igual que las zonas del cuerpo. Lo que alguien escribió
 * a mano y no está en la lista se muestra tal cual.
 */

type ConEquipos = { ejercicios: { equipos: Record<string, string> } };

const mayuscula = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const llano = (s: string) =>
  s
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

/** Cómo se muestra un equipo. Sin diccionario cae al español. */
export function equipoLabel(value: string | null | undefined, t?: ConEquipos): string {
  if (!value) return "";
  const equipos = t?.ejercicios.equipos ?? DICCIONARIOS.es.ejercicios.equipos;
  return equipos[value.toLowerCase()] ?? mayuscula(value);
}

/**
 * De lo que se escribió en el panel al valor que se guarda. Si coincide con un
 * equipo conocido (por su nombre en cualquier idioma, sin importar acentos ni
 * mayúsculas) se guarda el del catálogo, para que el filtro los junte; si no,
 * queda lo escrito. `conocidos` son los valores que ya hay en la base.
 */
export function equipoDesde(escrito: string, conocidos: readonly string[]): string | null {
  const buscado = llano(escrito);
  if (!buscado) return null;
  for (const valor of conocidos) {
    const nombres = [valor, ...Object.values(DICCIONARIOS).map((d) => d.ejercicios.equipos[valor.toLowerCase()] ?? "")];
    if (nombres.some((n) => n && llano(n) === buscado)) return valor;
  }
  return escrito.trim().toLowerCase();
}
