import type { Page } from '@/payload-types'

export type LinkData = {
  label?: string | null
  type?: ('reference' | 'custom') | null
  newTab?: boolean | null
  reference?: (number | null) | Page
  url?: string | null
}

export type ResolvedLink = {
  href: string
  label: string
  newTab: boolean
}

export const pagePath = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)

/** Returns null when the link has no usable target, for example a deleted page. */
export const resolveLink = (link?: LinkData | null, label?: string): ResolvedLink | null => {
  if (!link) return null

  let href: string | null | undefined

  if (link.type === 'custom') {
    href = link.url
  } else if (typeof link.reference === 'object' && link.reference?.slug) {
    href = pagePath(link.reference.slug)
  }

  const text = label ?? link.label

  if (!href || !text) return null

  return { href, label: text, newTab: Boolean(link.newTab) }
}
