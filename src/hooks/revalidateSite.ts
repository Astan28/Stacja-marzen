import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

// Reviews, media and settings can appear on any page, so a change refreshes the whole site.

export const revalidateSiteAfterChange: CollectionAfterChangeHook = ({ doc, req: { context } }) => {
  if (!context.disableRevalidate) revalidatePath('/', 'layout')
  return doc
}

export const revalidateSiteAfterDelete: CollectionAfterDeleteHook = ({ doc, req: { context } }) => {
  if (!context.disableRevalidate) revalidatePath('/', 'layout')
  return doc
}

export const revalidateGlobal: GlobalAfterChangeHook = ({ doc, global, req: { context } }) => {
  if (!context.disableRevalidate) {
    revalidateTag(`global_${global.slug}`, { expire: 0 })
    revalidatePath('/', 'layout')
  }
  return doc
}
