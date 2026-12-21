import React from 'react'

import type { AdaptationGuideBlock as Props } from '@/payload-types'

import { SmartLink } from '@/components/ButtonLink'
import { resolveLink } from '@/utilities/resolveLink'

const subheading = 'font-display text-brand text-[28px] leading-tight font-bold'

/** Each line is its own paragraph; blank lines are dropped instead of rendering empty <p>s. */
const paragraphs = (body: string) =>
  body
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

export const AdaptationGuideBlock: React.FC<Props> = ({
  heading,
  intro,
  introNote,
  sections,
  tipsHeading,
  tips,
  scheduleHeading,
  scheduleDays,
  scheduleNote,
  stepsHeading,
  steps,
  anchor,
}) => (
  <section className="section flex flex-col gap-14" id={anchor || undefined}>
    <div className="flex flex-col gap-4">
      <h2 className="heading">{heading}</h2>
      <p className="max-w-[44em]">{intro}</p>
      {introNote && <p className="text-ink-muted max-w-[44em] text-base">{introNote}</p>}
    </div>

    {sections?.map((item) => (
      <div className="flex max-w-[44em] flex-col gap-2.5" key={item.id}>
        <h3 className={subheading}>{item.heading}</h3>
        {paragraphs(item.body).map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    ))}

    <div className="flex flex-col gap-4">
      <h3 className={subheading}>{tipsHeading}</h3>
      <div className="flex flex-col gap-3.5">
        {tips.map((tip, index) => (
          <div className="rounded-card flex items-start gap-4 bg-white p-5" key={tip.id}>
            <div
              aria-hidden="true"
              className="bg-reviews text-navy font-display flex size-9 shrink-0 items-center justify-center rounded-full font-bold"
            >
              {index + 1}
            </div>
            <p>{tip.text}</p>
          </div>
        ))}
      </div>
    </div>

    <div className="on-dark bg-navy rounded-card flex flex-col gap-3.5 p-[clamp(24px,5vw,40px)] text-white">
      <h3 className={`${subheading} text-on-dark-accent`}>{scheduleHeading}</h3>
      {scheduleDays.map((day) => (
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2" key={day.id}>
          <div className="text-on-dark-accent font-display flex-[0_0_150px] font-semibold">
            {day.label}
          </div>
          <p className="min-w-0 flex-[1_1_320px]">{day.text}</p>
        </div>
      ))}
      {scheduleNote && <p className="text-on-dark-accent mt-1">{scheduleNote}</p>}
    </div>

    <div className="flex flex-col gap-5">
      <h3 className={subheading}>{stepsHeading}</h3>
      <ul className="flex flex-wrap gap-5">
        {steps.map((step) => {
          const link = resolveLink(step.link)

          return (
            <li className="rounded-card min-w-0 flex-[1_1_220px] bg-white p-6" key={step.id}>
              <h4 className="mb-2 text-[19px] font-extrabold">{step.title}</h4>
              <p className="text-ink-soft text-base">
                {step.description}
                {link && (
                  <>
                    {' '}
                    <SmartLink
                      className="text-brand font-extrabold underline"
                      href={link.href}
                      newTab={link.newTab}
                    >
                      {link.label}
                    </SmartLink>
                  </>
                )}
              </p>
            </li>
          )
        })}
      </ul>
    </div>
  </section>
)
