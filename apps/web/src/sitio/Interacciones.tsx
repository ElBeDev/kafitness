'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

import { Telon } from './Telon'

/**
 * El telón de la portada, lo que entra al bajar, el texto que se enciende con el scroll y el botón de
 * WhatsApp. Corre de nuevo en cada página porque la navegación no recarga el
 * documento.
 */
export function Interacciones() {
  const pathname = usePathname()

  // Pasado el telón de la llegada, moverse por el sitio no lo vuelve a mostrar.
  useEffect(() => {
    const t = setTimeout(() => document.documentElement.classList.add('sin-telon'), 2600)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const wa = document.getElementById('waFloat')
    const encienden = document.querySelectorAll<HTMLElement>('.enciende')
    const onScroll = () => {
      wa?.classList.toggle('show', window.scrollY > 500)
      encienden.forEach((el) => {
        // 0 cuando asoma abajo, 1 cuando su final pasa la mitad de la pantalla.
        const { top, height } = el.getBoundingClientRect()
        const desde = innerHeight * 0.9
        const avance = (desde - top) / (desde - innerHeight * 0.5 + height)
        el.style.setProperty('--avance', String(Math.min(1, Math.max(0, avance))))
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    onScroll()

    const io = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }),
      { rootMargin: '0px 0px -6% 0px' },
    )
    document.querySelectorAll('.reveal, .titular, .parrafo').forEach((el) => {
      // Lo de la primera pantalla entra de una, aunque quede contra el borde.
      if (el.closest('.hero')) el.classList.add('in')
      else io.observe(el)
    })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      io.disconnect()
    }
  }, [pathname])

  // El telón va acá, y no en la portada, para quedar también por encima de la barra.
  return pathname === '/sitio' ? <Telon /> : null
}
