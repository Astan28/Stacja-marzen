import React from 'react'

import type { ReviewsPreviewBlock as Props } from '@/payload-types'

import { ReviewsTrain } from '@/blocks/ReviewsCarousel/ReviewsTrain'
import { ButtonLink } from '@/components/ButtonLink'
import { resolveLink } from '@/utilities/resolveLink'

export const ReviewsPreviewBlock: React.FC<Props> = ({
  heading,
  ratingSummary,
  reviews,
  button,
  anchor,
}) => {
  const link = resolveLink(button)
  const items = reviews.filter((review) => typeof review === 'object')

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
        <ReviewsTrain reviews={items} />
      </div>

      {link && (
        <div className="content-width mt-9 text-center">
          <ButtonLink href={link.href} newTab={link.newTab} size="lg" variant="navy">
            {link.label}
          </ButtonLink>
        </div>
      )}
    </section>
  )
}
