import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { Activities } from '../../blocks/Activities/config'
import { AdaptationGuide } from '../../blocks/AdaptationGuide/config'
import { BirthdayOffer } from '../../blocks/BirthdayOffer/config'
import { ComingSoon } from '../../blocks/ComingSoon/config'
import { DailySchedule } from '../../blocks/DailySchedule/config'
import { DocumentsList } from '../../blocks/DocumentsList/config'
import { EventsArchive } from '../../blocks/EventsArchive/config'
import { FacilityGallery } from '../../blocks/FacilityGallery/config'
import { ContactInfo } from '../../blocks/ContactInfo/config'
import { Features } from '../../blocks/Features/config'
import { FormBlock } from '../../blocks/Form/config'
import { GalleryPreview } from '../../blocks/GalleryPreview/config'
import { Hero } from '../../blocks/Hero/config'
import { Pricing } from '../../blocks/Pricing/config'
import { ReviewsCarousel } from '../../blocks/ReviewsCarousel/config'
import { ReviewsPreview } from '../../blocks/ReviewsPreview/config'
import { TextImage } from '../../blocks/TextImage/config'
import { Ticket } from '../../blocks/Ticket/config'
import { slugField } from 'payload'
import { populatePublishedAt } from '../../hooks/populatePublishedAt'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { revalidateDelete, revalidatePage } from './hooks/revalidatePage'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  labels: { singular: 'Strona', plural: 'Strony' },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  // This config controls what's populated by default when a page is referenced
  // https://payloadcms.com/docs/queries/select#defaultpopulate-collection-config-property
  // Type safe if the collection slug generic is passed to `CollectionConfig` - `CollectionConfig<'pages'>
  defaultPopulate: {
    title: true,
    slug: true,
  },
  admin: {
    defaultColumns: ['title', 'slug', 'updatedAt'],
    livePreview: {
      url: ({ data }) => generatePreviewPath({ slug: data?.slug }),
    },
    preview: (data) => generatePreviewPath({ slug: data?.slug as string }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Tytuł',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              label: 'Sekcje',
              labels: { singular: 'sekcję', plural: 'Sekcje' },
              blocks: [
                Hero,
                TextImage,
                Features,
                GalleryPreview,
                ReviewsPreview,
                ReviewsCarousel,
                Ticket,
                ContactInfo,
                AdaptationGuide,
                Pricing,
                DailySchedule,
                Activities,
                BirthdayOffer,
                EventsArchive,
                FacilityGallery,
                DocumentsList,
                ComingSoon,
                FormBlock,
              ],
              required: true,
              admin: {
                initCollapsed: true,
              },
            },
          ],
          label: 'Treść',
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
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),

            MetaDescriptionField({}),
            PreviewField({
              // if the `generateUrl` function is configured
              hasGenerateFn: true,

              // field paths to match the target field for data
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      label: 'Data publikacji',
      admin: {
        position: 'sidebar',
      },
    },
    slugField(),
  ],
  hooks: {
    afterChange: [revalidatePage],
    beforeChange: [populatePublishedAt],
    afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100, // We set this interval for optimal live preview
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
