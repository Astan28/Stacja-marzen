import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, PayloadRequest } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Event } from '../../../payload-types'

// An event shows on its own page and on the paginated, filtered gallery list. Which list
// pages it lands on depends on every other event's date, so a change refreshes both.
const refreshEvent = ({ payload }: PayloadRequest, slug?: string | null) => {
  payload.logger.info(`Revalidating the gallery after a change to event: ${slug ?? 'unknown'}`)

  if (slug) revalidatePath(`/zdjecia/${slug}`)
  revalidatePath('/zdjecia')
  revalidateTag('events-sitemap', { expire: 0 })
}

export const revalidateEvent: CollectionAfterChangeHook<Event> = ({ doc, previousDoc, req }) => {
  // Draft saves of a never published event change nothing visitors can see.
  const isPublic = doc._status === 'published' || previousDoc?._status === 'published'

  if (!req.context.disableRevalidate && isPublic) {
    refreshEvent(req, doc.slug)

    // A renamed event leaves its old address behind.
    if (previousDoc?.slug && previousDoc.slug !== doc.slug) {
      revalidatePath(`/zdjecia/${previousDoc.slug}`)
    }
  }

  return doc
}

export const revalidateEventDelete: CollectionAfterDeleteHook<Event> = ({ doc, req }) => {
  if (!req.context.disableRevalidate) refreshEvent(req, doc?.slug)

  return doc
}
