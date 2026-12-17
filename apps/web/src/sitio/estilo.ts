import type React from 'react'

import type { Diseno } from '@/payload-types'
import { LETRAS_TEXTO, LETRAS_TITULOS } from './opciones'

/**
 * Lo elegido en Diseño, como variables de CSS para el <html>. Las hojas de
 * estilo (sitio.css, links.css, telon.css) leen estas variables y, si faltan,
 * usan el diseño original.
 */
export function estiloDe(d: Diseno | null | undefined): React.CSSProperties {
  const titulos = LETRAS_TITULOS[(d?.letraTitulos ?? 'anton') as keyof typeof LETRAS_TITULOS] ?? LETRAS_TITULOS.anton
  const texto = LETRAS_TEXTO[(d?.letraTexto ?? 'instrument') as keyof typeof LETRAS_TEXTO] ?? LETRAS_TEXTO.instrument
  const [min, max] = titulos.pesos
  const peso = Math.min(max, Math.max(min, Number(d?.grosorTitulos ?? 400) || 400))
  const escala = (Number(d?.tamanoTitulos ?? 100) || 100) / 100 / titulos.ancho
  const acento = d?.acento || '#9E4F6B'
  return {
    '--display': `var(${titulos.variable}), Impact, sans-serif`,
    '--sans': `var(${texto.variable}), system-ui, sans-serif`,
    '--titulo-peso': peso,
    '--titulo-escala': Number(escala.toFixed(3)),
    '--titulo-espacio': d?.espacioTitulos || '-0.032em',
    '--titulo-caja': d?.mayusculas === false ? 'none' : 'uppercase',
    '--rosa-hondo': acento,
    fontSize: `${Number(d?.tamanoTexto ?? 100) || 100}%`,
  } as React.CSSProperties
}
