import type { Block } from 'payload'

import { anchorField } from '../../fields/anchor'
import { featureIconOptions } from './options'

export const Features: Block = {
  slug: 'features',
  interfaceName: 'FeaturesBlock',
  labels: { singular: 'Zalety', plural: 'Zalety' },
  fields: [
    { name: 'heading', type: 'text', label: 'Nagłówek', required: true },
    {
      name: 'items',
      type: 'array',
      label: 'Karty',
      labels: { singular: 'Karta', plural: 'Karty' },
      minRows: 1,
      maxRows: 9,
      required: true,
      fields: [
        {
          name: 'icon',
          type: 'select',
          label: 'Ikona',
          required: true,
          defaultValue: 'star',
          options: [...featureIconOptions],
        },
        { name: 'title', type: 'text', label: 'Tytuł', required: true },
        { name: 'description', type: 'textarea', label: 'Opis' },
      ],
    },
    anchorField,
  ],
}
