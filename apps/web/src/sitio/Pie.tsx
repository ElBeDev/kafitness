import Link from 'next/link'
import React from 'react'

import type { Ajuste } from '@/payload-types'
import { Icono } from './Iconos'
import { Letras } from './Titular'
import { linkWhatsapp } from './datos'

/** 5491160531533 → +54 9 11 6053-1533. Los de otra zona salen de corrido. */
const telefono = (n: string) => n.replace(/^(54)(9)(11)(\d{4})(\d{4})$/, '$1 $2 $3 $4-$5').replace(/^/, '+')

export function Pie({ ajustes }: { ajustes: Ajuste }) {
  const redes = [
    { sigla: 'IG', label: 'Instagram', href: ajustes.instagram },
    { sigla: 'TT', label: 'TikTok', href: ajustes.tiktok },
    { sigla: 'WA', label: 'WhatsApp', href: `https://wa.me/${ajustes.whatsapp}` },
  ] as const
  return (
    <>
      <footer className="footer">
        <div className="wrap">
          <div className="footer__grid">
            <div>
              <p className="footer__brand">Karin Schröder</p>
              <p className="footer__tag">
                Coach Fitness &amp; Personal Trainer
                {ajustes.ciudad && <span>{ajustes.ciudad}</span>}
              </p>
              <div className="footer__social">
                {redes.map(
                  (r) =>
                    r.href && (
                      <a key={r.sigla} className="redondo" href={r.href} target="_blank" rel="noopener" aria-label={r.label}>
                        {r.sigla}
                      </a>
                    ),
                )}
              </div>
            </div>
            <nav className="footer__menu" aria-label="Secciones">
              {ajustes.menu?.map((i) => (
                <Link key={i.id ?? i.url} href={i.url}>
                  <Letras texto={i.texto} />
                </Link>
              ))}
            </nav>
          </div>
          <div className="footer__legal">
            <span>© {new Date().getFullYear()} Karin Schröder</span>
            <a href={`mailto:${ajustes.mail}`}>{ajustes.mail}</a>
            <a href={`https://wa.me/${ajustes.whatsapp}`} target="_blank" rel="noopener">{telefono(ajustes.whatsapp)}</a>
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
