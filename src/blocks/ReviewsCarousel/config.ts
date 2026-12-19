import type { Block } from 'payload'

import { anchorField } from '../../fields/anchor'

export const ReviewsCarousel: Block = {
  slug: 'reviewsCarousel',
  interfaceName: 'ReviewsCarouselBlock',
  labels: { singular: 'Karuzela opinii', plural: 'Karuzela opinii' },
  fields: [
    { name: 'heading', type: 'text', label: 'Nagłówek', required: true },
    {
      name: 'ratingSummary',
      type: 'text',
      label: 'Podsumowanie ocen',
      admin: { description: 'Wpisywane ręcznie, np. „5,0 / 5 · 10 opinii w Google”.' },
    },
    anchorField,
  ],
}
