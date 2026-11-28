import React from 'react'

import type { TextImageBlock as Props } from '@/payload-types'

import { CMSImage } from '@/components/CMSImage'
import RichText from '@/components/RichText'

export const TextImageBlock: React.FC<Props> = ({ heading, body, image, anchor }) => (
  <section className="section flex flex-wrap items-center gap-12" id={anchor || undefined}>
    <div className="flex min-w-0 flex-[1.3_1_440px] flex-col gap-4">
      <h2 className="heading">{heading}</h2>
      <RichText className="flex flex-col gap-4 [&_a]:underline" data={body} />
    </div>
    <div className="rounded-feature relative h-[480px] min-w-0 flex-[1_1_320px] overflow-hidden">
      <CMSImage
        className="object-cover"
        fill
        media={image}
        sizes="(max-width: 850px) 100vw, 500px"
      />
    </div>
  </section>
)
