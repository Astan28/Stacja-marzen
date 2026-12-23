import type { CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'
import { revalidateSiteAfterChange, revalidateSiteAfterDelete } from '../hooks/revalidateSite'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Plik', plural: 'Media' },
  folders: true,
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: 'Opis zdjęcia',
      required: true,
      admin: {
        description: 'Co widać na zdjęciu. Czytają to osoby niewidome i wyszukiwarki.',
      },
    },
  ],
  upload: {
    // Files go to Neon Object Storage via the s3Storage plugin in src/plugins.
    // No staticDir: local disk is disabled, since Vercel's filesystem does not
    // persist between deploys or survive a cold start.
    mimeTypes: ['image/*'],
    adminThumbnail: 'thumbnail',
    focalPoint: true,
    imageSizes: [
      { name: 'thumbnail', width: 300 },
      { name: 'og', width: 1200, height: 630, crop: 'center' },
    ],
  },
  hooks: {
    afterChange: [revalidateSiteAfterChange],
    afterDelete: [revalidateSiteAfterDelete],
  },
}
