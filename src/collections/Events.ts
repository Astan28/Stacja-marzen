import type { CollectionConfig } from 'payload'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import { slugField } from 'payload'

import { authenticated } from '../access/authenticated'
import { authenticatedOrPublished } from '../access/authenticatedOrPublished'
import { revalidateEvent, revalidateEventDelete } from './Events/hooks/revalidateEvent'

/**
 * Categories come from the old WordPress site, where they were free-form tags. They are a
 * fixed list here because the gallery filters them with pills, and a pill row only reads
 * well with a handful of options.
 */
export const eventCategories = [
  { label: 'Zajęcia', value: 'zajecia' },
  { label: 'Wydarzenia', value: 'wydarzenia' },
  { label: 'Urodziny', value: 'urodziny' },
  { label: 'Inne', value: 'inne' },
] as const

export type EventCategory = (typeof eventCategories)[number]['value']

export const Events: CollectionConfig<'events'> = {
  slug: 'events',
  labels: { singular: 'Wydarzenie', plural: 'Z życia żłobka' },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  // What gets populated when an event is referenced from somewhere else.
  defaultPopulate: {
    title: true,
    slug: true,
    eventDate: true,
    cover: true,
  },
  admin: {
    defaultColumns: ['title', 'eventDate', 'category', '_status'],
    useAsTitle: 'title',
    description:
      'Kolaże zdjęć z zajęć, świąt i spotkań. Najnowsze wydarzenia pokazują się na stronie „Z życia żłobka” jako pierwsze.',
    livePreview: {
      url: ({ data }) => generateEventPreviewPath(data?.slug as string | undefined),
    },
    preview: (data) => generateEventPreviewPath(data?.slug as string | undefined),
  },
  // Newest first, matching the order the gallery shows.
  defaultSort: '-eventDate',
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Tytuł',
      required: true,
      admin: {
        description: 'Np. „Odwiedziny alpak”. Powtarzające się tytuły rozróżnia data.',
      },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Treść',
          fields: [
            {
              name: 'cover',
              type: 'upload',
              relationTo: 'media',
              label: 'Kolaż główny',
              required: true,
              admin: {
                description: 'Zdjęcie na kafelku w galerii i na górze strony wydarzenia.',
              },
            },
            {
              name: 'description',
              type: 'richText',
              label: 'Opis',
              admin: {
                description: 'Kilka zdań o tym, co się działo. Można zostawić puste.',
              },
            },
            {
              name: 'gallery',
              type: 'upload',
              relationTo: 'media',
              label: 'Więcej kolaży',
              hasMany: true,
              admin: {
                description:
                  'Dodatkowe zdjęcia pod opisem. Można je powiększyć kliknięciem. Zostaw puste, jeśli wystarczy jeden kolaż.',
              },
            },
          ],
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({ hasGenerateFn: true }),
            MetaImageField({ relationTo: 'media' }),
            MetaDescriptionField({}),
            PreviewField({
              hasGenerateFn: true,
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'eventDate',
      type: 'date',
      label: 'Data wydarzenia',
      required: true,
      defaultValue: () => new Date().toISOString(),
      admin: {
        position: 'sidebar',
        date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMMM yyyy' },
        description: 'Decyduje o kolejności w galerii.',
      },
    },
    {
      name: 'category',
      type: 'select',
      label: 'Kategoria',
      required: true,
      defaultValue: 'zajecia',
      options: [...eventCategories],
      admin: {
        position: 'sidebar',
        description: 'Po tym filtrują przyciski nad galerią.',
      },
    },
    slugField(),
  ],
  hooks: {
    afterChange: [revalidateEvent],
    afterDelete: [revalidateEventDelete],
  },
  versions: {
    drafts: {
      autosave: { interval: 100 },
      schedulePublish: true,
    },
    maxPerDoc: 20,
  },
}

const generateEventPreviewPath = (slug?: string) => {
  if (!slug) return null

  const params = new URLSearchParams({
    path: `/zdjecia/${encodeURIComponent(slug)}`,
    previewSecret: process.env.PREVIEW_SECRET || '',
  })

  return `/next/preview?${params.toString()}`
}
