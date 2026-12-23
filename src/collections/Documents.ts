import type { CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'

export const Documents: CollectionConfig = {
  slug: 'documents',
  labels: { singular: 'Dokument', plural: 'Dokumenty' },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Nazwa',
      required: true,
      admin: {
        description: 'Np. "Statut żłobka". Widoczna na stronie i użyta jako nazwa pobieranego pliku.',
      },
    },
  ],
  upload: {
    // Files go to Neon Object Storage via the s3Storage plugin in src/plugins,
    // same as `media` — no staticDir, local disk does not survive a Vercel deploy.
    mimeTypes: ['application/pdf'],
  },
}
