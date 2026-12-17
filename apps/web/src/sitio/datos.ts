import config from '@payload-config'
import { draftMode } from 'next/headers'
import { getPayload } from 'payload'
import { cache } from 'react'

type Seccion = 'ajustes' | 'portada' | 'links' | 'diseno'

/**
 * Lee una sección del panel. Dentro de la vista previa trae el borrador; para
 * todos los demás, lo publicado (docs/web/plan-panel-diseno.md).
 */
async function leer<S extends Seccion>(slug: S, depth = 0) {
  const { isEnabled: draft } = await draftMode()
  return (await getPayload({ config })).findGlobal({ slug, depth, draft })
}

/** Una lectura por pedido aunque la usen el layout, la página y los metadatos. */
export const getAjustes = cache(() => leer('ajustes'))
export const getPortada = cache(() => leer('portada', 1))
export const getLinks = cache(() => leer('links', 1))
export const getDiseno = cache(() => leer('diseno'))

export const linkWhatsapp = (numero: string, mensaje: string) =>
  `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`

/** El sitio se esconde de Google hasta que reemplace al actual. */
export const SITIO_PUBLICO = process.env.SITIO_PUBLICO === '1'
