import type { Block } from 'payload'

export const ComingSoon: Block = {
  slug: 'comingSoon',
  interfaceName: 'ComingSoonBlock',
  labels: { singular: 'W przygotowaniu', plural: 'W przygotowaniu' },
  fields: [
    { name: 'heading', type: 'text', label: 'Nagłówek', required: true },
    {
      name: 'description',
      type: 'textarea',
      label: 'Tekst',
      defaultValue: 'Ta strona jest w przygotowaniu. Zadzwoń, chętnie odpowiemy na pytania.',
    },
    {
      name: 'showPhoneButton',
      type: 'checkbox',
      label: 'Pokaż przycisk „Zadzwoń” z numerem z ustawień strony',
      defaultValue: true,
    },
  ],
}
