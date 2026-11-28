import type { Block } from 'payload'

import { anchorField } from '../../fields/anchor'
import { linkField } from '../../fields/link'

export const Ticket: Block = {
  slug: 'ticket',
  interfaceName: 'TicketBlock',
  labels: { singular: 'Bilet (zapisy)', plural: 'Bilety' },
  fields: [
    { name: 'eyebrow', type: 'text', label: 'Napis nad nagłówkiem' },
    { name: 'heading', type: 'text', label: 'Nagłówek', required: true },
    { name: 'description', type: 'textarea', label: 'Opis' },
    linkField({ name: 'button', label: 'Przycisk', required: false }),
    anchorField,
  ],
}
