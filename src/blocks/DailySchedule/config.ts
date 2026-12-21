import type { Block } from 'payload'

import { anchorField } from '../../fields/anchor'

export const DailySchedule: Block = {
  slug: 'dailySchedule',
  interfaceName: 'DailyScheduleBlock',
  labels: { singular: 'Plan dnia', plural: 'Plan dnia' },
  fields: [
    { name: 'heading', type: 'text', label: 'Nagłówek', required: true },
    { name: 'intro', type: 'textarea', label: 'Wstęp', required: true },
    { name: 'introNote', type: 'textarea', label: 'Dopisek pod wstępem (opcjonalnie)' },
    {
      name: 'schedule',
      type: 'array',
      label: 'Punkty planu',
      labels: { singular: 'Punkt planu', plural: 'Punkty planu' },
      minRows: 1,
      required: true,
      fields: [
        { name: 'time', type: 'text', label: 'Godzina', required: true },
        { name: 'text', type: 'textarea', label: 'Opis', required: true },
      ],
    },
    anchorField,
  ],
}
