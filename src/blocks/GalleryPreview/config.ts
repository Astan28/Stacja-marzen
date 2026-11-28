import type { Block } from 'payload'

import { anchorField } from '../../fields/anchor'
import { linkField } from '../../fields/link'

export const GalleryPreview: Block = {
  slug: 'galleryPreview',
  interfaceName: 'GalleryPreviewBlock',
  labels: { singular: 'Podgląd galerii', plural: 'Podgląd galerii' },
  fields: [
    { name: 'heading', type: 'text', label: 'Nagłówek', required: true },
    { name: 'subtitle', type: 'text', label: 'Podtytuł' },
    {
      name: 'images',
      type: 'upload',
      relationTo: 'media',
      label: 'Zdjęcia (3)',
      hasMany: true,
      required: true,
      minRows: 3,
      maxRows: 3,
    },
    {
      name: 'links',
      type: 'array',
      label: 'Przyciski',
      labels: { singular: 'Przycisk', plural: 'Przyciski' },
      maxRows: 2,
      fields: [linkField()],
    },
    anchorField,
  ],
}
