import type { Payload } from 'payload'
import React from 'react'

import './inicio.scss'

/** La bienvenida del panel: lo que Karin hace seguido, a un toque. */
export const Inicio: React.FC<{ payload: Payload }> = async ({ payload }) => {
  const [pendientes, muestras] = await Promise.all([
    payload.count({ collection: 'orders', where: { status: { equals: 'processing' } } }),
    payload.count({ collection: 'products', where: { muestra: { equals: true } } }),
  ])

  const accesos = [
    {
      href: '/admin/collections/orders',
      titulo: pendientes.totalDocs ? `Pedidos por atender: ${pendientes.totalDocs}` : 'Pedidos',
      texto: 'Ver quién compró y marcar lo pagado y lo entregado.',
    },
    { href: '/admin/collections/products/create', titulo: 'Agregar un producto', texto: 'Un plan, una asesoría o algo con envío.' },
    { href: '/admin/globals/links', titulo: 'Página de inicio', texto: 'Lo primero que se ve: foto, frase y botones.' },
    { href: '/admin/globals/portada', titulo: 'Mi sitio web', texto: 'Textos, foto de portada y testimonios.' },
    { href: '/admin/globals/diseno', titulo: 'Diseño', texto: 'La letra, los tamaños y el color, viendo cómo queda.' },
    { href: '/admin/collections/media', titulo: 'Fotos', texto: 'La biblioteca: subir, elegir y encuadrar.' },
    { href: '/', titulo: 'Ver el sitio', texto: 'Como lo ve la gente.' },
  ]

  return (
    <div className="inicio">
      <h2>Hola 👋</h2>
      {muestras.totalDocs > 0 && (
        <p className="inicio__aviso">
          Hay {muestras.totalDocs} {muestras.totalDocs === 1 ? 'producto' : 'productos'} de muestra, con precios
          inventados. Se ven en la tienda pero no se pueden comprar. Cargá los tuyos y después borralos.
        </p>
      )}
      <div className="inicio__accesos">
        {accesos.map((a) => (
          <a key={a.href} href={a.href}>
            <b>{a.titulo}</b>
            <span>{a.texto}</span>
          </a>
        ))}
      </div>
    </div>
  )
}
