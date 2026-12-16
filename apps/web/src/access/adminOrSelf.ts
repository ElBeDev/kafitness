import type { Access } from 'payload'

import { checkRole } from '@/access/utilities'

/** Quien administra ve a todos; cualquier otra cuenta, sólo la propia. */
export const adminOrSelf: Access = ({ req: { user } }) => {
  if (!user) return false
  if (checkRole(['admin'], user)) return true
  return { id: { equals: user.id } }
}
