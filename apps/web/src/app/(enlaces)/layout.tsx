import React from 'react'

import { fuentes } from '@/sitio/fuentes'
import { TelonUnaVez } from '@/sitio/Telon'
import '@/sitio/links.css'
import '@/sitio/telon.css'

/** /links va sin barra ni pie, como en el sitio original. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={fuentes} suppressHydrationWarning>
      <head><TelonUnaVez /></head>
      <body>{children}</body>
    </html>
  )
}
