import type { Block, Field } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { link } from '@/fields/link'

const columnFields: Field[] = [
  {
    name: 'size',
    type: 'select',
    label: 'Ancho',
    defaultValue: 'full',
    options: [
      {
        label: 'Un tercio',
        value: 'oneThird',
      },
      {
        label: 'La mitad',
        value: 'half',
      },
      {
        label: 'Dos tercios',
        value: 'twoThirds',
      },
      {
        label: 'Todo',
        value: 'full',
      },
    ],
  },
  {
    name: 'richText',
    type: 'richText',
    editor: lexicalEditor({
      features: ({ rootFeatures }) => {
        return [
          ...rootFeatures,
          HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
          FixedToolbarFeature(),
          InlineToolbarFeature(),
        ]
      },
    }),
    label: false,
  },
  {
    name: 'enableLink',
    type: 'checkbox',
    label: 'Con link',
  },
  link({
    overrides: {
      admin: {
        condition: (_: unknown, { enableLink }: { enableLink?: boolean }) => Boolean(enableLink),
      },
    },
  }),
]

export const Content: Block = {
  slug: 'content',
  labels: { singular: 'Texto en columnas', plural: 'Textos en columnas' },
  interfaceName: 'ContentBlock',
  fields: [
    {
      name: 'columns',
      type: 'array',
      label: 'Columnas',
      labels: { singular: 'Columna', plural: 'Columnas' },
      admin: {
        initCollapsed: true,
      },
      fields: columnFields,
    },
  ],
}
