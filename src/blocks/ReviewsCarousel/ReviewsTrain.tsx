'use client'

import React, { useEffect, useRef, useState } from 'react'

import { starsLabel } from '@/utilities/starsLabel'
import { cn } from '@/utilities/ui'

type Review = { name: string; rating: number; text: string }

// Site palette only, light and dark cars alternating so neighbours never blend.
const cars = [
  { body: 'bg-brand text-white', stars: 'text-white', label: 'text-on-dark-accent' },
  { body: 'bg-white text-navy', stars: 'text-star', label: 'text-brand' },
  { body: 'bg-navy text-white', stars: 'text-white', label: 'text-on-dark-accent' },
  { body: 'bg-ticket text-navy', stars: 'text-star', label: 'text-brand' },
] as const

const arrowButton =
  'border-navy text-navy flex size-[52px] shrink-0 cursor-pointer items-center justify-center rounded-full border-[3px] bg-white text-2xl'

/** "Wagoniki": every review as a wide, low train car on one horizontally scrolling track. */
export const ReviewsTrain: React.FC<{ reviews: Review[] }> = ({ reviews }) => {
  const trackRef = useRef<HTMLUListElement>(null)
  // A short train (e.g. the homepage's three picks) can fit on a wide screen, leaving nothing to scroll.
  const [overflows, setOverflows] = useState(true)

  useEffect(() => {
    const track = trackRef.current
    if (!track || typeof ResizeObserver === 'undefined') return

    const observer = new ResizeObserver(() => setOverflows(track.scrollWidth > track.clientWidth + 1))
    observer.observe(track)
    return () => observer.disconnect()
  }, [])

  const scroll = (direction: 1 | -1) => {
    const track = trackRef.current
    const car = track?.querySelector('li')
    if (!track || !car) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollBy({ left: direction * car.offsetWidth, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="relative">
      {/* The rail the wheels stand on, edge to edge like the mockup. */}
      <div aria-hidden="true" className="bg-navy absolute inset-x-0 bottom-[11px] h-1" />
      <ul
        aria-label="Opinie rodziców"
        className="flex scroll-px-8 snap-x snap-mandatory justify-center-safe gap-5 overflow-x-auto px-8 pt-2 pb-7 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        ref={trackRef}
        tabIndex={0}
      >
        {reviews.map((review, index) => {
          const car = cars[index % cars.length]

          return (
            <li
              className="relative flex w-[min(460px,82vw)] shrink-0 snap-start"
              key={`${review.name}-${index}`}
            >
              <figure
                className={cn(
                  'border-navy flex w-full flex-col gap-2 rounded-[22px_22px_10px_10px] border-[3px] px-6 pt-4 pb-5',
                  car.body,
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={cn(
                      'font-display text-[13px] font-semibold tracking-[0.14em] uppercase',
                      car.label,
                    )}
                  >
                    Wagon {index + 1}
                  </span>
                  <span
                    aria-label={starsLabel(review.rating)}
                    className={cn('text-[17px] tracking-[2px]', car.stars)}
                    role="img"
                  >
                    {'★'.repeat(review.rating)}
                  </span>
                </div>
                <blockquote className="text-base">„{review.text}”</blockquote>
                <figcaption className="font-display mt-auto font-semibold">{review.name}</figcaption>
              </figure>

              {/* Wheels sitting on the track line below. */}
              <span
                aria-hidden="true"
                className="border-navy absolute -bottom-[13px] left-[18%] size-[26px] rounded-full border-4 bg-white"
              />
              <span
                aria-hidden="true"
                className="border-navy absolute right-[18%] -bottom-[13px] size-[26px] rounded-full border-4 bg-white"
              />
              {/* Coupler to the next car. */}
              {index < reviews.length - 1 && (
                <span
                  aria-hidden="true"
                  className="bg-navy absolute top-1/2 -right-5 h-1.5 w-5 -translate-y-1/2"
                />
              )}
            </li>
          )
        })}
      </ul>
      </div>

      {reviews.length > 1 && overflows && (
        <div className="content-width flex items-center justify-center gap-4 sm:gap-6">
          <button
            aria-label="Poprzednia opinia"
            className={arrowButton}
            onClick={() => scroll(-1)}
            type="button"
          >
            ‹
          </button>
          <span className="text-center text-base font-extrabold sm:text-lg">
            Przesuń w bok, aby zobaczyć kolejne
          </span>
          <button
            aria-label="Następna opinia"
            className={arrowButton}
            onClick={() => scroll(1)}
            type="button"
          >
            ›
          </button>
        </div>
      )}
    </div>
  )
}
