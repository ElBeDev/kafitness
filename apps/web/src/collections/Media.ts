import type { CollectionConfig } from 'payload'

import {
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import path from 'path'
import { fileURLToPath } from 'url'

import { adminOnly } from '@/access/adminOnly'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Imagen', plural: 'Imágenes' },
  admin: { group: 'Sitio', description: 'Todas las fotos y videos del sitio y la tienda.' },
  access: {
    create: adminOnly,
    delete: adminOnly,
    read: () => true,
    update: adminOnly,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: 'Qué se ve en la imagen',
      admin: { description: 'Para quien no puede verla y para Google. Ej.: Karin entrenando en el gym.' },
      required: true,
    },
    {
      name: 'caption',
      type: 'richText',
      label: 'Epígrafe',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [...rootFeatures, FixedToolbarFeature(), InlineToolbarFeature()]
        },
      }),
    },
  ],
  upload: {
    staticDir: path.resolve(dirname, '../../public/media'),
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'video/mp4'],
    // Las fotos del celular pesan varios MB: se guardan ya achicadas.
    resizeOptions: { width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true },
    // Los tamaños se hacen al subir. El optimizador de Vercel no se usa: tiene un
    // cupo por mes y, cuando se acaba, las fotos dejan de verse (docs/web/web.md).
    imageSizes: [
      { name: 'chica', width: 200, formatOptions: { format: 'webp', options: { quality: 78 } } },
      { name: 'mediana', width: 900, formatOptions: { format: 'webp', options: { quality: 80 } } },
    ],
    adminThumbnail: 'chica',
    formatOptions: { format: 'webp', options: { quality: 82 } },
  },
}
