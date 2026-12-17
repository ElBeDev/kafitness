import { createHash } from 'crypto'

/**
 * El secreto que lleva el link de la vista previa. Si no hay uno propio en
 * PREVIEW_SECRET, sale del secreto del panel: así la vista previa anda sin
 * cargar otra variable. Igual hace falta estar logueado en el panel.
 */
export const secretoDeVistaPrevia = () =>
  process.env.PREVIEW_SECRET ||
  createHash('sha256').update(`vista-previa:${process.env.PAYLOAD_SECRET ?? ''}`).digest('hex').slice(0, 32)
