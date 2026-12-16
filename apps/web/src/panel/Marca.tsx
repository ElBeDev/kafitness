import React from 'react'

/** El monograma KS del sitio. */
export const Icono: React.FC = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/favicon.svg" alt="KA Fitness" width={28} height={28} />
)

export const Logo: React.FC = () => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/favicon.svg" alt="" width={64} height={64} />
    <span style={{ fontSize: 24, letterSpacing: '-0.01em' }}>
      Karin <b>Schröder</b>
    </span>
  </div>
)
