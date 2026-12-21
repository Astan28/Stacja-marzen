import React from 'react'

import type { DailyScheduleBlock as Props } from '@/payload-types'

import { cn } from '@/utilities/ui'

export const DailyScheduleBlock: React.FC<Props> = ({
  heading,
  intro,
  introNote,
  schedule,
  anchor,
}) => (
  <section className="section flex flex-col gap-8" id={anchor || undefined}>
    <div className="flex flex-col gap-4">
      <h2 className="heading">{heading}</h2>
      <p className="max-w-[34em]">{intro}</p>
      {introNote && <p className="text-ink-muted max-w-[44em] text-base">{introNote}</p>}
    </div>

    <div className="rounded-card flex flex-col bg-white px-6 sm:px-9">
      {schedule.map((item, index) => (
        <div
          className={cn(
            'flex flex-wrap items-start gap-4 py-5',
            index < schedule.length - 1 && 'border-border border-b',
          )}
          key={item.id}
        >
          <div className="bg-reviews text-navy font-display flex-[0_0_auto] rounded-full px-4 py-2 text-base font-semibold whitespace-nowrap">
            {item.time}
          </div>
          <p className="min-w-0 flex-[1_1_320px] pt-1.5">{item.text}</p>
        </div>
      ))}
    </div>
  </section>
)
