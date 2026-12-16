import type { Metadata } from 'next'
import React from 'react'

import { Pedido } from '@/tienda/Pedido'

export const metadata: Metadata = { title: 'Tu pedido', robots: { index: false } }

export default function PedidoPage() {
  return (
    <div className="wrap pagina">
      <h1 className="pagina__titulo">Tu pedido</h1>
      <Pedido />
    </div>
  )
}
