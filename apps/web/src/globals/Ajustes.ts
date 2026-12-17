import type { GlobalConfig } from 'payload'

import { adminOnly } from '@/access/adminOnly'
import { conVistaPrevia } from './borrador'

const { livePreview, ...borrador } = conVistaPrevia('/sitio')

/** Contacto, redes y menú: lo que se repite en todo el sitio. */
export const Ajustes: GlobalConfig = {
  slug: 'ajustes',
  label: 'Contacto y menú',
  access: { read: () => true, update: adminOnly },
  admin: { group: 'Sitio', description: 'Se usa en todo el sitio: botones de WhatsApp, pie de página y menú.', livePreview },
  ...borrador,
  fields: [
    {
      name: 'whatsapp',
      type: 'text',
      label: 'WhatsApp',
      defaultValue: '5491160531533',
      required: true,
      admin: { description: 'Sólo números, con 549 adelante. Ej.: 5491160531533' },
      validate: (value: unknown) => /^\d{10,15}$/.test(String(value ?? '')) || 'Sólo números, sin espacios ni signos.',
    },
    { name: 'mail', type: 'email', label: 'Mail', defaultValue: 'kafitnessok@gmail.com', required: true },
    {
      type: 'row',
      fields: [
        { name: 'instagram', type: 'text', label: 'Instagram', defaultValue: 'https://instagram.com/_karinschroder' },
        { name: 'tiktok', type: 'text', label: 'TikTok', defaultValue: 'https://tiktok.com/@_karinschroder' },
      ],
    },
    { name: 'ciudad', type: 'text', label: 'Ciudad', defaultValue: 'Buenos Aires, Argentina' },
    {
      name: 'menu',
      type: 'array',
      label: 'Menú',
      labels: { singular: 'Ítem', plural: 'Ítems' },
      maxRows: 6,
      defaultValue: [
        { texto: 'Sobre mí', url: '/sitio#sobre' },
        { texto: 'Servicios', url: '/sitio#servicios' },
        { texto: 'Método', url: '/sitio#metodo' },
        { texto: 'Tienda', url: '/tienda' },
      ],
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'texto', type: 'text', label: 'Texto', required: true },
            { name: 'url', type: 'text', label: 'A dónde lleva', required: true },
          ],
        },
      ],
    },
  ],
}
