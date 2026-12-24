import React from 'react'

import type { FacilityGalleryBlock as Props } from '@/payload-types'

import { FacilityMosaic, type FacilityPhoto } from '@/components/Gallery/FacilityMosaic'

export const FacilityGalleryBlock: React.FC<Props> = ({ heading, intro, items }) => {
  const photos: FacilityPhoto[] = (items ?? [])
    .filter((item) => typeof item.image === 'object' && item.image !== null)
    .map((item) => ({
      image: item.image as Exclude<typeof item.image, number>,
      large: item.large,
    }))

  return (
    <section className="section flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <h1 className="heading">{heading}</h1>
        {intro && <p className="max-w-[40em]">{intro}</p>}
      </div>

      <FacilityMosaic photos={photos} />
    </section>
  )
}
