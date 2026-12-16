import { slugField, type CollectionConfig } from 'payload'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

import { adminOnly } from '@/access/adminOnly'
import { adminOrPublishedStatus } from '@/access/adminOrPublishedStatus'
import { Banner } from '@/blocks/Banner/config'
import { CallToAction } from '@/blocks/CallToAction/config'
import { Content } from '@/blocks/Content/config'
import { FormBlock } from '@/blocks/Form/config'
import { MediaBlock } from '@/blocks/MediaBlock/config'
import { revalidarSitio } from '@/globals/revalidar'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'

/** Direcciones que ya usa el sitio: una página con ese nombre no se vería nunca. */
const RESERVADAS = ['tienda', 'pedido', 'links', 'admin', 'api', 'next']

/** Páginas sueltas que arma Karin con bloques (cambios y devoluciones, un evento…). */
export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: 'Página', plural: 'Páginas' },
  access: { create: adminOnly, delete: adminOnly, read: adminOrPublishedStatus, update: adminOnly },
  admin: {
    group: 'Sitio',
    description: 'Páginas extra. La principal se edita en «Portada».',
    defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
    livePreview: { url: ({ data }) => generatePreviewPath({ slug: data?.slug, collection: 'pages' }) },
    preview: (data) => generatePreviewPath({ slug: data?.slug as string, collection: 'pages' }),
    useAsTitle: 'title',
  },
  hooks: {
    afterChange: [({ req }) => revalidarSitio(req)],
    afterDelete: [({ req }) => revalidarSitio(req)],
  },
  fields: [
    { name: 'title', type: 'text', label: 'Título', required: true },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Contenido',
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              label: 'Bloques',
              labels: { singular: 'Bloque', plural: 'Bloques' },
              blocks: [Content, MediaBlock, CallToAction, Banner, FormBlock],
              required: true,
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
    slugField({
      overrides: (field) => {
        const slug = field.fields.find((f) => 'name' in f && f.name === 'slug')
        if (slug && slug.type === 'text') {
          slug.validate = (value: unknown) =>
            !value
              ? 'Falta la dirección.'
              : RESERVADAS.includes(String(value))
                ? 'Esa dirección ya la usa el sitio. Elegí otra.'
                : true
        }
        return field
      },
    }),
  ],
  versions: { drafts: { autosave: true }, maxPerDoc: 20 },
}
