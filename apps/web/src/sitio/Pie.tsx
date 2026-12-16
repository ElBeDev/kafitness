import React from 'react'

import type { Ajuste } from '@/payload-types'
import { Icono } from './Iconos'
import { linkWhatsapp } from './datos'

export function Pie({ ajustes }: { ajustes: Ajuste }) {
  const redes = [
    { nombre: 'instagram', label: 'Instagram', href: ajustes.instagram },
    { nombre: 'tiktok', label: 'TikTok', href: ajustes.tiktok },
    { nombre: 'whatsapp', label: 'WhatsApp', href: `https://wa.me/${ajustes.whatsapp}` },
  ] as const
  return (
    <>
      <footer className="footer">
        <div className="wrap">
          <div className="footer__grid">
            <div>
              <span className="footer__brand">Karin Schröder</span>
              <p className="footer__tag">Coach Fitness &amp; Personal Trainer</p>
              <a className="footer__mail" href={`mailto:${ajustes.mail}`}>
                {ajustes.mail}
              </a>
            </div>
            <div className="footer__social">
              {redes.map(
                (r) =>
                  r.href && (
                    <a key={r.nombre} href={r.href} target="_blank" rel="noopener" aria-label={r.label}>
                      <Icono nombre={r.nombre} />
                    </a>
                  ),
              )}
            </div>
          </div>
          <div className="footer__legal">
            <span>© {new Date().getFullYear()} Karin Schröder</span>
            <span>{ajustes.ciudad}</span>
          </div>
        </div>
      </footer>
      <a
        className="wa-float"
        id="waFloat"
        href={linkWhatsapp(ajustes.whatsapp, 'Hola Karin!')}
        target="_blank"
        rel="noopener"
        aria-label="WhatsApp"
      >
        <Icono nombre="whatsapp" />
      </a>
    </>
  )
}
