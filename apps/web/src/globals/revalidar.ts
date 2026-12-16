import { revalidatePath } from 'next/cache'
import type { PayloadRequest } from 'payload'

/**
 * Lo que se guarda en el panel se ve al momento en el sitio. Todo cuelga del
 * mismo layout y el sitio es chico: se renueva entero en vez de adivinar qué
 * páginas muestran cada dato. Los scripts corren sin Next y lo saltean con
 * `context: { sinRevalidar: true }`.
 */
export function revalidarSitio(req: PayloadRequest) {
  if (req.context?.sinRevalidar) return
  try {
    revalidatePath('/', 'layout')
  } catch (err) {
    req.payload.logger.warn({ err, msg: 'No se pudo renovar el sitio' })
  }
}
