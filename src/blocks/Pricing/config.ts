import type { Block } from 'payload'

import { anchorField } from '../../fields/anchor'
import { linkField } from '../../fields/link'

export const Pricing: Block = {
  slug: 'pricing',
  interfaceName: 'PricingBlock',
  labels: { singular: 'Cennik', plural: 'Cennik' },
  fields: [
    { name: 'heading', type: 'text', label: 'Nagłówek', required: true },
    { name: 'intro', type: 'textarea', label: 'Wstęp', required: true },
    {
      name: 'priceItems',
      type: 'array',
      label: 'Pozycje cennika',
      labels: { singular: 'Pozycja', plural: 'Pozycje' },
      minRows: 1,
      required: true,
      fields: [
        { name: 'title', type: 'text', label: 'Nazwa', required: true },
        { name: 'description', type: 'textarea', label: 'Opis (opcjonalnie)' },
        { name: 'price', type: 'text', label: 'Cena', required: true },
        {
          name: 'highlighted',
          type: 'checkbox',
          label: 'Wyróżniona pozycja (np. z dofinansowaniem)',
        },
      ],
    },
    { name: 'dietsHeading', type: 'text', label: 'Nagłówek wyżywienia', required: true },
    { name: 'dietsIntro', type: 'textarea', label: 'Tekst pod nagłówkiem (opcjonalnie)' },
    {
      name: 'diets',
      type: 'array',
      label: 'Diety',
      labels: { singular: 'Dieta', plural: 'Diety' },
      minRows: 1,
      required: true,
      fields: [
        { name: 'name', type: 'text', label: 'Nazwa diety', required: true },
        {
          name: 'price',
          type: 'text',
          label: 'Cena za dzień (bez jednostki, np. 21,5)',
          required: true,
        },
      ],
    },
    { name: 'subsidiesHeading', type: 'text', label: 'Nagłówek dofinansowań', required: true },
    { name: 'subsidiesIntro', type: 'textarea', label: 'Tekst pod nagłówkiem (opcjonalnie)' },
    {
      name: 'subsidies',
      type: 'array',
      label: 'Dofinansowania',
      labels: { singular: 'Dofinansowanie', plural: 'Dofinansowania' },
      minRows: 1,
      required: true,
      fields: [
        { name: 'amount', type: 'text', label: 'Kwota', required: true },
        { name: 'label', type: 'text', label: 'Opis', required: true },
      ],
    },
    { name: 'subsidiesNote', type: 'textarea', label: 'Dopisek pod dofinansowaniami (opcjonalnie)' },
    { name: 'footnote', type: 'textarea', label: 'Stopka prawna (opcjonalnie)' },
    linkField({ name: 'cta', label: 'Przycisk (opcjonalnie)', required: false }),
    anchorField,
  ],
}
