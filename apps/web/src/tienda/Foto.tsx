import Image from 'next/image'
import React from 'react'

import { srcDe } from '@/lib/imagen'
import type { Product } from '@/payload-types'

/** La foto del producto o, mientras no haya, una estampa con su inicial. */
export function Foto({
  product,
  indice = 0,
  chica = false,
  children,
}: {
  product: Pick<Product, 'id' | 'title' | 'gallery'>
  indice?: number
  chica?: boolean
  children?: React.ReactNode
}) {
  const image = product.gallery?.[indice]?.image
  const url = srcDe(image, chica ? 'chica' : 'mediana')
  return (
    <div className={chica ? 'foto foto--chica' : 'foto'}>
      {url ? (
        <Image
          src={url}
          alt={(typeof image === 'object' && image?.alt) || product.title}
          fill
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
