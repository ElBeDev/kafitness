import { slugField, type CollectionConfig } from 'payload'

import { adminOnly } from '@/access/adminOnly'
import { revalidarSitio } from '@/globals/revalidar'

export const Categories: CollectionConfig = {
  slug: 'categories',
  labels: { singular: 'Categoría', plural: 'Categorías' },
  access: { create: adminOnly, delete: adminOnly, read: () => true, update: adminOnly },
  admin: { useAsTitle: 'title', group: 'Tienda', description: 'Los grupos con los que se filtra la tienda.' },
  hooks: {
    afterChange: [({ req }) => revalidarSitio(req)],
    afterDelete: [({ req }) => revalidarSitio(req)],
  },
  fields: [
    { name: 'title', type: 'text', label: 'Nombre', required: true },
    { name: 'orden', type: 'number', label: 'Orden', defaultValue: 0, admin: { description: 'De menor a mayor.' } },
    slugField({ position: undefined }),
  ],
}
