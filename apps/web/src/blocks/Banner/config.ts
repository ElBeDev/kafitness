import type { Block } from 'payload'

import {
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

export const Banner: Block = {
  slug: 'banner',
  labels: { singular: 'Aviso', plural: 'Avisos' },
  fields: [
    {
      name: 'style',
      type: 'select',
      label: 'Tipo',
      defaultValue: 'info',
      options: [
        { label: 'Información', value: 'info' },
        { label: 'Atención', value: 'warning' },
        { label: 'Error', value: 'error' },
        { label: 'Todo bien', value: 'success' },
      ],
      required: true,
    },
    {
      name: 'content',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [...rootFeatures, FixedToolbarFeature(), InlineToolbarFeature()]
        },
      }),
      label: false,
      required: true,
    },
  ],
  interfaceName: 'BannerBlock',
}
