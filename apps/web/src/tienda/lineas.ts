import type { Product, Variant } from '@/payload-types'

type ItemCrudo = { id?: string | null; product?: unknown; variant?: unknown; quantity?: number | null }

export type Linea = {
  id: string
  product: Product
  nombre: string
  opcion: string | null
  cantidad: number
  /** En centavos. */
  precio: number
  /** null: es un servicio, no tiene stock. */
  stock: number | null
}

/** Lo que hay en el carrito, listo para mostrar. Ignora productos que ya no existen. */
export function lineasDe(items: ItemCrudo[] | null | undefined): Linea[] {
  return (items ?? []).flatMap((item) => {
    const product = item.product as Product | null
    if (!item.id || !product || typeof product !== 'object') return []
    const variant = item.variant && typeof item.variant === 'object' ? (item.variant as Variant) : null
    const opcion = variant?.options?.map((o) => (typeof o === 'object' ? o.label : null)).filter(Boolean).join(', ')
    return [
      {
        id: item.id,
        product,
        nombre: product.title,
        opcion: opcion || null,
        cantidad: item.quantity ?? 1,
        precio: (variant ?? product).priceInARS ?? 0,
        stock: product.tipo === 'fisico' ? ((variant ?? product).inventory ?? 0) : null,
      },
    ]
  })
}

export const totalDe = (lineas: Linea[]) => lineas.reduce((s, l) => s + l.precio * l.cantidad, 0)
