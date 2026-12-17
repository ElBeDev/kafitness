import type { GlobalConfig } from 'payload'

import { adminOnly } from '@/access/adminOnly'
import {
  ACENTOS,
  ESPACIOS,
  GROSORES,
  LETRAS_TEXTO,
  LETRAS_TITULOS,
  TAMANOS_TEXTO,
  TAMANOS_TITULOS,
} from '@/sitio/opciones'
import { conVistaPrevia } from './borrador'

const opciones = (letras: Record<string, { nombre: string }>) =>
  Object.entries(letras).map(([value, l]) => ({ label: l.nombre, value }))

const { livePreview, ...borrador } = conVistaPrevia('/sitio')

/**
 * La tipografía, los tamaños y el color de acento de todo el sitio. Los valores
 * por omisión son el diseño original: mientras nadie toque nada, se ve igual.
 */
export const Diseno: GlobalConfig = {
  slug: 'diseno',
  label: 'Diseño',
  access: { read: () => true, update: adminOnly },
  admin: {
    group: 'Sitio',
    description:
      'La base de todo el sitio, por si querés cambiar todo de una vez. No hace falta tocarla: cada texto tiene su propio «Letra» en Página de inicio y en Portada.',
    livePreview,
  },
  ...borrador,
  fields: [
    {
      type: 'collapsible',
      label: 'Títulos',
      fields: [
        {
          name: 'letraTitulos',
          type: 'select',
          label: 'Letra',
          defaultValue: 'anton',
          required: true,
          options: opciones(LETRAS_TITULOS),
          admin: { isClearable: false, description: 'Para algo más delicado probá Bebas Neue, Oswald con grosor fino o Cormorant.' },
        },
        {
          type: 'row',
          fields: [
            {
              name: 'grosorTitulos',
              type: 'select',
              label: 'Grosor',
              defaultValue: '400',
              required: true,
              options: [...GROSORES],
              admin: { isClearable: false, description: 'Anton y Bebas Neue traen un solo grosor: si elegís uno más liviano se usa Oswald, que tiene la misma forma.' },
            },
            {
              name: 'tamanoTitulos',
              type: 'select',
              label: 'Tamaño',
              defaultValue: '100',
              required: true,
              options: [...TAMANOS_TITULOS],
              admin: { isClearable: false },
            },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'espacioTitulos',
              type: 'select',
              label: 'Espacio entre letras',
              defaultValue: '-0.032em',
              required: true,
              options: [...ESPACIOS],
              admin: { isClearable: false },
            },
            { name: 'mayusculas', type: 'checkbox', label: 'Todo en mayúsculas', defaultValue: true },
          ],
        },
      ],
    },
    {
      type: 'collapsible',
      label: 'Texto',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'letraTexto',
              type: 'select',
              label: 'Letra',
              defaultValue: 'instrument',
              required: true,
              options: opciones(LETRAS_TEXTO),
              admin: { isClearable: false },
            },
            {
              name: 'tamanoTexto',
              type: 'select',
              label: 'Tamaño',
              defaultValue: '100',
              required: true,
              options: [...TAMANOS_TEXTO],
              admin: { isClearable: false },
            },
          ],
        },
      ],
    },
    {
      type: 'collapsible',
      label: 'Color',
      fields: [
        {
          name: 'acento',
          type: 'select',
          label: 'Color de acento',
          defaultValue: '#9E4F6B',
          required: true,
          options: [...ACENTOS],
          admin: { isClearable: false, description: 'El de los puntos, los números y las frases destacadas.' },
        },
      ],
    },
  ],
}
