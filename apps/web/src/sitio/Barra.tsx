'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'

import { Carrito } from '@/tienda/Carrito'
import { Flecha } from './Iconos'

type Item = { id?: string | null; texto: string; url: string }

/** La barra del sitio original, con la tienda y el carrito sumados. */
export function Barra({ menu, whatsapp, whatsappCorto }: { menu: Item[]; whatsapp: string; whatsappCorto: string }) {
  const pathname = usePathname()
  const [abierto, setAbierto] = useState(false)
  const [bajo, setBajo] = useState(false)
  // Sólo la portada tiene la foto detrás de la barra.
  const enPortada = pathname === '/'

  useEffect(() => {
    const onScroll = () => setBajo(window.scrollY > 40)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setAbierto(false)
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('keydown', onKey)
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = abierto ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [abierto])

  const clases = ['nav', abierto && 'open', (bajo || !enPortada) && 'scrolled'].filter(Boolean).join(' ')

  return (
    <>
      <nav className={clases}>
        <Link href={enPortada ? '#top' : '/'} className="nav__brand">
          Karin <b>Schröder</b>
        </Link>
        <div className="nav__lado">
          <div className="nav__links">
            {menu.map((i) => (
              <Link key={i.id ?? i.url} href={i.url}>
                {i.texto}
              </Link>
            ))}
            <a className="btn-cta" href={whatsapp} target="_blank" rel="noopener">
              Escribime
              <Flecha />
            </a>
          </div>
          <Carrito />
          <button
            type="button"
            className="nav__toggle"
            aria-label="Menú"
            aria-expanded={abierto}
            onClick={() => setAbierto((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>
      <div className={abierto ? 'nav__mobile open' : 'nav__mobile'} inert={!abierto}>
        {menu.map((i) => (
          <Link key={i.id ?? i.url} href={i.url} onClick={() => setAbierto(false)}>
            {i.texto}
          </Link>
        ))}
        <a className="small" href={whatsappCorto} target="_blank" rel="noopener" onClick={() => setAbierto(false)}>
          WhatsApp →
        </a>
      </div>
    </>
  )
}
