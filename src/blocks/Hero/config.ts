import type { Block } from 'payload'

import { linkField } from '../../fields/link'

export const Hero: Block = {
  slug: 'hero',
  interfaceName: 'HeroBlock',
  labels: { singular: 'Hero (góra strony)', plural: 'Hero' },
  fields: [
    { name: 'eyebrow', type: 'text', label: 'Hasło nad tytułem' },
    {
      name: 'title',
      type: 'textarea',
      label: 'Tytuł',
      required: true,
      admin: { description: 'Nowa linia łamie tytuł.' },
    },
    { name: 'description', type: 'textarea', label: 'Opis' },
    linkField({ name: 'button', label: 'Przycisk', required: false }),
    {
      name: 'showPhoneButton',
      type: 'checkbox',
      label: 'Pokaż przycisk „Zadzwoń” z numerem z ustawień strony',
      defaultValue: true,
    },
    { name: 'image', type: 'upload', relationTo: 'media', label: 'Zdjęcie', required: true },
  ],
}
