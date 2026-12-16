import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import type { Media } from '@/payload-types'

/** Una lectura por pedido aunque la usen el layout, la página y los metadatos. */
export const getAjustes = cache(async () => (await getPayload({ config })).findGlobal({ slug: 'ajustes' }))
export const getPortada = cache(async () => (await getPayload({ config })).findGlobal({ slug: 'portada', depth: 1 }))
export const getLinks = cache(async () => (await getPayload({ config })).findGlobal({ slug: 'links', depth: 1 }))

export const linkWhatsapp = (numero: string, mensaje: string) =>
  `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`

/** La dirección de una imagen dentro del sitio, sin dominio, para next/image. */
export function srcDe(media: Media | number | null | undefined): string | null {
  if (!media || typeof media !== 'object' || !media.url) return null
  return /^https?:/.test(media.url) ? new URL(media.url).pathname : media.url
}

/** El sitio se esconde de Google hasta que reemplace al actual. */
export const SITIO_PUBLICO = process.env.SITIO_PUBLICO === '1'
