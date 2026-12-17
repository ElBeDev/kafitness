import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import React from 'react'

import { Proveedores } from '@/providers'
import { Barra } from '@/sitio/Barra'
import { Interacciones } from '@/sitio/Interacciones'
import { Pie } from '@/sitio/Pie'
import { TelonUnaVez } from '@/sitio/Telon'
import { SITIO_PUBLICO, getAjustes, getDiseno, linkWhatsapp } from '@/sitio/datos'
import { estiloDe } from '@/sitio/estilo'
import { VistaPrevia } from '@/sitio/VistaPrevia'
import { fuentes } from '@/sitio/fuentes'
import { getServerSideURL } from '@/utilities/getURL'
import './globals.css'

const titulo = 'Karin Schröder · Coach Fitness & Personal Trainer'

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  title: { default: titulo, template: '%s · Karin Schröder' },
  description:
    'Coach Fitness y Personal Trainer. Entrenamiento, nutrición y mentalidad para construir tu mejor versión con hábitos sostenibles. +6 años acompañando transformaciones reales.',
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/favicon.png' }] },
  openGraph: {
    type: 'website',
    title: titulo,
    description: 'El cambio que buscás es posible. Entrenamiento + Nutrición + Mentalidad para tu mejor versión.',
    images: [{ url: '/og.jpg', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
  robots: SITIO_PUBLICO ? undefined : { index: false, follow: false },
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [ajustes, diseno, { isEnabled: borrador }] = await Promise.all([getAjustes(), getDiseno(), draftMode()])
  return (
    <html lang="es-AR" className={fuentes} style={estiloDe(diseno)} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><TelonUnaVez /></head>
      <body>
        <Proveedores>
          <Barra
            menu={ajustes.menu ?? []}
            whatsapp={linkWhatsapp(
              ajustes.whatsapp,
              'Hola Karin! Quiero info sobre tus planes de entrenamiento.',
            )}
            whatsappCorto={`https://wa.me/${ajustes.whatsapp}`}
          />
          <main>{children}</main>
          <Pie ajustes={ajustes} />
          <Interacciones />
          {borrador && <VistaPrevia />}
        </Proveedores>
      </body>
    </html>
  )
}
