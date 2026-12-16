'use client'

import { useCart, useEcommerce, usePayments } from '@payloadcms/plugin-ecommerce/client/react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

import { precio } from '@/lib/moneda'
import { lineasDe, totalDe } from './lineas'

const PROVINCIAS = [
  'CABA', 'Buenos Aires', 'Catamarca', 'Chaco', 'Chubut', 'Córdoba', 'Corrientes', 'Entre Ríos', 'Formosa', 'Jujuy',
  'La Pampa', 'La Rioja', 'Mendoza', 'Misiones', 'Neuquén', 'Río Negro', 'Salta', 'San Juan', 'San Luis', 'Santa Cruz',
  'Santa Fe', 'Santiago del Estero', 'Tierra del Fuego', 'Tucumán',
]

/** Quién compra y a dónde va. El pago se coordina con Karin después. */
export function Pedido() {
  const { cart } = useCart()
  const { initiatePayment, confirmOrder } = usePayments()
  const { clearSession } = useEcommerce()
  const router = useRouter()
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState(false)

  const lineas = lineasDe(cart?.items)
  const hayEnvio = lineas.some((l) => l.stock !== null)
  const hayMuestra = lineas.some((l) => l.product.muestra)

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const dato = (k: string) => String(f.get(k) ?? '').trim()
    const customerEmail = dato('email')
    setEnviando(true)
    setError(false)
    try {
      const inicio = (await initiatePayment('acordar', {
        additionalData: {
          customerEmail,
          comprador: { nombre: dato('nombre'), telefono: dato('telefono'), notas: dato('notas') },
          ...(hayEnvio
            ? {
                shippingAddress: {
                  addressLine1: dato('calle'),
                  addressLine2: dato('piso'),
                  city: dato('ciudad'),
                  state: dato('provincia'),
                  postalCode: dato('cp'),
                },
              }
            : {}),
        },
      })) as { transactionID: number }
      const pedido = (await confirmOrder('acordar', {
        additionalData: { customerEmail, transactionID: inicio.transactionID },
      })) as { orderID: number }
      router.push(`/pedido/listo?n=${pedido.orderID}`)
      clearSession()
    } catch {
      setError(true)
      setEnviando(false)
    }
  }

  if (enviando && !lineas.length) return <p className="pagina__bajada">Un segundo…</p>
  if (!lineas.length) {
    return (
      <>
        <p className="pagina__bajada">Tu carrito está vacío.</p>
        <p style={{ marginTop: '1.6rem' }}>
          <Link href="/tienda" className="btn-cta">Ver la tienda</Link>
        </p>
      </>
    )
  }

  return (
    <div className="pedido">
      <form className="pedido__form" onSubmit={enviar}>
        <fieldset>
          <legend>Tus datos</legend>
          <label className="campo">
            Nombre y apellido
            <input name="nombre" required maxLength={80} autoComplete="name" />
          </label>
          <div className="campos-2">
            <label className="campo">
              WhatsApp
              <input name="telefono" type="tel" required maxLength={30} autoComplete="tel" placeholder="11 5555 5555" />
            </label>
            <label className="campo">
              Mail
              <input name="email" type="email" required maxLength={120} autoComplete="email" />
            </label>
          </div>
        </fieldset>

        {hayEnvio && (
          <fieldset>
            <legend>A dónde lo mandamos</legend>
            <label className="campo">
              Calle y número
              <input name="calle" required maxLength={120} autoComplete="address-line1" />
            </label>
            <div className="campos-2">
              <label className="campo">
                <span>Piso o departamento <small>(opcional)</small></span>
                <input name="piso" maxLength={80} autoComplete="address-line2" />
              </label>
              <label className="campo">
                Código postal
                <input name="cp" required maxLength={12} autoComplete="postal-code" />
              </label>
              <label className="campo">
                Localidad
                <input name="ciudad" required maxLength={80} autoComplete="address-level2" />
              </label>
              <label className="campo">
                Provincia
                <select name="provincia" required defaultValue="" autoComplete="address-level1">
                  <option value="" disabled>Elegí</option>
                  {PROVINCIAS.map((p) => <option key={p}>{p}</option>)}
                </select>
              </label>
            </div>
          </fieldset>
        )}

        <label className="campo">
          <span>Algo que Karin tenga que saber <small>(opcional)</small></span>
          <textarea name="notas" maxLength={500} />
        </label>

        <p className="aviso">
          Todavía no pagás nada. Karin recibe tu pedido y arreglan el pago{hayEnvio && ' y el envío'} por WhatsApp.
        </p>
        {hayMuestra && (
          <p className="aviso aviso--error">Hay un producto de muestra en el carrito: sacalo para poder hacer el pedido.</p>
        )}
        {error && (
          <p className="aviso aviso--error" role="alert">
            No pudimos tomar el pedido. Puede que algo se haya quedado sin stock: revisá el carrito y probá de nuevo.
          </p>
        )}
        <div>
          <button type="submit" className="btn-cta btn-cta--grande" disabled={enviando || hayMuestra}>
            {enviando ? 'Enviando…' : 'Enviar el pedido'}
          </button>
        </div>
      </form>

      <aside className="pedido__resumen">
        <h2>Resumen</h2>
        <ul>
          {lineas.map((l) => (
            <li key={l.id} className="linea">
              <div className="linea__info">
                <p className="linea__nombre">{l.nombre}</p>
                <p className="linea__detalle">{[l.opcion, `${l.cantidad} × ${precio(l.precio)}`].filter(Boolean).join(' · ')}</p>
              </div>
              <span className="linea__precio">{precio(l.precio * l.cantidad)}</span>
            </li>
          ))}
        </ul>
        <p className="total"><span>Total</span><span>{precio(totalDe(lineas))}</span></p>
      </aside>
    </div>
  )
}
