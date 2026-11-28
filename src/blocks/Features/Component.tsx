import React from 'react'

import type { FeaturesBlock as Props } from '@/payload-types'

import { FeatureIcon } from './icons'

export const FeaturesBlock: React.FC<Props> = ({ heading, items, anchor }) => (
  <section className="section" id={anchor || undefined}>
    <h2 className="heading mb-9 text-center">{heading}</h2>
    <ul className="flex flex-wrap gap-6">
      {items.map((item) => (
        <li className="rounded-card min-w-0 flex-[1_1_320px] bg-white p-8" key={item.id}>
          <div className="bg-page text-brand flex size-14 items-center justify-center rounded-full">
            <FeatureIcon name={item.icon} />
          </div>
          <h3 className="mt-[18px] mb-1.5 text-[22px] font-extrabold">{item.title}</h3>
          {item.description && <p className="text-ink-soft text-base">{item.description}</p>}
        </li>
      ))}
    </ul>
  </section>
)
