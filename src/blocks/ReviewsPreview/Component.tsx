import React from 'react'

import type { ReviewsPreviewBlock as Props } from '@/payload-types'

import { ButtonLink } from '@/components/ButtonLink'
import { resolveLink } from '@/utilities/resolveLink'

const starsLabel = (count: number) =>
  `${count} ${count === 1 ? 'gwiazdka' : count < 5 ? 'gwiazdki' : 'gwiazdek'}`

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

        <div className="mt-10 flex flex-wrap gap-7">
          {items.map((review) => (
            <figure
              className="border-navy min-w-0 flex-[1_1_320px] rounded-[28px_28px_28px_6px] border-[3px] bg-white p-8"
              key={review.id}
            >
              <div
                aria-label={starsLabel(review.rating)}
                className="text-star text-[22px] tracking-[2px]"
                role="img"
              >
                {'★'.repeat(review.rating)}
              </div>
              <blockquote className="mt-2 text-[17px]">„{review.text}”</blockquote>
              <figcaption className="font-display text-author mt-4 font-semibold">
                {review.name}
              </figcaption>
            </figure>
          ))}
        </div>

        {link && (
          <div className="mt-9 text-center">
            <ButtonLink href={link.href} newTab={link.newTab} size="lg" variant="navy">
              {link.label}
            </ButtonLink>
          </div>
        )}
      </div>
    </section>
  )
}
