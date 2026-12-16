import config from '@payload-config'
import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import React, { cache } from 'react'

import type { Product } from '@/payload-types'
import { srcDe } from '@/sitio/datos'
import { Agregar } from '@/tienda/Agregar'
import { Foto } from '@/tienda/Foto'
import { Tarjeta } from '@/tienda/Tarjeta'
import { precioDesde, sinStock } from '@/tienda/producto'
import { getServerSideURL } from '@/utilities/getURL'

type Props = { params: Promise<{ slug: string }> }

const getProducto = cache(async (slug: string): Promise<Product | null> => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'products',
    where: { and: [{ slug: { equals: slug } }, ...(draft ? [] : [{ _status: { equals: 'published' } }])] },
    depth: 2,
    draft,
    limit: 1,
    overrideAccess: draft,
    pagination: false,
  })
  return docs[0] ?? null
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const producto = await getProducto((await params).slug)
  if (!producto) return {}
  const foto = srcDe(producto.meta?.image) ?? srcDe(producto.gallery?.[0]?.image)
  const titulo = producto.meta?.title
  return {
    title: titulo ? { absolute: titulo } : producto.title,
    description: producto.meta?.description || producto.resumen,
    ...(foto ? { openGraph: { images: [foto] } } : {}),
  }
}

export default async function ProductoPage({ params }: Props) {
  const producto = await getProducto((await params).slug)
  if (!producto) notFound()

  const { valor } = precioDesde(producto)
  const relacionados = (producto.relatedProducts ?? []).filter(
    (p): p is Product => typeof p === 'object' && p._status === 'published',
  )
  // Los productos de muestra no se le cuentan a Google como si se vendieran.
  const jsonLd = producto.muestra
    ? null
    : {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: producto.title,
        description: producto.resumen ?? undefined,
        offers: {
          '@type': 'Offer',
          url: `${getServerSideURL()}/tienda/${producto.slug}`,
          price: valor === null ? undefined : valor / 100,
          priceCurrency: 'ARS',
          availability: `https://schema.org/${sinStock(producto) ? 'OutOfStock' : 'InStock'}`,
        },
      }

  return (
    <div className="wrap pagina">
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      )}
      <Link href="/tienda" className="volver">← Volver a la tienda</Link>
      <div className="producto">
        <div className="producto__fotos">
          {(producto.gallery?.length ? producto.gallery : [null]).map((_, i) => (
            <Foto key={i} product={producto} indice={i} sizes="(max-width: 767px) 100vw, 50vw" />
          ))}
        </div>
        <div className="producto__info">
          {producto.muestra && <span className="chapa">Muestra</span>}
          <h1>{producto.title}</h1>
          {producto.resumen && <p>{producto.resumen}</p>}
          <Agregar product={producto} />
          {producto.description && (
            <div className="producto__texto">
              <RichText data={producto.description} disableContainer />
            </div>
          )}
        </div>
      </div>

      {relacionados.length > 0 && (
        <section className="masproductos">
          <h2>También puede interesarte</h2>
          <div className="grilla">
            {relacionados.map((p) => (
              <Tarjeta key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
