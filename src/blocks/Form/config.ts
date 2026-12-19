import type { Block } from 'payload'

import { anchorField } from '../../fields/anchor'

export const FormBlock: Block = {
  slug: 'formBlock',
  interfaceName: 'FormBlock',
  fields: [
    { name: 'eyebrow', type: 'text', label: 'Napis nad nagłówkiem' },
    { name: 'heading', type: 'text', label: 'Nagłówek', required: true },
    { name: 'description', type: 'textarea', label: 'Opis' },
    {
      name: 'form',
      type: 'relationship',
      relationTo: 'forms',
      label: 'Formularz',
      required: true,
    },
    anchorField,
  ],
  graphQL: {
    singularName: 'FormBlock',
  },
  labels: {
    plural: 'Formularze',
    singular: 'Formularz',
  },
}
