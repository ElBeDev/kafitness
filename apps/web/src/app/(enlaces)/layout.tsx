import { draftMode } from 'next/headers'
import React from 'react'

import { getDiseno } from '@/sitio/datos'
import { estiloDe } from '@/sitio/estilo'
import { fuentes } from '@/sitio/fuentes'
import { TelonUnaVez } from '@/sitio/Telon'
import { VistaPrevia } from '@/sitio/VistaPrevia'
import '@/sitio/links.css'
import '@/sitio/telon.css'

/** El inicio va sin barra ni pie, como la página de links del sitio original. */
export default async function Layout({ children }: { children: React.ReactNode }) {
  const [diseno, { isEnabled: borrador }] = await Promise.all([getDiseno(), draftMode()])
  return (
    <html lang="es-AR" className={fuentes} style={estiloDe(diseno)} suppressHydrationWarning>
      <head><TelonUnaVez /></head>
      <body>
        {children}
        {borrador && <VistaPrevia />}
      </body>
    </html>
  )
}
