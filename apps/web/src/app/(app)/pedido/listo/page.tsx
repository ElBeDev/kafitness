import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

import { Icono } from '@/sitio/Iconos'
import { getAjustes, linkWhatsapp } from '@/sitio/datos'

export const metadata: Metadata = { title: 'Pedido recibido', robots: { index: false } }

/** En la dirección va sólo el número: los datos de la compra se ven en el panel. */
export default async function Listo({ searchParams }: { searchParams: Promise<{ n?: string | string[] }> }) {
  const { n } = await searchParams
  const numero = typeof n === 'string' && /^\d{1,9}$/.test(n) ? n : null
  const { whatsapp } = await getAjustes()
  return (
    <div className="wrap pagina">
      <h1 className="pagina__titulo">¡Listo!</h1>
      <p className="pagina__bajada">
        Karin ya tiene tu pedido{numero && <> número <b>{numero}</b></>}. Escribile para coordinar el pago y los próximos pasos.
      </p>
      <p style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', marginTop: '2rem' }}>
        <a
          className="btn-cta btn-cta--grande"
          href={linkWhatsapp(whatsapp, `Hola Karin! Hice el pedido${numero ? ` número ${numero}` : ''} en tu tienda. ¿Cómo lo pago?`)}
          target="_blank"
          rel="noopener"
        >
          <Icono nombre="whatsapp" fill="currentColor" />
          Coordinar con Karin
        </a>
        <Link href="/tienda" className="btn-ghost">Volver a la tienda</Link>
      </p>
    </div>
  )
}
