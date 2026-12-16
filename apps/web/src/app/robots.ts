import type { MetadataRoute } from 'next'

import { SITIO_PUBLICO } from '@/sitio/datos'
import { getServerSideURL } from '@/utilities/getURL'

export default function robots(): MetadataRoute.Robots {
  if (!SITIO_PUBLICO) return { rules: { userAgent: '*', disallow: '/' } }
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api', '/pedido'] },
    sitemap: `${getServerSideURL()}/sitemap.xml`,
  }
}
