import type React from 'react'

import type { Diseno } from '@/payload-types'
import { LETRAS, type NombreLetra } from './opciones'

/** Lo que guarda un desplegable «Letra» del panel (src/globals/letra.ts). */
export type Letra =
  | { fuente?: string | null; tamano?: string | null; grosor?: string | null; caja?: string | null; color?: string | null }
  | null
  | undefined

type Aplicada = { className?: string; style?: React.CSSProperties }

const fuenteDe = (nombre?: string | null) => (nombre && nombre in LETRAS ? LETRAS[nombre as NombreLetra] : null)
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
  const propia = fuenteDe(l.fuente)
  const fuente = propia ?? fuenteDe(base?.letraTitulos) ?? LETRAS.anton
  const style: Record<string, unknown> = { ...comun(l) }
  if (propia) style['--display'] = `var(${propia.variable}), sans-serif`
  if (l.grosor || propia) style['--titulo-peso'] = acotar(Number(l.grosor ?? base?.grosorTitulos ?? 400), fuente.pesos)
  if (l.tamano || propia) {
    const deBase = (Number(base?.tamanoTitulos ?? 100) || 100) / 100
    style['--titulo-escala'] = Number(((deBase * (Number(l.tamano ?? 100) || 100)) / 100 / fuente.ancho).toFixed(3))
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
  if (fuente) style.fontFamily = `var(${fuente.variable}), system-ui, sans-serif`
  if (l.grosor) style.fontWeight = fuente ? acotar(Number(l.grosor), fuente.pesos) : Number(l.grosor)
  if (l.tamano) style['--escala'] = (Number(l.tamano) || 100) / 100
  const aplicada = limpio(style)
  return l.tamano && !conTamanoPropio ? { ...aplicada, className: 'escala' } : aplicada
}

/** Junta la clase de un elemento con la que pide su letra. */
export const con = (clase: string, a: Aplicada) => ({ className: [clase, a.className].filter(Boolean).join(' '), style: a.style })
