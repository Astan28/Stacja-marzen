import type { Block } from 'payload'

/**
 * The header of the "Z życia żłobka" page. The list of events below it is built from the
 * `events` collection by the page itself, so this block holds only the wording above it.
 */
export const EventsArchive: Block = {
  slug: 'eventsArchive',
  interfaceName: 'EventsArchiveBlock',
  labels: { singular: 'Nagłówek galerii', plural: 'Nagłówek galerii' },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: 'Nagłówek',
      required: true,
      admin: {
        description:
          'Same wydarzenia dodaje się w zakładce „Z życia żłobka”. Tutaj ustawiasz tylko tekst nad galerią.',
      },
    },
    {
      name: 'intro',
      type: 'textarea',
      label: 'Tekst pod nagłówkiem',
      defaultValue: 'Kolaże z zajęć, świąt i spotkań. Kliknij, aby zobaczyć wydarzenie.',
    },
  ],
}
