import type { Block } from 'payload'

import { anchorField } from '../../fields/anchor'
import { linkField } from '../../fields/link'

export const ReviewsPreview: Block = {
  slug: 'reviewsPreview',
  interfaceName: 'ReviewsPreviewBlock',
  labels: { singular: 'Opinie rodziców', plural: 'Opinie rodziców' },
  fields: [
    { name: 'heading', type: 'text', label: 'Nagłówek', required: true },
    {
      name: 'ratingSummary',
      type: 'text',
      label: 'Podsumowanie ocen',
      admin: { description: 'Wpisywane ręcznie, np. „5,0 / 5 · 10 opinii w Google”.' },
    },
    {
      name: 'reviews',
      type: 'relationship',
      relationTo: 'reviews',
      label: 'Wybrane opinie',
      hasMany: true,
      required: true,
      maxRows: 6,
      admin: { description: 'Kolejność na liście to kolejność na stronie.' },
    },
    linkField({ name: 'button', label: 'Przycisk', required: false }),
    anchorField,
  ],
}
