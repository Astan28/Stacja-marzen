import React from 'react'

import type { ActivitiesBlock as Props } from '@/payload-types'

// Cycled by card position, matching design/zajecia.html's mockup palette (not an
// editable field: the circle's color and letter are purely decorative).
const colors = ['#2E5A99', '#1F7A5C', '#7A3E9D', '#C8283C', '#1B66B0', '#14365D']

export const ActivitiesBlock: React.FC<Props> = ({ heading, intro, introNote, items, anchor }) => (
  <section className="section flex flex-col gap-8" id={anchor || undefined}>
    <div className="flex flex-col gap-4">
      <h2 className="heading">{heading}</h2>
      <p className="max-w-[40em]">{intro}</p>
      {introNote && <p className="text-ink-muted max-w-[44em] text-base">{introNote}</p>}
    </div>

    <ul className="flex flex-wrap gap-6">
      {items.map((item, index) => (
        <li className="rounded-card min-w-0 flex-[1_1_300px] bg-white p-8" key={item.id}>
          <div
            aria-hidden="true"
            className="font-display flex size-[52px] items-center justify-center rounded-full text-xl font-bold text-white"
            style={{ backgroundColor: colors[index % colors.length] }}
          >
            {item.title.charAt(0)}
          </div>
          <h3 className="mt-[18px] mb-1.5 text-[21px] font-extrabold">{item.title}</h3>
          <p className="text-ink-soft text-base">{item.text}</p>
        </li>
      ))}
    </ul>
  </section>
)
