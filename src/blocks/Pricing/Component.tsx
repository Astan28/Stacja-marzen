import React from 'react'

import type { PricingBlock as Props } from '@/payload-types'

import { ButtonLink } from '@/components/ButtonLink'
import { resolveLink } from '@/utilities/resolveLink'
import { cn } from '@/utilities/ui'

const subheading = 'font-display text-brand text-[28px] leading-tight font-bold'

export const PricingBlock: React.FC<Props> = ({
  heading,
  intro,
  priceItems,
  dietsHeading,
  dietsIntro,
  diets,
  subsidiesHeading,
  subsidiesIntro,
  subsidies,
  subsidiesNote,
  footnote,
  cta,
  anchor,
}) => {
  const link = resolveLink(cta)

  return (
    <section className="section flex flex-col gap-12" id={anchor || undefined}>
      <div className="flex flex-col gap-3">
        <h2 className="heading">{heading}</h2>
        <p className="max-w-[34em]">{intro}</p>
      </div>

      <div className="rounded-card bg-white px-9">
        <ul className="flex flex-col">
          {priceItems.map((item, index) => (
            <li
              className={cn(
                'flex flex-wrap items-baseline justify-between gap-4 py-6',
                item.highlighted && 'bg-reviews text-navy -mx-9 rounded-2xl px-9',
                !item.highlighted && index < priceItems.length - 1 && 'border-border border-b',
              )}
              key={item.id}
            >
              <div className="min-w-0 flex-[1_1_320px]">
                <div className="text-[19px] font-extrabold">{item.title}</div>
                {item.description && (
                  <div className="text-ink-soft mt-0.5 text-base">{item.description}</div>
                )}
              </div>
              <div className="font-display text-navy text-2xl font-bold whitespace-nowrap">
                {item.price}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-4">
        <div>
          <h3 className={subheading}>{dietsHeading}</h3>
          {dietsIntro && <p className="text-ink-soft mt-1">{dietsIntro}</p>}
        </div>
        <div className="flex flex-wrap gap-3.5">
          {diets.map((diet) => (
            <div className="rounded-card min-w-0 flex-[1_1_150px] bg-white p-5" key={diet.id}>
              <div className="text-base font-extrabold">{diet.name}</div>
              <div className="font-display text-navy mt-1 text-xl font-bold">
                {diet.price} <span className="text-sm font-semibold">zł/dzień</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="on-dark bg-navy rounded-card flex flex-col gap-5 p-[clamp(24px,5vw,40px)] text-white">
        <div>
          <h3 className={`${subheading} text-on-dark-accent`}>{subsidiesHeading}</h3>
          {subsidiesIntro && <p className="text-on-dark-accent mt-1.5">{subsidiesIntro}</p>}
        </div>
        <div className="flex flex-wrap gap-5">
          {subsidies.map((subsidy) => (
            <div
              className="min-w-0 flex-[1_1_260px] rounded-2xl bg-white/10 p-5.5"
              key={subsidy.id}
            >
              <div className="font-display text-[32px] font-bold">{subsidy.amount}</div>
              <div className="mt-1.5 font-bold">{subsidy.label}</div>
            </div>
          ))}
        </div>
        {subsidiesNote && <p className="text-on-dark-accent">{subsidiesNote}</p>}
      </div>

      {(footnote || link) && (
        <div className="flex flex-col items-center gap-8 text-center">
          {footnote && <p className="text-ink-muted max-w-[44em] text-sm">{footnote}</p>}
          {link && (
            <ButtonLink href={link.href} newTab={link.newTab} size="lg">
              {link.label}
            </ButtonLink>
          )}
        </div>
      )}
    </section>
  )
}
