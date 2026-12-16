'use client'

import { EcommerceProvider } from '@payloadcms/plugin-ecommerce/client/react'
import React from 'react'

import { MONEDAS } from '@/lib/moneda'

export function Proveedores({ children }: { children: React.ReactNode }) {
  return (
    <EcommerceProvider
      enableVariants
      currenciesConfig={MONEDAS}
      api={{
        cartsFetchQuery: {
          depth: 2,
          populate: {
            products: { slug: true, title: true, tipo: true, muestra: true, gallery: true, inventory: true, priceInARS: true },
            variants: { title: true, inventory: true, priceInARS: true, options: true },
          },
        },
      }}
      paymentMethods={[{ name: 'acordar', label: 'A coordinar con Karin', initiatePayment: true, confirmOrder: true }]}
    >
      {children}
    </EcommerceProvider>
  )
}
