import config from '@payload-config'
import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import React, { cache } from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { srcDe } from '@/sitio/datos'

type Props = { params: Promise<{ slug: string }> }

const getPagina = cache(async (slug: string) => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'pages',
    where: { and: [{ slug: { equals: slug } }, ...(draft ? [] : [{ _status: { equals: 'published' } }])] },
    draft,
    limit: 1,
    overrideAccess: draft,
    pagination: false,
  })
  return docs[0] ?? null
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pagina = await getPagina((await params).slug)
  if (!pagina) return {}
  const foto = srcDe(pagina.meta?.image)
  return {
    title: pagina.meta?.title ? { absolute: pagina.meta.title } : pagina.title,
    description: pagina.meta?.description,
    ...(foto ? { openGraph: { images: [foto] } } : {}),
  }
}

/** Las páginas sueltas que Karin arma en el panel. */
export default async function Pagina({ params }: Props) {
  const pagina = await getPagina((await params).slug)
  if (!pagina) notFound()
  return (
    <article className="pagina">
      <div className="wrap">
        <h1 className="pagina__titulo">{pagina.title}</h1>
      </div>
      <RenderBlocks blocks={pagina.layout} />
    </article>
  )
}
