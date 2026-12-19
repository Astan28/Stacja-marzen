import type { Block } from 'payload'

import { anchorField } from '../../fields/anchor'

export const ContactInfo: Block = {
  slug: 'contactInfo',
  interfaceName: 'ContactInfoBlock',
  labels: { singular: 'Kontakt', plural: 'Kontakt' },
  fields: [
    { name: 'heading', type: 'text', label: 'Nagłówek', required: true },
    { name: 'description', type: 'textarea', label: 'Tekst' },
    {
      name: 'showMap',
      type: 'checkbox',
      label: 'Pokaż mapę',
      defaultValue: true,
    },
    anchorField,
  ],
}
