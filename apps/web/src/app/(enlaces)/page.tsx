import type { Metadata } from 'next'
import Image from 'next/image'
import React from 'react'

import { Icono, type NombreIcono } from '@/sitio/Iconos'
import { Telon } from '@/sitio/Telon'
import { Titular } from '@/sitio/Titular'
import { SITIO_PUBLICO, getAjustes, getDiseno, getLinks, linkWhatsapp } from '@/sitio/datos'
import { con, letraDeTexto, letraDeTitulo } from '@/sitio/letra'
import { focoDe, srcDe } from '@/lib/imagen'
import { getServerSideURL } from '@/utilities/getURL'

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  title: 'Karin Schröder · Coach Fitness & Personal Trainer',
  description: 'Coach Fitness y Personal Trainer. Entrenamiento, nutrición y mentalidad: el cambio que buscás es posible.',
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/favicon.png' }] },
  openGraph: {
    type: 'website',
    title: 'Karin Schröder · Coach Fitness & Personal Trainer',
    description: 'El cambio que buscás es posible. Escribime y empezá hoy.',
    images: [{ url: '/og.jpg', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
  robots: SITIO_PUBLICO ? undefined : { index: false, follow: false },
}

/**
 * El inicio: la página de la bio de Instagram, igual a la del sitio original.
 * Foto, nombre, frase y botones (src/globals/Links.ts). El sitio completo está
 * en /sitio.
 */
export default async function Inicio() {
  const [links, ajustes, diseno] = await Promise.all([getLinks(), getAjustes(), getDiseno()])
  return (
    <>
      <Telon />
      <main className="card">
        <div className="avatar">
          <Image src={srcDe(links.foto, 'mediana') ?? '/karin-avatar.jpg'} alt="" width={240} height={240} priority style={focoDe(links.foto)} />
        </div>
        <Titular como="h1" lineas="Karin Schröder" style={letraDeTitulo(links.letraNombre, diseno).style} />
        <p className="role">Coach Fitness · Personal Trainer</p>
        <p {...con('tagline', letraDeTexto(links.letraFrase, true))}>{links.frase}</p>

        <div {...con('links', letraDeTexto(links.letraBotones))}>
          {links.items?.map((l, i) => {
            const href = l.url === 'whatsapp' ? linkWhatsapp(ajustes.whatsapp, 'Hola Karin!') : l.url
            const afuera = /^https:/.test(href)
            return (
              <a
                key={l.id ?? l.titulo}
                className={l.destacado ? 'link link--primary' : 'link'}
                style={{ '--i': i } as React.CSSProperties}
                href={href}
                {...(afuera ? { target: '_blank', rel: 'noopener' } : {})}
              >
                <span className="ico"><Icono nombre={(l.icono ?? 'casa') as NombreIcono} /></span>
                <span className="txt">{l.titulo}{l.detalle && <small>{l.detalle}</small>}</span>
                <span className="arrow" aria-hidden>→</span>
              </a>
            )
          })}
        </div>

        <p className="divider">Seguime</p>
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
    </>
  )
}
