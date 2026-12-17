import type { Media } from '@/payload-types'

type Tamano = 'chica' | 'mediana' | 'original'

/**
 * La dirección de una imagen dentro del sitio, sin dominio. Una foto más angosta
 * que el tamaño pedido no tiene esa versión: ahí se usa la original.
 */
export function srcDe(media: unknown, tamano: Tamano = 'original'): string | null {
  if (!media || typeof media !== 'object') return null
  const m = media as Media
  const url = (tamano !== 'original' && m.sizes?.[tamano]?.url) || m.url
  if (!url) return null
  return /^https?:/.test(url) ? new URL(url).pathname : url
}

/**
 * Dónde encuadrar una foto que se recorta: en el punto de foco que se le marcó
 * en el panel (Imágenes → editar la imagen). Sin punto, queda como diga el CSS.
 */
export function focoDe(media: unknown): { objectPosition: string } | undefined {
  if (!media || typeof media !== 'object') return undefined
  const { focalX, focalY } = media as Media
  if (typeof focalX !== 'number' || typeof focalY !== 'number') return undefined
  return { objectPosition: `${focalX}% ${focalY}%` }
}
