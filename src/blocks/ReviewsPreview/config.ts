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
    // The train now shows every review; kept (hidden) so old picks don't need a migration.
    {
      name: 'reviews',
      type: 'relationship',
      relationTo: 'reviews',
      label: 'Wybrane opinie',
      hasMany: true,
      admin: { hidden: true },
    },
    // No longer rendered: the homepage shows every review, so there's no "all reviews" page to link to.
    linkField({ name: 'button', label: 'Przycisk', required: false, admin: { hidden: true } }),
    anchorField,
  ],
}
