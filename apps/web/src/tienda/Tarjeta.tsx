import Link from 'next/link'
import React from 'react'

import { precio } from '@/lib/moneda'
import type { Product } from '@/payload-types'
import { Foto } from './Foto'
import { precioDesde, sinStock } from './producto'

export function Tarjeta({ product }: { product: Product }) {
  const { valor, varios } = precioDesde(product)
  return (
    <Link href={`/tienda/${product.slug}`} className="tarjeta">
      <Foto product={product}>
        {product.muestra ? <span className="chapa">Muestra</span> : sinStock(product) && <span className="chapa">Sin stock</span>}
      </Foto>
      <div>
        <h3 className="tarjeta__titulo">{product.title}</h3>
        {product.resumen && <p className="tarjeta__resumen">{product.resumen}</p>}
      </div>
      {valor !== null && (
        <p className="tarjeta__precio">
          {varios && 'Desde '}
          {precio(valor)}
        </p>
      )}
    </Link>
  )
}
