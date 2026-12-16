import type { Block } from 'payload'

export const MediaBlock: Block = {
  slug: 'mediaBlock',
  labels: { singular: 'Imagen o video', plural: 'Imágenes y videos' },
  interfaceName: 'MediaBlock',
  fields: [
    {
      name: 'media',
      label: 'Archivo',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
  ],
}
