import type { GlobalConfig } from 'payload'

import { secretoDeVistaPrevia } from '@/utilities/vistaPrevia'
import { revalidarSitio } from './revalidar'

/**
 * Lo que comparten las secciones del sitio que se editan con vista previa
 * (docs/web/plan-panel-diseno.md): se guardan solas como borrador mientras se
 * escribe, la vista previa muestra ese borrador y el sitio cambia recién al
 * publicar.
 */
export const conVistaPrevia = (ruta: string): Pick<GlobalConfig, 'versions' | 'hooks'> & { livePreview: object } => ({
  versions: { drafts: { autosave: { interval: 350 } }, max: 25 },
  hooks: {
    // Los borradores no tocan el sitio público: se renueva sólo al publicar.
    afterChange: [({ doc, req }) => (doc?._status === 'draft' ? undefined : revalidarSitio(req))],
  },
  livePreview: {
    url: () => `/next/preview?${new URLSearchParams({ path: ruta, previewSecret: secretoDeVistaPrevia() })}`,
  },
})
