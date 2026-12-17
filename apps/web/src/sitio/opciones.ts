/**
 * Lo que se puede elegir en Diseño (src/globals/Diseno.ts). Son datos sueltos, sin
 * nada de Next: los leen el panel, que también corre en scripts, y el sitio.
 */

/**
 * Letras para los títulos. `ancho` es cuánto más ancha corre que Anton con el
 * mismo tamaño: el sitio achica los títulos en esa proporción para que sigan
 * entrando en su lugar. `pesos` es el grosor mínimo y máximo que trae la letra.
 */
export const LETRAS_TITULOS = {
  anton: { nombre: 'Anton · gruesa y condensada (la original)', variable: '--font-anton', ancho: 1, pesos: [400, 400] },
  bebas: { nombre: 'Bebas Neue · condensada y más fina', variable: '--font-bebas', ancho: 0.9, pesos: [400, 400] },
  oswald: { nombre: 'Oswald · condensada, con el grosor que elijas', variable: '--font-oswald', ancho: 1.05, pesos: [200, 700] },
  montserrat: { nombre: 'Montserrat · ancha y moderna (la de la app)', variable: '--font-montserrat', ancho: 1.5, pesos: [100, 900] },
  playfair: { nombre: 'Playfair Display · serif elegante', variable: '--font-playfair', ancho: 1.36, pesos: [400, 900] },
  cormorant: { nombre: 'Cormorant · serif fina y delicada', variable: '--font-cormorant', ancho: 1.32, pesos: [300, 700] },
} as const

export const LETRAS_TEXTO = {
  instrument: { nombre: 'Instrument Sans (la original)', variable: '--font-instrument' },
  montserrat: { nombre: 'Montserrat (la de la app)', variable: '--font-montserrat' },
  hanken: { nombre: 'Hanken Grotesk', variable: '--font-hanken' },
  dm: { nombre: 'DM Sans', variable: '--font-dm' },
} as const

export const GROSORES = [
  { label: 'Fino', value: '300' },
  { label: 'Normal', value: '400' },
  { label: 'Medio', value: '500' },
  { label: 'Seminegrita', value: '600' },
  { label: 'Negrita', value: '700' },
  { label: 'Extra negrita', value: '800' },
] as const

export const TAMANOS_TITULOS = [
  { label: 'Muy chico', value: '70' },
  { label: 'Chico', value: '85' },
  { label: 'Normal', value: '100' },
  { label: 'Grande', value: '112' },
] as const

export const TAMANOS_TEXTO = [
  { label: 'Chico', value: '94' },
  { label: 'Normal', value: '100' },
  { label: 'Grande', value: '109' },
  { label: 'Muy grande', value: '118' },
] as const

export const ESPACIOS = [
  { label: 'Apretado (el original)', value: '-0.032em' },
  { label: 'Normal', value: '0em' },
  { label: 'Abierto', value: '0.04em' },
] as const

/** Colores de acento, todos de la marca y legibles sobre crema. */
export const ACENTOS = [
  { label: 'Rosa profundo (el original)', value: '#9E4F6B' },
  { label: 'Rosa', value: '#B4587A' },
  { label: 'Dorado', value: '#80602F' },
  { label: 'Tinta (sin color)', value: '#201C18' },
] as const

export type LetraTitulos = keyof typeof LETRAS_TITULOS
export type LetraTexto = keyof typeof LETRAS_TEXTO

/**
 * Todas las letras, para elegir la de un texto puntual (src/globals/letra.ts).
 * A las de leer se les calcula también el ancho, por si van en un título.
 */
export const LETRAS = {
  ...LETRAS_TITULOS,
  instrument: { nombre: 'Instrument Sans · la de leer', variable: '--font-instrument', ancho: 1.45, pesos: [400, 700] },
  hanken: { nombre: 'Hanken Grotesk · de leer, más redonda', variable: '--font-hanken', ancho: 1.42, pesos: [100, 900] },
  dm: { nombre: 'DM Sans · de leer, geométrica', variable: '--font-dm', ancho: 1.45, pesos: [100, 900] },
  serif: { nombre: 'Roboto Serif · la serif fina de los destacados', variable: '--font-acentos', ancho: 1.6, pesos: [100, 900] },
} as const

/** Tamaño de un texto puntual, respecto del que trae el diseño. */
export const TAMANOS_RELATIVOS = [
  { label: 'Mucho más chico', value: '60' },
  { label: 'Más chico', value: '80' },
  { label: 'Un poco más chico', value: '90' },
  { label: 'Un poco más grande', value: '110' },
  { label: 'Más grande', value: '125' },
  { label: 'Mucho más grande', value: '150' },
] as const

export const CAJAS = [
  { label: 'Todo en mayúsculas', value: 'mayusculas' },
  { label: 'Como está escrito', value: 'normal' },
] as const

export const COLORES = [
  { label: 'Tinta', value: '#201C18' },
  { label: 'Rosa profundo', value: '#9E4F6B' },
  { label: 'Rosa', value: '#B4587A' },
  { label: 'Dorado', value: '#80602F' },
  { label: 'Gris', value: '#6B625B' },
] as const

export type NombreLetra = keyof typeof LETRAS

/**
 * Anton y Bebas Neue traen un solo grosor. Si a un texto con una de ellas se le
 * pide uno más liviano, se usa Oswald, que tiene la misma forma condensada y
 * todos los grosores. De «Negrita» para arriba queda la original, que ya es la
 * más gruesa.
 */
export function conGrosor(nombre: NombreLetra, peso: number): { nombre: NombreLetra; peso: number } {
  const [min, max] = LETRAS[nombre].pesos
  if (min !== max) return { nombre, peso: Math.min(max, Math.max(min, peso)) }
  if (peso >= 700) return { nombre, peso: min }
  return { nombre: 'oswald', peso: Math.max(LETRAS.oswald.pesos[0], peso) }
}
