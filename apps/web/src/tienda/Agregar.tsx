'use client'

import { useCart } from '@payloadcms/plugin-ecommerce/client/react'
import React, { useState } from 'react'

import { precio } from '@/lib/moneda'
import type { Product } from '@/payload-types'
import { abrirCarrito } from './Carrito'
import { precioDesde, variantesDe } from './producto'

/** Precio, opciones y botón de agregar al carrito. */
export function Agregar({ product }: { product: Product }) {
  const { addItem, cart, isLoading } = useCart()
  const variantes = variantesDe(product)
  const [elegida, setElegida] = useState<number | null>(variantes.length === 1 ? variantes[0]!.id : null)
  const [error, setError] = useState(false)

  const variante = variantes.find((v) => v.id === elegida)
  const { valor, varios } = precioDesde(product)
  const mostrado = variante?.priceInARS ?? valor

  const stock = product.tipo === 'fisico' ? ((variante ?? product).inventory ?? 0) : Infinity
  const yaHay =
    cart?.items?.find((i) => {
      const p = typeof i.product === 'object' ? i.product?.id : i.product
      const v = typeof i.variant === 'object' ? i.variant?.id : i.variant
      return p === product.id && (v ?? null) === (variante?.id ?? null)
    })?.quantity ?? 0

  const faltaElegir = variantes.length > 0 && !variante
  const agotado = !faltaElegir && yaHay >= stock
  const texto = faltaElegir ? 'Elegí una opción' : agotado ? (yaHay ? 'No hay más stock' : 'Sin stock') : 'Agregar al carrito'

  async function agregar() {
    setError(false)
    try {
      await addItem({ product: product.id, ...(variante ? { variant: variante.id } : {}) })
      abrirCarrito()
    } catch {
      setError(true)
    }
  }

  return (
    <>
      {mostrado !== null && mostrado !== undefined && (
        <p className="producto__precio">
          {varios && !variante && 'Desde '}
          {precio(mostrado)}
        </p>
      )}
      {variantes.length > 1 && (
        <fieldset className="opciones">
          <legend>Elegí</legend>
          {variantes.map((v) => (
            <button
              key={v.id}
              type="button"
              className="filtro"
              aria-pressed={v.id === elegida}
              aria-current={v.id === elegida ? 'true' : undefined}
              onClick={() => setElegida(v.id)}
            >
              {v.options?.map((o) => (typeof o === 'object' ? o.label : '')).join(', ')}
            </button>
          ))}
        </fieldset>
      )}
      {product.muestra ? (
        <p className="aviso">
          Es un producto de muestra, con precio inventado: todavía no se puede comprar. Escribile a Karin por WhatsApp
          para saber qué tiene disponible.
        </p>
      ) : (
        <button
          type="button"
          className="btn-cta btn-cta--grande"
          disabled={isLoading || faltaElegir || agotado}
          onClick={agregar}
        >
          {texto}
        </button>
      )}
      {error && <p className="aviso aviso--error" role="alert">No se pudo agregar. Probá de nuevo.</p>}
    </>
  )
}
