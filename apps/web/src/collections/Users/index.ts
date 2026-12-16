import type { CollectionConfig } from 'payload'

import { adminOnly } from '@/access/adminOnly'
import { adminOnlyFieldAccess } from '@/access/adminOnlyFieldAccess'
import { adminOrSelf } from '@/access/adminOrSelf'
import { checkRole } from '@/access/utilities'

/**
 * Quienes administran el sitio. No hay registro público: la primera cuenta se
 * crea con `npm run admin:alta` y las demás, desde el panel. Los clientes
 * compran sin cuenta.
 */
export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Cuenta', plural: 'Equipo' },
  access: {
    admin: ({ req: { user } }) => checkRole(['admin'], user),
    create: adminOnly,
    delete: adminOnly,
    read: adminOrSelf,
    unlock: adminOnly,
    update: adminOrSelf,
  },
  admin: {
    group: 'Ajustes',
    description: 'Las personas que pueden entrar a este panel.',
    defaultColumns: ['name', 'username', 'roles'],
    useAsTitle: 'name',
  },
  // Se entra con el usuario o con el mail.
  auth: {
    loginWithUsername: { allowEmailLogin: true, requireEmail: false, requireUsername: true },
    tokenExpiration: 1209600,
    maxLoginAttempts: 8,
    lockTime: 15 * 60 * 1000,
  },
  fields: [
    { name: 'name', type: 'text', label: 'Nombre' },
    {
      name: 'roles',
      type: 'select',
      label: 'Permisos',
      saveToJWT: true,
      access: { create: adminOnlyFieldAccess, read: adminOnlyFieldAccess, update: adminOnlyFieldAccess },
      defaultValue: ['customer'],
      hasMany: true,
      required: true,
      options: [
        { label: 'Administra el sitio', value: 'admin' },
        { label: 'Sin acceso al panel', value: 'customer' },
      ],
    },
  ],
}
