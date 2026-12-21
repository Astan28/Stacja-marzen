import type { Block } from 'payload'

import { anchorField } from '../../fields/anchor'

export const Activities: Block = {
  slug: 'activities',
  interfaceName: 'ActivitiesBlock',
  labels: { singular: 'Zajęcia', plural: 'Zajęcia' },
  fields: [
    { name: 'heading', type: 'text', label: 'Nagłówek', required: true },
    { name: 'intro', type: 'textarea', label: 'Wstęp', required: true },
    { name: 'introNote', type: 'textarea', label: 'Dopisek pod wstępem (opcjonalnie)' },
    {
      name: 'items',
      type: 'array',
      label: 'Lista zajęć',
      labels: { singular: 'Zajęcia', plural: 'Lista zajęć' },
      minRows: 1,
      required: true,
      fields: [
        { name: 'title', type: 'text', label: 'Nazwa', required: true },
        { name: 'text', type: 'textarea', label: 'Opis', required: true },
      ],
    },
    anchorField,
  ],
}
