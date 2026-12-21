import type { Block } from 'payload'

import { anchorField } from '../../fields/anchor'
import { linkField } from '../../fields/link'

export const AdaptationGuide: Block = {
  slug: 'adaptationGuide',
  interfaceName: 'AdaptationGuideBlock',
  labels: { singular: 'Przewodnik adaptacji', plural: 'Przewodnik adaptacji' },
  fields: [
    { name: 'heading', type: 'text', label: 'Nagłówek', required: true },
    { name: 'intro', type: 'textarea', label: 'Wstęp', required: true },
    { name: 'introNote', type: 'textarea', label: 'Dopisek pod wstępem (opcjonalnie)' },
    {
      name: 'sections',
      type: 'array',
      label: 'Sekcje tekstowe',
      labels: { singular: 'Sekcja', plural: 'Sekcje' },
      fields: [
        { name: 'heading', type: 'text', label: 'Nagłówek sekcji', required: true },
        {
          name: 'body',
          type: 'textarea',
          label: 'Tekst (osobne akapity w osobnych liniach)',
          required: true,
        },
      ],
    },
    { name: 'tipsHeading', type: 'text', label: 'Nagłówek listy rad', required: true },
    {
      name: 'tips',
      type: 'array',
      label: 'Rady',
      labels: { singular: 'Rada', plural: 'Rady' },
      minRows: 1,
      required: true,
      fields: [{ name: 'text', type: 'textarea', label: 'Treść', required: true }],
    },
    { name: 'scheduleHeading', type: 'text', label: 'Nagłówek harmonogramu', required: true },
    {
      name: 'scheduleDays',
      type: 'array',
      label: 'Dni',
      labels: { singular: 'Dzień', plural: 'Dni' },
      minRows: 1,
      required: true,
      fields: [
        { name: 'label', type: 'text', label: 'Nazwa dnia', required: true },
        { name: 'text', type: 'textarea', label: 'Opis', required: true },
      ],
    },
    { name: 'scheduleNote', type: 'textarea', label: 'Dopisek pod harmonogramem (opcjonalnie)' },
    { name: 'stepsHeading', type: 'text', label: 'Nagłówek kroków', required: true },
    {
      name: 'steps',
      type: 'array',
      label: 'Kroki',
      labels: { singular: 'Krok', plural: 'Kroki' },
      minRows: 1,
      required: true,
      fields: [
        { name: 'title', type: 'text', label: 'Tytuł', required: true },
        { name: 'description', type: 'textarea', label: 'Opis', required: true },
        linkField({ required: false }),
      ],
    },
    anchorField,
  ],
}
