import config from '@payload-config'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload, type Where } from 'payload'
import React from 'react'

import { Tarjeta } from '@/tienda/Tarjeta'

export const metadata: Metadata = {
  title: 'Tienda',
  description: 'Planes de entrenamiento online para gym o casa, asesoría y suplementos, con Karin Schröder.',
}

/** El catálogo. La categoría va en la dirección para poder compartirla. */
export default async function Tienda({ searchParams }: { searchParams: Promise<{ categoria?: string | string[] }> }) {
  const { categoria } = await searchParams
  const payload = await getPayload({ config })
  const { docs: categorias } = await payload.find({ collection: 'categories', sort: 'orden', pagination: false })
  const actual = categorias.find((c) => c.slug === categoria)

  const where: Where = { _status: { equals: 'published' } }
  if (actual) where.categories = { contains: actual.id }
  const { docs: productos } = await payload.find({
    collection: 'products',
    where,
    sort: 'createdAt',
    depth: 1,
    pagination: false,
    overrideAccess: false,
  })

  return (
    <div className="wrap pagina">
      <h1 className="pagina__titulo">Tienda</h1>
      <p className="pagina__bajada">
        Planes online para gym o para casa, asesoría y lo que acompaña tu entrenamiento.
      </p>

      <nav className="filtros" aria-label="Categorías">
        <Link href="/tienda" className="filtro" aria-current={actual ? undefined : 'page'}>
          Todo
        </Link>
        {categorias.map((c) => (
          <Link
            key={c.id}
            href={`/tienda?categoria=${c.slug}`}
            className="filtro"
            aria-current={actual?.id === c.id ? 'page' : undefined}
          >
            {c.title}
          </Link>
        ))}
      </nav>

      {productos.length ? (
        <div className="grilla">
          {productos.map((p) => (
            <Tarjeta key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <p>Todavía no hay nada por acá.</p>
      )}
    </div>
  )
}
