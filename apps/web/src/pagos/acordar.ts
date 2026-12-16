import type { PaymentAdapter } from '@payloadcms/plugin-ecommerce/types'
import type { PayloadRequest } from 'payload'

import { validarCompra, type Comprador } from './validarCompra'

/**
 * «A coordinar con Karin»: el pedido entra al panel y el pago se arregla por
 * WhatsApp (transferencia, link de Mercado Pago, efectivo). Es el medio de pago
 * con el que abre la tienda; Mercado Pago se suma como otro adaptador igual a
 * este (docs/plan-web-y-app.md, fase 4).
 *
 * El plugin valida poco: no revisa el stock de las variantes ni sabe de
 * muestras. Por eso acá se vuelve a leer todo de la base y el total se calcula
 * de nuevo; nada de lo que manda el navegador se usa como precio.
 */
export const acordar = (): PaymentAdapter => ({
  name: 'acordar',
  label: 'A coordinar con Karin',
  group: {
    name: 'acordar',
    type: 'group',
    label: 'Quién compra',
    admin: { condition: (data) => data?.paymentMethod === 'acordar' },
    fields: [
      { name: 'nombre', type: 'text', label: 'Nombre' },
      { name: 'telefono', type: 'text', label: 'Teléfono' },
      { name: 'notas', type: 'textarea', label: 'Notas' },
    ],
  },

  initiatePayment: async ({ data, req, transactionsSlug }) => {
    const compra = await validarCompra({
      req,
      items: data.cart.items,
      comprador: req.data?.comprador as Partial<Comprador> | undefined,
      direccion: data.shippingAddress as Record<string, unknown> | undefined,
      email: data.customerEmail,
    })

    const transaccion = await req.payload.create({
      collection: transactionsSlug as 'transactions',
      data: {
        amount: compra.total,
        currency: 'ARS',
        cart: data.cart.id as number,
        customerEmail: compra.email,
        items: compra.items,
        paymentMethod: 'acordar',
        status: 'pending',
        acordar: compra.comprador,
        ...(compra.direccion ? { billingAddress: compra.direccion } : {}),
      },
      req,
    })
    return { message: 'Pedido iniciado', transactionID: transaccion.id }
  },

  confirmOrder: async ({ data, finalizeOrder, req, transactionsSlug = 'transactions' }) => {
    const transaccion = await buscarTransaccion(req, transactionsSlug as 'transactions', data)
    const order = await finalizeOrder({
      transactionID: transaccion.id,
      orderData: {
        amount: transaccion.amount,
        currency: 'ARS',
        customerEmail: transaccion.customerEmail,
        items: transaccion.items?.map(({ product, variant, quantity }) => ({ product, variant, quantity })),
        shippingAddress: transaccion.billingAddress,
        status: 'processing',
        pago: 'a_coordinar',
        ...transaccion.acordar,
      },
    })
    return {
      message: 'Pedido confirmado',
      orderID: order.id as number,
      transactionID: transaccion.id,
    }
  },
})

/** La transacción tiene que ser de este mismo carrito y de este mismo mail. */
async function buscarTransaccion(req: PayloadRequest, collection: 'transactions', data: Record<string, unknown>) {
  const id = data.transactionID
  if (typeof id !== 'number' && typeof id !== 'string') throw new Error('Falta la transacción.')
  const t = await req.payload.findByID({ collection, id, depth: 0, req })
  const mismoMail = t.customerEmail?.toLowerCase() === String(data.customerEmail ?? '').trim().toLowerCase()
  if (t.paymentMethod !== 'acordar' || t.cart !== data.cartID || !mismoMail) {
    throw new Error('La transacción no corresponde a este carrito.')
  }
  return t
}
