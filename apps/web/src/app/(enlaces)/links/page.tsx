import type { Metadata } from 'next'
import Image from 'next/image'
import React from 'react'

import { Icono, type NombreIcono } from '@/sitio/Iconos'
import { SITIO_PUBLICO, getAjustes, getLinks, linkWhatsapp } from '@/sitio/datos'
import { srcDe } from '@/lib/imagen'
import { getServerSideURL } from '@/utilities/getURL'

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  title: 'Karin Schröder · Links',
  description: 'Todos los links de Karin Schröder, Coach Fitness y Personal Trainer.',
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  openGraph: {
    title: 'Karin Schröder · Coach Fitness & Personal Trainer',
    description: 'El cambio que buscás es posible. Escribime y empezá hoy.',
    images: ['/og.jpg'],
  },
  robots: SITIO_PUBLICO ? undefined : { index: false, follow: false },
}

export default async function LinksPage() {
  const [links, ajustes] = await Promise.all([getLinks(), getAjustes()])
  return (
    <main className="card">
      <div className="avatar">
        <Image src={srcDe(links.foto, 'mediana') ?? '/karin-avatar.jpg'} alt="Karin Schröder" width={208} height={208} priority />
      </div>
      <h1>Karin Schröder</h1>
      <div className="role">Coach Fitness · Personal Trainer</div>
      <p className="tagline">{links.frase}</p>

      <div className="links">
        {links.items?.map((l) => {
          const href = l.url === 'whatsapp' ? linkWhatsapp(ajustes.whatsapp, 'Hola Karin!') : l.url
          const afuera = /^https:/.test(href)
          return (
            <a
              key={l.id ?? l.titulo}
              className={l.destacado ? 'link link--primary' : 'link'}
              href={href}
              {...(afuera ? { target: '_blank', rel: 'noopener' } : {})}
            >
              <span className="ico"><Icono nombre={(l.icono ?? 'casa') as NombreIcono} /></span>
              <span className="txt">{l.titulo}{l.detalle && <small>{l.detalle}</small>}</span>
              <span className="arrow">→</span>
            </a>
          )
        })}
      </div>

      <div className="divider">Seguime</div>
      <div className="social">
        {ajustes.instagram && (
          <a href={ajustes.instagram} target="_blank" rel="noopener" aria-label="Instagram"><Icono nombre="instagram" /></a>
        )}
        {ajustes.tiktok && (
          <a href={ajustes.tiktok} target="_blank" rel="noopener" aria-label="TikTok"><Icono nombre="tiktok" /></a>
        )}
      </div>

      <p className="foot">© {new Date().getFullYear()} Karin Schröder</p>
    </main>
  )
}
