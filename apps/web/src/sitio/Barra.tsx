'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'

import { Carrito } from '@/tienda/Carrito'
import { Flecha } from './Iconos'
import { Letras } from './Titular'

type Item = { id?: string | null; texto: string; url: string }

/** Firma, menú y carrito. Se esconde al bajar y vuelve al subir. */
export function Barra({ menu, whatsapp, whatsappCorto }: { menu: Item[]; whatsapp: string; whatsappCorto: string }) {
  const pathname = usePathname()
  const [abierto, setAbierto] = useState(false)
  const [bajo, setBajo] = useState(false)
  const [oculta, setOculta] = useState(false)
  const enPortada = pathname === '/sitio'

  useEffect(() => {
    let antes = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setBajo(y > 40)
      if (Math.abs(y - antes) < 6) return
      setOculta(y > antes && y > 300)
      antes = y
    }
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

  const clases = ['nav', abierto && 'open', bajo && 'scrolled', oculta && !abierto && 'oculta'].filter(Boolean).join(' ')

  return (
    <>
      <nav className={clases}>
        <Link href={enPortada ? '#top' : '/sitio'} className="nav__brand">
          Karin Schröder
        </Link>
        <div className="nav__links">
          {menu.map((i) => (
            <Link key={i.id ?? i.url} href={i.url}>
              <Letras texto={i.texto} />
            </Link>
          ))}
        </div>
        <div className="nav__lado">
          <a className="btn-linea nav__cta" href={whatsapp} target="_blank" rel="noopener">
            Escribime
            <Flecha />
          </a>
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
