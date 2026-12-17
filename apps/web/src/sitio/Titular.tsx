import React from 'react'

const palabrasDe = (texto: string) => texto.replaceAll('*', '').split(/\s+/).filter(Boolean)

/**
 * Parte un texto en letras para poder moverlas de a una. A los lectores de
 * pantalla les llega entero: letra por letra no se entendería.
 */
export function Partido({ palabras, desde = 0 }: { palabras: string[]; desde?: number }) {
  let i = desde
  return palabras.map((palabra, p) => (
    <React.Fragment key={p}>
      {p > 0 && ' '}
      <span className="palabra">
        {[...palabra].map((letra, l) => (
          <span key={l} data-letra={letra} style={{ '--i': i++ } as React.CSSProperties}>{letra}</span>
        ))}
      </span>
    </React.Fragment>
  ))
}

/** Un titular que entra letra por letra, desde abajo. Cada línea va en su renglón. */
export function Titular({
  lineas,
  como: Como = 'h2',
  className = '',
  style,
}: {
  lineas: string | string[]
  como?: 'h1' | 'h2'
  className?: string
  /** La letra propia de este título, si se le eligió una en el panel. */
  style?: React.CSSProperties
}) {
  const renglones = [lineas].flat().map(palabrasDe)
  const largo = (r: string[]) => r.join('').length
  return (
    <Como
      className={`titular ${className}`}
      style={{ ...style, '--n': renglones.reduce((s, r) => s + largo(r), 0) } as React.CSSProperties}
    >
      <span className="sr-only">{renglones.map((r) => r.join(' ')).join(' ')}</span>
      {renglones.map((r, i) => (
        <span className="titular__linea" aria-hidden key={i}>
          <Partido palabras={r} desde={renglones.slice(0, i).reduce((s, x) => s + largo(x), 0)} />
        </span>
      ))}
    </Como>
  )
}

/** Un enlace cuyas letras giran de a una al pasar el mouse. */
export const Letras = ({ texto }: { texto: string }) => (
  <span className="letras">
    <span className="sr-only">{texto}</span>
    <span aria-hidden><Partido palabras={palabrasDe(texto)} /></span>
  </span>
)

/**
 * Un párrafo que entra palabra por palabra. Con `alBajar`, las palabras se van
 * encendiendo a medida que se baja, y lo que va entre *asteriscos* sale en color.
 */
export function Parrafo({
  texto,
  className = '',
  alBajar,
  style,
}: {
  texto: string
  className?: string
  alBajar?: boolean
  style?: React.CSSProperties
}) {
  const palabras: { texto: string; destacado: boolean }[][] = [[]]
  texto.split('*').forEach((parte, i) =>
    parte.split(/(\s+)/).forEach((t) => {
      if (/^\s+$/.test(t)) palabras.push([])
      else if (t) palabras.at(-1)!.push({ texto: t, destacado: alBajar === true && i % 2 === 1 })
    }),
  )
  const llenas = palabras.filter((p) => p.length)
  return (
    <p className={`${alBajar ? 'enciende' : 'parrafo'} ${className}`} style={{ ...style, '--n': llenas.length } as React.CSSProperties}>
      {llenas.map((p, i) => (
        <React.Fragment key={i}>
          {i > 0 && ' '}
          <span style={{ '--i': i } as React.CSSProperties}>
            {p.map((t, j) => (t.destacado ? <em key={j}>{t.texto}</em> : t.texto))}
          </span>
        </React.Fragment>
      ))}
    </p>
  )
}
