import React from 'react'

import type { TicketBlock as Props } from '@/payload-types'

import { ButtonLink } from '@/components/ButtonLink'
import { resolveLink } from '@/utilities/resolveLink'

export const TicketBlock: React.FC<Props> = ({ eyebrow, heading, description, button, anchor }) => {
  const link = resolveLink(button)

  return (
    <section className="text-navy px-8 py-20" id={anchor || undefined}>
      <div className="bg-ticket border-navy rounded-ticket mx-auto flex max-w-[880px] flex-col items-center gap-4 border-4 border-dashed px-[clamp(16px,5vw,40px)] py-[clamp(28px,6vw,48px)] text-center">
        {eyebrow && (
          <p className="font-display text-base font-semibold tracking-[0.14em] uppercase">
            {eyebrow}
          </p>
        )}
        <h2 className="font-display text-[clamp(30px,8vw,44px)] leading-[1.1] font-bold">
          {heading}
        </h2>
        {description && <p className="max-w-[30em] text-[19px]">{description}</p>}
        {link && (
          <ButtonLink
            className="mt-1.5 px-9 py-4"
            href={link.href}
            newTab={link.newTab}
            size="lg"
            variant="ticket"
          >
            {link.label}
          </ButtonLink>
        )}
      </div>
    </section>
  )
}
