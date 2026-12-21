import type { Block } from 'payload'

import { anchorField } from '../../fields/anchor'
import { linkField } from '../../fields/link'

export const BirthdayOffer: Block = {
  slug: 'birthdayOffer',
  interfaceName: 'BirthdayOfferBlock',
  labels: { singular: 'Oferta urodzinowa', plural: 'Oferta urodzinowa' },
  fields: [
    { name: 'heading', type: 'text', label: 'Nagłówek', required: true },
    {
      name: 'tagline',
      type: 'text',
      label: 'Podtytuł (np. „Urodziny w Stacji Marzeń”)',
      required: true,
    },
    { name: 'intro', type: 'textarea', label: 'Wstęp', required: true },
    { name: 'introExtra', type: 'textarea', label: 'Dodatkowy akapit (opcjonalnie)' },
    { name: 'introNote', type: 'textarea', label: 'Dopisek pod wstępem (opcjonalnie)' },
    {
      name: 'includesHeading',
      type: 'text',
      label: 'Nagłówek listy elementów pakietu',
      required: true,
    },
    {
      name: 'includes',
      type: 'array',
      label: 'Elementy pakietu',
      labels: { singular: 'Element', plural: 'Elementy pakietu' },
      minRows: 1,
      required: true,
      fields: [{ name: 'text', type: 'textarea', label: 'Treść', required: true }],
    },
    { name: 'stepsHeading', type: 'text', label: 'Nagłówek kroków rezerwacji', required: true },
    {
      name: 'steps',
      type: 'array',
      label: 'Kroki rezerwacji',
      labels: { singular: 'Krok', plural: 'Kroki' },
      minRows: 1,
      required: true,
      fields: [{ name: 'text', type: 'textarea', label: 'Treść', required: true }],
    },
    linkField({ name: 'cta', label: 'Przycisk (opcjonalnie)', required: false }),
    anchorField,
  ],
}
