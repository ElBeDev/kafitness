import Image from 'next/image'
import React from 'react'

import type { Product } from '@/payload-types'

/** Igual que `srcDe` de src/sitio/datos.ts, sin arrastrar el servidor al navegador. */
function src(image: unknown): string | null {
  const url = typeof image === 'object' && image && 'url' in image ? (image.url as string | null) : null
  if (!url) return null
  return /^https?:/.test(url) ? new URL(url).pathname : url
}

/** La foto del producto o, mientras no haya, una estampa con su inicial. */
export function Foto({
  product,
  indice = 0,
  chica = false,
  sizes = '(max-width: 767px) 100vw, 33vw',
  children,
}: {
  product: Pick<Product, 'id' | 'title' | 'gallery'>
  indice?: number
  chica?: boolean
  sizes?: string
  children?: React.ReactNode
}) {
  const image = product.gallery?.[indice]?.image
  const url = src(image)
  return (
    <div className={chica ? 'foto foto--chica' : 'foto'}>
      {url ? (
        <Image
          src={url}
          alt={(typeof image === 'object' && image?.alt) || product.title}
          fill
          sizes={chica ? '64px' : sizes}
        />
      ) : (
        <span className={`estampa estampa--${product.id % 3}`} aria-hidden>
          {product.title.charAt(0)}
        </span>
      )}
      {children}
    </div>
  )
}
