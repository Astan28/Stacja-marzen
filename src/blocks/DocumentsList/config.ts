import type { Block } from 'payload'

/**
 * "Do pobrania": a plain list of downloadable PDFs, matching design/do-pobrania.html.
 * Each row is just a title and a file — no dates, categories or SEO per document — so
 * like FacilityGallery's photos, they live directly on the page rather than in their
 * own collection. The file itself lives in the `documents` upload collection so it can
 * be swapped or added to from the admin without touching this block's config.
 */
export const DocumentsList: Block = {
  slug: 'documentsList',
  interfaceName: 'DocumentsListBlock',
  labels: { singular: 'Lista dokumentów', plural: 'Listy dokumentów' },
  fields: [
    { name: 'heading', type: 'text', label: 'Nagłówek', required: true },
    {
      name: 'intro',
      type: 'textarea',
      label: 'Tekst pod nagłówkiem',
      defaultValue: 'Dokumenty i formularze dla rodziców w jednym miejscu.',
    },
    {
      name: 'items',
      type: 'array',
      label: 'Dokumenty',
      labels: { singular: 'Dokument', plural: 'Dokumenty' },
      minRows: 1,
      fields: [
        {
          name: 'title',
          type: 'text',
          label: 'Nazwa',
          required: true,
        },
        {
          name: 'file',
          type: 'upload',
          relationTo: 'documents',
          label: 'Plik PDF',
          admin: {
            description: 'Można dodać później — bez pliku wiersz pokazuje samą nazwę.',
          },
        },
      ],
    },
  ],
}
