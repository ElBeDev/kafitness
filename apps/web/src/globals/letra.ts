import type { Field } from 'payload'

import { CAJAS, COLORES, GROSORES, LETRAS, TAMANOS_RELATIVOS } from '@/sitio/opciones'

const COMO_ESTA = 'Como está'

/**
 * El desplegable «Letra» que va debajo de un texto en el panel: tipografía,
 * tamaño, grosor, mayúsculas y color sólo para ese texto
 * (docs/web/plan-panel-diseno.md, fase 6). Lo que queda vacío sigue como está.
 * En el sitio se aplica con src/sitio/letra.ts.
 */
export const letra = (name: string, label: string): Field => ({
  type: 'collapsible',
  label,
  admin: { initCollapsed: true },
  fields: [
    {
      name,
      type: 'group',
      label: false,
      admin: { hideGutter: true },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'fuente',
              type: 'select',
              label: 'Tipografía',
              options: Object.entries(LETRAS).map(([value, l]) => ({ label: l.nombre, value })),
              admin: { placeholder: COMO_ESTA },
            },
            {
              name: 'tamano',
              type: 'select',
              label: 'Tamaño',
              options: [...TAMANOS_RELATIVOS],
              admin: { placeholder: COMO_ESTA },
            },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'grosor',
              type: 'select',
              label: 'Grosor',
              options: [...GROSORES],
              admin: {
                placeholder: COMO_ESTA,
                description: 'Si la tipografía no tiene ese grosor, se usa una parecida que sí.',
              },
            },
            { name: 'caja', type: 'select', label: 'Mayúsculas', options: [...CAJAS], admin: { placeholder: COMO_ESTA } },
            { name: 'color', type: 'select', label: 'Color', options: [...COLORES], admin: { placeholder: COMO_ESTA } },
          ],
        },
      ],
    },
  ],
})
