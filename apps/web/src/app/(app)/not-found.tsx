import Link from 'next/link'
import React from 'react'

export default function NotFound() {
  return (
    <div className="wrap pagina">
      <h1 className="pagina__titulo">Esta página no existe</h1>
      <p className="pagina__bajada">Puede que el link esté viejo o mal escrito.</p>
      <p style={{ marginTop: '1.6rem' }}>
        <Link href="/" className="btn-cta">Ir al inicio</Link>
      </p>
    </div>
  )
}
