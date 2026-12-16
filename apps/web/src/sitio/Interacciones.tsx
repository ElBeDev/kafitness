'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/**
 * El main.js del sitio original: el rosa que llega al título, el botón de
 * WhatsApp que aparece al bajar y lo que entra al hacer scroll. Corre de nuevo
 * en cada página porque la navegación no recarga el documento.
 */
export function Interacciones() {
  const pathname = usePathname()

  useEffect(() => {
    const timer = setTimeout(() => document.querySelector('.hero')?.classList.add('lit'), 500)
    const wa = document.getElementById('waFloat')
    const onScroll = () => wa?.classList.toggle('show', window.scrollY > 500)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    const io = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))

    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [pathname])

  return null
}
