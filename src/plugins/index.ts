import { formBuilderPlugin } from '@payloadcms/plugin-form-builder'
import { redirectsPlugin } from '@payloadcms/plugin-redirects'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { s3Storage } from '@payloadcms/storage-s3'
import { Plugin } from 'payload'
import { revalidateRedirects } from '@/hooks/revalidateRedirects'
import { GenerateTitle, GenerateURL } from '@payloadcms/plugin-seo/types'
import { FixedToolbarFeature, HeadingFeature, lexicalEditor } from '@payloadcms/richtext-lexical'

import { Page } from '@/payload-types'
import { rejectHoneypotSubmission } from '@/hooks/rejectHoneypotSubmission'
import { getServerSideURL } from '@/utilities/getURL'
import { SITE_NAME } from '@/utilities/siteName'
import { MEDIA_BUCKET, mediaPublicBaseUrl } from '@/utilities/mediaStorage'

const generateTitle: GenerateTitle<Page> = ({ doc }) => {
  return doc?.title ? `${doc.title} | ${SITE_NAME}` : SITE_NAME
}

const generateURL: GenerateURL<Page> = ({ doc }) => {
  const url = getServerSideURL()

  return doc?.slug && doc.slug !== 'home' ? `${url}/${doc.slug}` : url
}

export const plugins: Plugin[] = [
  // Media lives in Neon Object Storage, which branches with the database.
  // Vercel's filesystem is ephemeral, so local-disk uploads never survive a
  // deploy or a cold start. Credentials come from the AWS_* variables that
  // `neon config apply` / `neon env pull` write into .env.
  s3Storage({
    bucket: MEDIA_BUCKET,
    collections: {
      media: {
        // Serve objects straight from the bucket instead of proxying every
        // request through /api/media/file/*. The bucket is public_read, so
        // Next.js image optimization and the CDN can fetch them directly.
        disablePayloadAccessControl: true,
        generateFileURL: ({ filename, prefix }) =>
          [mediaPublicBaseUrl(), prefix, filename].filter(Boolean).join('/'),
      },
      documents: {
        // Same bucket as `media`, under its own prefix so PDFs don't mix with images.
        prefix: 'documents',
        disablePayloadAccessControl: true,
        generateFileURL: ({ filename, prefix }) =>
          [mediaPublicBaseUrl(), prefix, filename].filter(Boolean).join('/'),
      },
    },
    config: {
      // Neon requires path-style addressing; credentials and region are read
      // from the standard AWS env chain.
      forcePathStyle: true,
    },
  }),
  redirectsPlugin({
    collections: ['pages'],
    overrides: {
      labels: { singular: 'Przekierowanie', plural: 'Przekierowania' },
      // @ts-expect-error - This is a valid override, mapped fields don't resolve to the same type
      fields: ({ defaultFields }) => {
        return defaultFields.map((field) => {
          if ('name' in field && field.name === 'from') {
            return {
              ...field,
              admin: {
                description: 'Po zmianie tego pola trzeba przebudować stronę.',
              },
            }
          }
          return field
        })
      },
      hooks: {
        afterChange: [revalidateRedirects],
      },
    },
  }),
  seoPlugin({
    generateTitle,
    generateURL,
  }),
  formBuilderPlugin({
    fields: {
      payment: false,
      date: true,
    },
    formOverrides: {
      labels: { singular: 'Formularz', plural: 'Formularze' },
      fields: ({ defaultFields }) => {
        return defaultFields.map((field) => {
          if ('name' in field && field.name === 'confirmationMessage') {
            return {
              ...field,
              editor: lexicalEditor({
                features: ({ rootFeatures }) => {
                  return [
                    ...rootFeatures,
                    FixedToolbarFeature(),
                    HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
                  ]
                },
              }),
            }
          }
          return field
        })
      },
    },
    formSubmissionOverrides: {
      labels: { singular: 'Zgłoszenie', plural: 'Zgłoszenia' },
      hooks: {
        beforeChange: [rejectHoneypotSubmission],
      },
    },
  }),
]
