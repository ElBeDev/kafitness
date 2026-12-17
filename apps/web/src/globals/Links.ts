import type { GlobalConfig } from 'payload'

import { adminOnly } from '@/access/adminOnly'
import { conVistaPrevia } from './borrador'
import { letra } from './letra'

const { livePreview, ...borrador } = conVistaPrevia('/')

/** La página de inicio: la foto, la frase y los botones. Es la de la bio de Instagram. */
export const Links: GlobalConfig = {
  slug: 'links',
  label: 'Página de inicio',
  access: { read: () => true, update: adminOnly },
  admin: {
    group: 'Sitio',
    livePreview,
    description:
      'Lo primero que se ve al entrar, y lo que va en la bio de Instagram: la foto, la frase y los botones. Debajo de cada texto hay un desplegable «Letra» para cambiarle la tipografía, el tamaño, el grosor y el color sólo a ese texto.',
  },
  ...borrador,
  fields: [
    letra('letraNombre', 'Letra del nombre'),
    { name: 'frase', type: 'text', label: 'Frase', defaultValue: 'El cambio que buscás es posible.', required: true },
    letra('letraFrase', 'Letra de la frase'),
    {
      name: 'foto',
      type: 'upload',
      relationTo: 'media',
      label: 'Foto',
      admin: { description: 'Cuadrada. Si no hay ninguna, se usa la del sitio original.' },
    },
    {
      name: 'items',
      type: 'array',
      label: 'Links',
      labels: { singular: 'Link', plural: 'Links' },
      defaultValue: [
        { titulo: 'Escribime por WhatsApp', detalle: 'Empecemos hoy', icono: 'whatsapp', url: 'whatsapp', destacado: true },
        { titulo: 'Mi sitio web', detalle: 'Servicios y método', icono: 'casa', url: '/sitio' },
        { titulo: 'Planes de entrenamiento', detalle: 'Personalizados, a tu ritmo', icono: 'pesa', url: '/sitio#servicios' },
        { titulo: 'Suplementos', detalle: 'Mirá la tienda', icono: 'bolsa', url: '/tienda?categoria=suplementos' },
      ],
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'titulo', type: 'text', label: 'Título', required: true },
            { name: 'detalle', type: 'text', label: 'Detalle' },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'url',
              type: 'text',
              label: 'A dónde lleva',
              required: true,
              admin: { description: 'Un link completo, una página del sitio (/sitio, /tienda) o la palabra whatsapp.' },
              validate: (value: unknown) =>
                /^(https:\/\/|\/|whatsapp$|mailto:)/.test(String(value ?? '')) ||
                'Tiene que empezar con https:// o con /, o ser la palabra whatsapp.',
            },
            {
              name: 'icono',
              type: 'select',
              label: 'Ícono',
              defaultValue: 'casa',
              options: [
                { label: 'WhatsApp', value: 'whatsapp' },
                { label: 'Casa', value: 'casa' },
                { label: 'Pesa', value: 'pesa' },
                { label: 'Bolsa de compras', value: 'bolsa' },
              ],
            },
          ],
        },
        { name: 'destacado', type: 'checkbox', label: 'Destacado (en oscuro)' },
      ],
    },
    letra('letraBotones', 'Letra de los botones'),
  ],
}
