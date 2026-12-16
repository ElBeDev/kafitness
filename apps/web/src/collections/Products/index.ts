import { slugField, type Field } from 'payload'
import type { CollectionOverride } from '@payloadcms/plugin-ecommerce/types'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { revalidarSitio } from '@/globals/revalidar'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'

/** El stock no aplica a los servicios: se esconde. */
const soloConEnvio = (field: Field): Field =>
  'name' in field && field.name === 'inventory'
    ? ({
        ...field,
        admin: { ...field.admin, condition: (data) => data?.tipo === 'fisico' && !data?.enableVariants },
      } as Field)
    : field

export const ProductsCollection: CollectionOverride = ({ defaultCollection }) => ({
  ...defaultCollection,
  labels: { singular: 'Producto', plural: 'Productos' },
  admin: {
    ...defaultCollection?.admin,
    group: 'Tienda',
    description: 'Todo lo que se vende: planes, asesorías y productos con envío.',
    defaultColumns: ['title', 'tipo', 'priceInARS', 'inventory', 'muestra', '_status'],
    livePreview: { url: ({ data }) => generatePreviewPath({ slug: data?.slug, collection: 'products' }) },
    preview: (data) => generatePreviewPath({ slug: data?.slug as string, collection: 'products' }),
    useAsTitle: 'title',
  },
  hooks: {
    ...defaultCollection?.hooks,
    afterChange: [...(defaultCollection?.hooks?.afterChange ?? []), ({ req }) => revalidarSitio(req)],
    afterDelete: [...(defaultCollection?.hooks?.afterDelete ?? []), ({ req }) => revalidarSitio(req)],
  },
  defaultPopulate: {
    ...defaultCollection?.defaultPopulate,
    title: true,
    slug: true,
    tipo: true,
    muestra: true,
    gallery: true,
    enableVariants: true,
    priceInARS: true,
    inventory: true,
  },
  fields: [
    { name: 'title', type: 'text', label: 'Nombre', required: true },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Qué es',
          fields: [
            {
              name: 'resumen',
              type: 'textarea',
              label: 'En una línea',
              maxLength: 160,
              admin: { description: 'Se ve en la tienda, debajo del nombre.' },
            },
            {
              name: 'description',
              type: 'richText',
              label: 'Descripción',
              editor: lexicalEditor({
                features: ({ rootFeatures }) => [
                  ...rootFeatures,
                  HeadingFeature({ enabledHeadingSizes: ['h2', 'h3'] }),
                  FixedToolbarFeature(),
                  InlineToolbarFeature(),
                ],
              }),
            },
            {
              name: 'gallery',
              type: 'array',
              label: 'Fotos',
              labels: { singular: 'Foto', plural: 'Fotos' },
              admin: { description: 'La primera es la que se ve en la tienda.' },
              fields: [{ name: 'image', type: 'upload', label: 'Foto', relationTo: 'media', required: true }],
            },
          ],
        },
        {
          label: 'Precio y stock',
          fields: [
            ...defaultCollection.fields.map(soloConEnvio),
            {
              name: 'relatedProducts',
              type: 'relationship',
              label: 'También puede interesar',
              hasMany: true,
              relationTo: 'products',
              filterOptions: ({ id }) => (id ? { id: { not_in: [id] } } : true),
            },
          ],
        },
        {
          name: 'meta',
          label: 'Google y redes',
          fields: [
            OverviewField({ titlePath: 'meta.title', descriptionPath: 'meta.description', imagePath: 'meta.image' }),
            MetaTitleField({ hasGenerateFn: true }),
            MetaImageField({ relationTo: 'media' }),
            MetaDescriptionField({}),
            PreviewField({ hasGenerateFn: true, titlePath: 'meta.title', descriptionPath: 'meta.description' }),
          ],
        },
      ],
    },
    {
      name: 'tipo',
      type: 'select',
      label: 'Tipo',
      required: true,
      defaultValue: 'servicio',
      options: [
        { label: 'Servicio (plan, asesoría)', value: 'servicio' },
        { label: 'Producto con envío', value: 'fisico' },
      ],
      admin: {
        position: 'sidebar',
        description: 'Si es un producto con envío, al comprar se pide la dirección y se descuenta stock.',
      },
    },
    {
      name: 'muestra',
      type: 'checkbox',
      label: 'Es una muestra',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Se ve en la tienda con la etiqueta «Muestra», pero no se puede comprar.',
      },
    },
    {
      name: 'categories',
      type: 'relationship',
      label: 'Categorías',
      admin: { position: 'sidebar', sortOptions: 'title' },
      hasMany: true,
      relationTo: 'categories',
    },
    slugField(),
  ],
})
