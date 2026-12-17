'use client'

import React, { useRef } from 'react'

import { FlechaLarga } from './Iconos'

type Testimonio = { id?: string | null; nombre: string; texto: string }

/** Las tarjetas se deslizan con el dedo; con mouse, además, con las flechas. */
export function Testimonios({ lista, letra }: { lista: Testimonio[]; letra?: React.CSSProperties }) {
  const pista = useRef<HTMLDivElement>(null)
  const mover = (sentido: 1 | -1) => {
    const el = pista.current
    if (el) el.scrollBy({ left: sentido * ((el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 0) })
  }
  return (
    <>
      {lista.length > 1 && (
        <div className="testi__flechas">
          <button type="button" className="redondo redondo--atras" aria-label="Anterior" onClick={() => mover(-1)}>
            <FlechaLarga />
          </button>
          <button type="button" className="redondo" aria-label="Siguiente" onClick={() => mover(1)}>
            <FlechaLarga />
          </button>
        </div>
      )}
      <div className="testi__pista" ref={pista} tabIndex={0} role="region" aria-label="Testimonios">
        {lista.map((t) => (
          <figure className="quote" key={t.id ?? t.nombre}>
            <figcaption>
              <b aria-hidden>{t.nombre.charAt(0)}</b> {t.nombre}
            </figcaption>
            <blockquote style={letra}>{t.texto}</blockquote>
          </figure>
        ))}
      </div>
    </>
  )
}
