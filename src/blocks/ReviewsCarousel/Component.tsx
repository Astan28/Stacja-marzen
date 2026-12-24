import React from 'react'

import type { ReviewsCarouselBlock as Props } from '@/payload-types'

import { getReviews } from '@/utilities/getReviews'

import { ReviewsTrain } from './ReviewsTrain'

export const ReviewsCarouselBlock: React.FC<Props> = async ({ heading, ratingSummary, anchor }) => {
  const reviews = await getReviews()

  if (reviews.length === 0) return null

  return (
    <section className="bg-reviews text-navy py-20" id={anchor || undefined}>
      <div className="content-width">
        <h2 className="font-display text-center text-[clamp(36px,10vw,48px)] leading-[1.1] font-bold">
          {heading}
        </h2>
        {ratingSummary && <p className="mt-2 text-center font-extrabold">{ratingSummary}</p>}
      </div>

      {/* Outside content-width so the train runs off both edges of the screen. */}
      <div className="mt-10">
        <ReviewsTrain reviews={reviews} />
      </div>
    </section>
  )
}
