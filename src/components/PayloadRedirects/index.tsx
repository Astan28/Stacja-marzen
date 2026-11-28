import type React from 'react'

import { notFound, redirect } from 'next/navigation'

import { getCachedRedirects } from '@/utilities/getRedirects'
import { pagePath } from '@/utilities/resolveLink'

interface Props {
  disableNotFound?: boolean
  url: string
}

/* This component helps us with SSR based dynamic redirects */
export const PayloadRedirects: React.FC<Props> = async ({ disableNotFound, url }) => {
  const redirects = await getCachedRedirects()()

  const redirectItem = redirects.find((item) => item.from === url)

  if (redirectItem) {
    if (redirectItem.to?.url) {
      redirect(redirectItem.to.url)
    }

    // getRedirects uses depth 1, so the referenced page arrives as an object.
    const target = redirectItem.to?.reference?.value

    if (typeof target === 'object' && target?.slug) {
      redirect(pagePath(target.slug))
    }
  }

  if (disableNotFound) return null

  notFound()
}
