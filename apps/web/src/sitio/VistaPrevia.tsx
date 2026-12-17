'use client'

import { RefreshRouteOnSave } from '@payloadcms/live-preview-react'
import { useRouter } from 'next/navigation'
import React, { useSyncExternalStore } from 'react'

const nada = () => () => {}

/**
 * Sólo existe cuando se está viendo un borrador. Dentro del panel, vuelve a
 * pedir la página cada vez que se guarda un cambio, así la vista previa
 * acompaña lo que se escribe. Fuera del panel avisa que eso no es lo publicado
 * y deja salir.
 */
export function VistaPrevia() {
  const router = useRouter()
  const origen = useSyncExternalStore(nada, () => window.location.origin, () => '')
  const enPanel = useSyncExternalStore(nada, () => window.self !== window.top, () => true)
  if (!origen) return null
  return (
    <>
      <RefreshRouteOnSave refresh={() => router.refresh()} serverURL={origen} />
      {!enPanel && (
        // Es una ruta del servidor que borra la cookie: tiene que ser una navegación completa.
        // eslint-disable-next-line @next/next/no-html-link-for-pages
        <a className="aviso-borrador" href="/next/exit-preview">
          Estás viendo el borrador, no lo publicado. <b>Salir</b>
        </a>
      )}
    </>
  )
}
