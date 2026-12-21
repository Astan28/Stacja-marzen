import React from 'react'

import type { BirthdayOfferBlock as Props } from '@/payload-types'

import { ButtonLink } from '@/components/ButtonLink'
import { resolveLink } from '@/utilities/resolveLink'
import { cn } from '@/utilities/ui'

const subheading = 'font-display text-brand text-[28px] leading-tight font-bold'

export const BirthdayOfferBlock: React.FC<Props> = ({
  heading,
  tagline,
  intro,
  introExtra,
  introNote,
  includesHeading,
  includes,
  stepsHeading,
  steps,
  cta,
  anchor,
}) => {
  const link = resolveLink(cta)

  return (
    <section className="section flex flex-col gap-10" id={anchor || undefined}>
      <div className="flex flex-col gap-2">
        <h2 className="heading">{heading}</h2>
        <p className="font-display text-navy text-xl font-semibold">{tagline}</p>
        <p className="mt-1 max-w-[34em]">{intro}</p>
        {introExtra && <p className="max-w-[34em]">{introExtra}</p>}
        {introNote && <p className="text-ink-muted mt-1 max-w-[44em] text-base">{introNote}</p>}
      </div>

      <div className="flex flex-col gap-4">
        <h3 className={subheading}>{includesHeading}</h3>
        <div className="rounded-card flex flex-col bg-white px-6 sm:px-9">
          {includes.map((item, index) => (
            <div
              className={cn(
                'flex items-start gap-3.5 py-4',
                index < includes.length - 1 && 'border-border border-b',
              )}
              key={item.id}
            >
              <div
                aria-hidden="true"
                className="bg-reviews text-navy flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-extrabold"
              >
                ✓
              </div>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <h3 className={subheading}>{stepsHeading}</h3>
        <div className="flex flex-col gap-3.5">
          {steps.map((step, index) => (
            <div className="rounded-card flex items-start gap-4 bg-white p-5" key={step.id}>
              <div
                aria-hidden="true"
                className="bg-brand font-display flex size-9 shrink-0 items-center justify-center rounded-full font-bold text-white"
              >
                {index + 1}
              </div>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
        {link && (
          <div className="mt-4 flex justify-center">
            <ButtonLink href={link.href} newTab={link.newTab} size="lg">
              {link.label}
            </ButtonLink>
          </div>
        )}
      </div>
    </section>
  )
}
