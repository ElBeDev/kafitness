const PREFIJO = { pages: '', products: '/tienda' } as const

/** Link a la vista previa de un borrador. Lleva el secreto: sólo se arma en el panel. */
export function generatePreviewPath({ collection, slug }: { collection: keyof typeof PREFIJO; slug?: string | null }) {
  if (!slug) return null
  const params = new URLSearchParams({
    path: `${PREFIJO[collection]}/${encodeURIComponent(slug)}`,
    previewSecret: process.env.PREVIEW_SECRET || '',
  })
  return `/next/preview?${params}`
}
