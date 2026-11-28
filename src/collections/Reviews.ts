import type { CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'
import { revalidateSiteAfterChange, revalidateSiteAfterDelete } from '../hooks/revalidateSite'

export const Reviews: CollectionConfig = {
  slug: 'reviews',
  labels: { singular: 'Opinia', plural: 'Opinie' },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'rating', 'order'],
  },
  defaultSort: 'order',
  fields: [
    { name: 'name', type: 'text', label: 'Imię', required: true },
    {
      name: 'text',
      type: 'textarea',
      label: 'Treść',
      required: true,
      admin: { description: 'Bez cudzysłowów, strona dodaje je sama.' },
    },
    {
      name: 'rating',
      type: 'number',
      label: 'Ocena (1–5)',
      required: true,
      defaultValue: 5,
      min: 1,
      max: 5,
      validate: (value: number | null | undefined) =>
        (typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= 5) ||
        'Podaj liczbę od 1 do 5.',
    },
    {
      name: 'order',
      type: 'number',
      label: 'Kolejność',
      defaultValue: 100,
      admin: { position: 'sidebar', description: 'Mniejsza liczba oznacza wyższą pozycję.' },
    },
  ],
  hooks: {
    afterChange: [revalidateSiteAfterChange],
    afterDelete: [revalidateSiteAfterDelete],
  },
}
