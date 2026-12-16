import type { Product, Variant } from '@/payload-types'

export const variantesDe = (p: Product): Variant[] =>
  p.enableVariants ? (p.variants?.docs ?? []).filter((v): v is Variant => typeof v === 'object') : []

/** El precio más bajo, y si hay más de uno. */
export function precioDesde(p: Product): { valor: number | null; varios: boolean } {
  const precios = p.enableVariants
    ? variantesDe(p).flatMap((v) => (v.priceInARS ? [v.priceInARS] : []))
    : p.priceInARS
      ? [p.priceInARS]
      : []
  if (!precios.length) return { valor: null, varios: false }
  return { valor: Math.min(...precios), varios: new Set(precios).size > 1 }
}

/** Sólo lo que se envía tiene stock; un servicio siempre está. */
export function sinStock(p: Product): boolean {
  if (p.tipo !== 'fisico') return false
  return p.enableVariants ? variantesDe(p).every((v) => !v.inventory) : !p.inventory
}
