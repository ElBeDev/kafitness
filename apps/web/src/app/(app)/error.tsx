'use client'

import React from 'react'

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="wrap pagina">
      <h1 className="pagina__titulo">Algo salió mal</h1>
      <p className="pagina__bajada">Puede ser la conexión. Probá de nuevo.</p>
      <p style={{ marginTop: '1.6rem' }}>
        <button type="button" className="btn-cta" onClick={reset}>Reintentar</button>
      </p>
    </div>
  )
}
