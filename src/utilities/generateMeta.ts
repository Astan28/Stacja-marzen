import type { Metadata } from 'next'

import type { Config, Event, Media, Page } from '../payload-types'

import { getServerSideURL } from './getURL'
import { mergeOpenGraph } from './mergeOpenGraph'
import { pagePath } from './resolveLink'
import { SITE_NAME } from './siteName'

const getImageURL = (image?: Media | Config['db']['defaultIDType'] | null) => {
  if (!image || typeof image !== 'object') return undefined

  const url = image.sizes?.og?.url || image.url

  return url ? getServerSideURL() + url : undefined
}

/** Pages and events both carry a title, a slug and the SEO plugin's `meta` group. */
type MetaDoc = Partial<Page> | Partial<Event>

export const generateMeta = async (args: {
  doc: MetaDoc | null
  /** Address of the document, for pages that do not sit at `/<slug>`. */
  path?: string
}): Promise<Metadata> => {
  const { doc, path } = args

  const ogImage = getImageURL(doc?.meta?.image)

  // The SEO plugin already appends the site name to titles it generates.
  const title =
    doc?.meta?.title ||
    (doc?.title && doc.slug !== 'home' ? `${doc.title} | ${SITE_NAME}` : SITE_NAME)

  return {
    description: doc?.meta?.description,
    openGraph: mergeOpenGraph({
      description: doc?.meta?.description || '',
      images: ogImage ? [{ url: ogImage }] : undefined,
      title,
      url: path ?? (doc?.slug ? pagePath(doc.slug) : '/'),
    }),
    title,
  }
}
