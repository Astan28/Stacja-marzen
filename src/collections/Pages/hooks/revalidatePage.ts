import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, PayloadRequest } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Page } from '../../../payload-types'

// The menu, redirects and sections on other pages all link to a page by its address,
// so a change to one page has to refresh the whole site.
const refreshSite = ({ payload }: PayloadRequest) => {
  payload.logger.info('Revalidating the site after a page change')

  revalidateTag('global_header', { expire: 0 })
  revalidateTag('redirects', { expire: 0 })
  revalidateTag('pages-sitemap', 'max')
  revalidatePath('/', 'layout')
}

export const revalidatePage: CollectionAfterChangeHook<Page> = ({ doc, previousDoc, req }) => {
  // Draft saves of a never published page change nothing visitors can see.
  const isPublic = doc._status === 'published' || previousDoc?._status === 'published'

  if (!req.context.disableRevalidate && isPublic) refreshSite(req)

  return doc
}

export const revalidateDelete: CollectionAfterDeleteHook<Page> = ({ doc, req }) => {
  if (!req.context.disableRevalidate) refreshSite(req)

  return doc
}
