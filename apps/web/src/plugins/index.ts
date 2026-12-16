import { ecommercePlugin } from '@payloadcms/plugin-ecommerce'
import type { CollectionOverride } from '@payloadcms/plugin-ecommerce/types'
import { formBuilderPlugin } from '@payloadcms/plugin-form-builder'
import { seoPlugin } from '@payloadcms/plugin-seo'
import type { GenerateTitle, GenerateURL } from '@payloadcms/plugin-seo/types'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import type { Plugin } from 'payload'

import { adminOnlyFieldAccess } from '@/access/adminOnlyFieldAccess'
import { adminOrPublishedStatus } from '@/access/adminOrPublishedStatus'
import { customerOnlyFieldAccess } from '@/access/customerOnlyFieldAccess'
import { isAdmin } from '@/access/isAdmin'
import { isDocumentOwner } from '@/access/isDocumentOwner'
import { ProductsCollection } from '@/collections/Products'
import { MONEDAS } from '@/lib/moneda'
import { acordar } from '@/pagos/acordar'
import type { Page, Product } from '@/payload-types'
import { getServerSideURL } from '@/utilities/getURL'

const generateTitle: GenerateTitle<Product | Page> = ({ doc }) =>
  doc?.title ? `${doc.title} · Karin Schröder` : 'Karin Schröder · Coach Fitness & Personal Trainer'

const generateURL: GenerateURL<Product | Page> = ({ doc, collectionConfig }) =>
  `${getServerSideURL()}${collectionConfig?.slug === 'products' ? '/tienda' : ''}/${doc?.slug ?? ''}`

/** Lo interno del plugin que Karin no necesita ver en el menú. */
const oculta: CollectionOverride = ({ defaultCollection }) => ({
  ...defaultCollection,
  admin: { ...defaultCollection.admin, hidden: true },
})
const enTienda: CollectionOverride = ({ defaultCollection }) => ({
  ...defaultCollection,
  admin: { ...defaultCollection.admin, group: 'Tienda' },
})

export const plugins: Plugin[] = [
  vercelBlobStorage({
    // Sin token (en local), las imágenes van a public/media.
    enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
    // Las mismas columnas con y sin token: si no, la migración hecha en local
    // deja sin poder subir fotos a la publicada.
    alwaysInsertFields: true,
    collections: { media: true },
    token: process.env.BLOB_READ_WRITE_TOKEN,
    // Sube directo del navegador: Vercel corta los pedidos de más de 4,5 MB.
    clientUploads: true,
  }),
  seoPlugin({ generateTitle, generateURL }),
  formBuilderPlugin({
    fields: { payment: false, country: false, state: false, date: false, radio: false },
    formSubmissionOverrides: {
      labels: { singular: 'Respuesta', plural: 'Respuestas' },
      access: { delete: isAdmin, read: isAdmin, update: isAdmin },
      admin: { group: 'Sitio' },
    },
    formOverrides: {
      labels: { singular: 'Formulario', plural: 'Formularios' },
      access: { delete: isAdmin, read: isAdmin, update: isAdmin, create: isAdmin },
      admin: { group: 'Sitio' },
    },
  }),
  ecommercePlugin({
    access: { adminOnlyFieldAccess, adminOrPublishedStatus, customerOnlyFieldAccess, isAdmin, isDocumentOwner },
    customers: { slug: 'users' },
    currencies: MONEDAS,
    addresses: {
      supportedCountries: [{ label: 'Argentina', value: 'AR' }],
      addressesCollectionOverride: oculta,
    },
    carts: { cartsCollectionOverride: oculta },
    transactions: { transactionsCollectionOverride: oculta },
    orders: {
      ordersCollectionOverride: ({ defaultCollection }) => ({
        ...defaultCollection,
        admin: {
          ...defaultCollection.admin,
          group: 'Tienda',
          description: 'Lo que te compraron. Cambiá el estado a medida que avanza.',
          useAsTitle: 'nombre',
          defaultColumns: ['id', 'nombre', 'amount', 'pago', 'status', 'createdAt'],
        },
        defaultSort: '-createdAt',
        fields: [
          {
            type: 'row',
            fields: [
              { name: 'nombre', type: 'text', label: 'Nombre' },
              { name: 'telefono', type: 'text', label: 'Teléfono' },
            ],
          },
          { name: 'notas', type: 'textarea', label: 'Notas de quien compra' },
          ...defaultCollection.fields,
          {
            name: 'pago',
            type: 'select',
            label: 'Pago',
            defaultValue: 'a_coordinar',
            options: [
              { label: 'A coordinar', value: 'a_coordinar' },
              { label: 'Pagado', value: 'pagado' },
            ],
            admin: { position: 'sidebar' },
          },
        ],
      }),
    },
    payments: { paymentMethods: [acordar()] },
    products: {
      productsCollectionOverride: ProductsCollection,
      // El plugin rechaza lo que tenga stock 0, y un servicio siempre lo tiene.
      // Precio, stock y muestras se revisan en src/pagos/validarCompra.ts.
      validation: () => {},
      variants: {
        variantsCollectionOverride: oculta,
        variantTypesCollectionOverride: enTienda,
        variantOptionsCollectionOverride: oculta,
      },
    },
  }),
]
