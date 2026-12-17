import type React from 'react'

import type { Diseno } from '@/payload-types'
import { LETRAS, conGrosor, type NombreLetra } from './opciones'

/** Lo que guarda un desplegable «Letra» del panel (src/globals/letra.ts). */
export type Letra =
  | { fuente?: string | null; tamano?: string | null; grosor?: string | null; caja?: string | null; color?: string | null }
  | null
  | undefined

type Aplicada = { className?: string; style?: React.CSSProperties }

const nombreDe = (nombre?: string | null) => (nombre && nombre in LETRAS ? (nombre as NombreLetra) : null)
const fuenteDe = (nombre?: string | null) => (nombreDe(nombre) ? LETRAS[nombreDe(nombre)!] : null)
const acotar = (n: number, [min, max]: readonly [number, number]) => Math.min(max, Math.max(min, n))
const comun = (l: NonNullable<Letra>): React.CSSProperties => ({
  ...(l.caja ? { textTransform: l.caja === 'mayusculas' ? 'uppercase' : 'none' } : {}),
  ...(l.color ? { color: l.color } : {}),
})
const limpio = (style: Record<string, unknown>): Aplicada =>
  Object.keys(style).length ? { style: style as React.CSSProperties } : {}

/**
 * Para los títulos grandes (los que usan la letra de títulos). Como cada
 * tipografía tiene otro ancho, el tamaño se compensa para que el título siga
 * entrando: por eso hace falta saber cuál es la de base, la de Diseño.
 */
export function letraDeTitulo(l: Letra, base: Diseno | null | undefined): Aplicada {
  if (!l) return {}
  const deBase = nombreDe(base?.letraTitulos) ?? 'anton'
  const elegida = nombreDe(l.fuente)
  // El grosor pedido manda: si la letra no lo tiene, se cambia por una que sí.
  const { nombre, peso } = l.grosor
    ? conGrosor(elegida ?? deBase, Number(l.grosor))
    : { nombre: elegida ?? deBase, peso: acotar(Number(base?.grosorTitulos ?? 400), LETRAS[elegida ?? deBase].pesos) }
  const fuente = LETRAS[nombre]
  const cambiaLetra = nombre !== deBase
  const style: Record<string, unknown> = { ...comun(l) }
  if (cambiaLetra) style['--display'] = `var(${fuente.variable}), sans-serif`
  if (l.grosor || cambiaLetra) style['--titulo-peso'] = peso
  if (l.tamano || cambiaLetra) {
    const escalaBase = (Number(base?.tamanoTitulos ?? 100) || 100) / 100
    style['--titulo-escala'] = Number(((escalaBase * (Number(l.tamano ?? 100) || 100)) / 100 / fuente.ancho).toFixed(3))
  }
  if (l.caja) style['--titulo-caja'] = l.caja === 'mayusculas' ? 'uppercase' : 'none'
  return limpio(style)
}

/**
 * Para los demás textos. `conTamanoPropio` es para los que ya tienen un tamaño
 * en la hoja de estilos (los destacados en serif): ésos leen `--escala` solos;
 * el resto necesita la clase `escala`.
 */
export function letraDeTexto(l: Letra, conTamanoPropio = false): Aplicada {
  if (!l) return {}
  const fuente = fuenteDe(l.fuente)
  const style: Record<string, unknown> = { ...comun(l) }
  const elegida = nombreDe(l.fuente)
  // Sin tipografía elegida, los textos comunes van en la de leer, que no tiene
  // ni «Fino» ni «Extra negrita»: para esos se usa Hanken, que es muy parecida.
  const fueraDeRango = !elegida && !conTamanoPropio && l.grosor && (Number(l.grosor) < 400 || Number(l.grosor) > 700)
  const resuelta = l.grosor
    ? elegida
      ? conGrosor(elegida, Number(l.grosor))
      : fueraDeRango
        ? { nombre: 'hanken' as const, peso: Number(l.grosor) }
        : null
    : null
  const familia = resuelta ? LETRAS[resuelta.nombre] : fuente
  if (familia) style.fontFamily = `var(${familia.variable}), system-ui, sans-serif`
  if (l.grosor) style.fontWeight = resuelta ? resuelta.peso : Number(l.grosor)
  if (l.tamano) style['--escala'] = (Number(l.tamano) || 100) / 100
  const aplicada = limpio(style)
  return l.tamano && !conTamanoPropio ? { ...aplicada, className: 'escala' } : aplicada
}

/** Junta la clase de un elemento con la que pide su letra. */
export const con = (clase: string, a: Aplicada) => ({ className: [clase, a.className].filter(Boolean).join(' '), style: a.style })
