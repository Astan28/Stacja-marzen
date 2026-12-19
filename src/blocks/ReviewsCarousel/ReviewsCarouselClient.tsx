'use client'

import React, { useEffect, useState } from 'react'

import { starsLabel } from '@/utilities/starsLabel'

type Review = { name: string; rating: number; text: string }

const AUTOPLAY_INTERVAL_MS = 6000

export const ReviewsCarouselClient: React.FC<{ reviews: Review[] }> = ({ reviews }) => {
  const [slide, setSlide] = useState(0)
  const [autoplay, setAutoplay] = useState(true)
  const current = reviews[slide]
  const count = reviews.length

  const go = (delta: number) => setSlide((prev) => (prev + delta + count) % count)

  useEffect(() => {
    if (!autoplay || count < 2) return

    const id = setInterval(() => go(1), AUTOPLAY_INTERVAL_MS)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoplay, count])

  const goManually = (delta: number) => {
    setAutoplay(false)
    go(delta)
  }

  return (
    <div
      className="flex flex-col items-center gap-[18px]"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') goManually(-1)
        if (event.key === 'ArrowRight') goManually(1)
      }}
    >
      <figure
        aria-atomic="true"
        aria-live="polite"
        className="border-navy flex min-h-[300px] w-full max-w-[720px] flex-col justify-center gap-3 rounded-[32px_32px_32px_8px] border-[3px] bg-white p-[clamp(22px,5vw,36px)] text-center"
      >
        <div
          aria-label={starsLabel(current.rating)}
          className="text-star text-[26px] tracking-[3px]"
          role="img"
        >
          {'★'.repeat(current.rating)}
        </div>
        <blockquote className="text-[clamp(18px,4.8vw,21px)]">„{current.text}”</blockquote>
        <figcaption className="font-display text-author font-semibold">{current.name}</figcaption>
      </figure>

      <div className="mt-[6px] flex items-center justify-center gap-6">
        <button
          aria-label="Poprzednia opinia"
          className="border-navy flex size-[52px] cursor-pointer items-center justify-center rounded-full border-[3px] bg-white text-2xl"
          onClick={() => goManually(-1)}
          type="button"
        >
          ‹
        </button>
        <span className="min-w-[72px] text-center font-extrabold">
          {slide + 1} z {count}
        </span>
        <button
          aria-label="Następna opinia"
          className="border-navy flex size-[52px] cursor-pointer items-center justify-center rounded-full border-[3px] bg-white text-2xl"
          onClick={() => goManually(1)}
          type="button"
        >
          ›
        </button>
      </div>
    </div>
  )
}
