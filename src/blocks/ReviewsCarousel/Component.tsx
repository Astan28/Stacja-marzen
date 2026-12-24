import type { Config } from 'src/payload-types'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'

import type { ReviewsCarouselBlock as Props } from '@/payload-types'

import { ReviewsTrain } from './ReviewsTrain'

// A dedicated review (not a page) is the usual, so this fetches every review
// directly instead of requiring an editor to also pick them on this block.
const getReviews = async (): Promise<Config['collections']['reviews'][]> => {
  const payload = await getPayload({ config: configPromise })

  const { docs } = await payload.find({
    collection: 'reviews',
    sort: 'order',
    depth: 0,
    limit: 0,
    overrideAccess: false,
  })

  return docs
}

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
