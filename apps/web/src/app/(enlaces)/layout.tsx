import React from 'react'

import { fuentes } from '@/sitio/fuentes'
import '@/sitio/links.css'

/** /links va sin barra ni pie, como en el sitio original. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={fuentes}>
      <body>{children}</body>
    </html>
  )
}
