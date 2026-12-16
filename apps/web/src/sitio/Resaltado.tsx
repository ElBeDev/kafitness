import React from 'react'

/** Escribe `*esto*` destacado, con la etiqueta y la clase que pida cada sección. */
export function Resaltado({
  texto,
  como: Como = 'b',
  className,
}: {
  texto: string
  como?: 'b' | 'i' | 'span'
  className?: string
}) {
  return texto.split(/\*([^*]+)\*/).map((parte, i) =>
    i % 2 ? (
      <Como key={i} className={className}>
        {parte}
      </Como>
    ) : (
      <React.Fragment key={i}>{parte}</React.Fragment>
    ),
  )
}
