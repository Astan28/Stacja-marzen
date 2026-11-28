import React from 'react'

import type { ComingSoonBlock as Props } from '@/payload-types'

import { PhoneButton } from '@/components/PhoneButton'

export const ComingSoonBlock: React.FC<Props> = ({ heading, description, showPhoneButton }) => (
  <section className="section flex flex-col items-center gap-5 text-center">
    <h1 className="heading">{heading}</h1>
    {description && <p className="text-ink-soft max-w-[30em]">{description}</p>}
    {showPhoneButton && <PhoneButton variant="brand" />}
  </section>
)
