'use client'

import { useCart } from '@payloadcms/plugin-ecommerce/client/react'
import Link from 'next/link'
import React, { useEffect, useRef } from 'react'

import { precio } from '@/lib/moneda'
import { Foto } from './Foto'
import { lineasDe, totalDe } from './lineas'

const ABRIR = 'carrito:abrir'
export const abrirCarrito = () => window.dispatchEvent(new Event(ABRIR))

/** El botón de la barra y el cajón lateral. */
export function Carrito() {
  const { cart, incrementItem, decrementItem, removeItem, isLoading } = useCart()
  const cajon = useRef<HTMLDialogElement>(null)
  const lineas = lineasDe(cart?.items)
  const cantidad = lineas.reduce((s, l) => s + l.cantidad, 0)
  const cerrar = () => cajon.current?.close()

  useEffect(() => {
    const abrir = () => !cajon.current?.open && cajon.current?.showModal()
    window.addEventListener(ABRIR, abrir)
    return () => window.removeEventListener(ABRIR, abrir)
  }, [])

  return (
    <>
      <button
        type="button"
        className="carrito__boton"
        aria-label={cantidad ? `Carrito, ${cantidad} ${cantidad === 1 ? 'producto' : 'productos'}` : 'Carrito vacío'}
        onClick={abrirCarrito}
      >
        <svg viewBox="0 0 24 24" aria-hidden>
          <path d="M5 8h14l1 12.5H4zM8.5 8V7a3.5 3.5 0 017 0v1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {cantidad > 0 && <span className="carrito__cantidad" aria-hidden>{cantidad}</span>}
      </button>

      <dialog
        ref={cajon}
        className="cajon"
        aria-label="Tu carrito"
        onClick={(e) => e.target === e.currentTarget && e.clientX < e.currentTarget.offsetLeft && cerrar()}
      >
        <div className="cajon__cabeza">
          <h2>Tu carrito</h2>
          <button type="button" className="cajon__cerrar" aria-label="Cerrar" onClick={cerrar}>×</button>
        </div>
        {lineas.length === 0 ? (
          <>
            <p>Todavía no agregaste nada.</p>
            <Link href="/tienda" className="btn-cta" onClick={cerrar}>Ver la tienda</Link>
          </>
        ) : (
          <>
            <ul className="cajon__lista">
              {lineas.map((l) => (
                <li key={l.id} className="linea">
                  <Foto product={l.product} chica />
                  <div className="linea__info">
                    <p className="linea__nombre">{l.nombre}</p>
                    {l.opcion && <p className="linea__detalle">{l.opcion}</p>}
                    <div className="linea__pie">
                      <div className="cantidad">
                        <button
                          type="button"
                          aria-label={l.cantidad === 1 ? `Sacar ${l.nombre}` : `Uno menos de ${l.nombre}`}
                          disabled={isLoading}
                          onClick={() => (l.cantidad === 1 ? removeItem(l.id) : decrementItem(l.id))}
                        >
                          −
                        </button>
                        <span>{l.cantidad}</span>
                        <button
                          type="button"
                          aria-label={`Uno más de ${l.nombre}`}
                          disabled={isLoading || (l.stock !== null && l.cantidad >= l.stock)}
                          onClick={() => incrementItem(l.id)}
                        >
                          +
                        </button>
                      </div>
                      <span className="linea__precio">{precio(l.precio * l.cantidad)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <p className="total"><span>Total</span><span>{precio(totalDe(lineas))}</span></p>
            <Link href="/pedido" className="btn-cta btn-cta--grande" onClick={cerrar}>Hacer el pedido</Link>
          </>
        )}
      </dialog>
    </>
  )
}
