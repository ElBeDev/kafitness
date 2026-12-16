import config from '@payload-config'
import type { MetadataRoute } from 'next'
import { getPayload } from 'payload'

import { getServerSideURL } from '@/utilities/getURL'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getServerSideURL()
  const payload = await getPayload({ config })
  const [productos, paginas] = await Promise.all([
    payload.find({
      collection: 'products',
      where: { and: [{ _status: { equals: 'published' } }, { muestra: { not_equals: true } }] },
      pagination: false,
      depth: 0,
    }),
    payload.find({ collection: 'pages', where: { _status: { equals: 'published' } }, pagination: false, depth: 0 }),
  ])
  return [
    ...['', '/links', '/tienda'].map((ruta) => ({ url: base + ruta })),
    ...productos.docs.map((p) => ({ url: `${base}/tienda/${p.slug}`, lastModified: p.updatedAt })),
    ...paginas.docs.map((p) => ({ url: `${base}/${p.slug}`, lastModified: p.updatedAt })),
  ]
}
