import React from 'react'

import { ButtonLink } from '@/components/ButtonLink'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { telHref } from '@/utilities/telHref'

/** "Zadzwoń: …" with the number from site settings. Renders nothing without a number. */
export async function PhoneButton({ variant }: { variant: 'outline' | 'outlineOnDark' | 'brand' }) {
  const { phone } = await getCachedGlobal('site-settings')()

  if (!phone) return null

  return (
    <ButtonLink href={telHref(phone)} size="lg" variant={variant}>
      Zadzwoń: {phone}
    </ButtonLink>
  )
}
