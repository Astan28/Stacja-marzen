import type { Block } from 'payload'

import { anchorField } from '../../fields/anchor'

export const TextImage: Block = {
  slug: 'textImage',
  interfaceName: 'TextImageBlock',
  labels: { singular: 'Tekst ze zdjęciem', plural: 'Tekst ze zdjęciem' },
  fields: [
    { name: 'heading', type: 'text', label: 'Nagłówek', required: true },
    { name: 'body', type: 'richText', label: 'Tekst', required: true },
    { name: 'image', type: 'upload', relationTo: 'media', label: 'Zdjęcie', required: true },
    anchorField,
  ],
}
