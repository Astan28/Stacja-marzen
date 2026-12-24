import Link from 'next/link'
import React from 'react'

import type { Event } from '@/payload-types'
import { CMSImage } from '@/components/CMSImage'
import { eventDateAttr, formatEventDate } from '@/utilities/formatEventDate'

type Props = {
  event: Pick<Event, 'title' | 'slug' | 'eventDate' | 'cover'>
  /** Position in the list, so neighbouring polaroids lean different ways. */
  index: number
  /** The first row loads eagerly so the gallery does not flash in empty. */
  eager?: boolean
}

const tilts = ['-2.5deg', '1.8deg', '-1.2deg', '2.2deg', '-1.8deg', '1.2deg', '2.6deg', '-2deg']

/** A pinned-up polaroid, after "Zdjęcia C: tablica z polaroidami". Straightens on hover. */
export const EventCard: React.FC<Props> = ({ event, index, eager }) => (
  <li className="min-w-0">
    <Link
      className="focus-visible:outline-brand block rotate-(--tilt) bg-white p-3.5 pb-0 shadow-[0_12px_28px_rgba(20,54,93,0.18)] transition duration-300 hover:scale-[1.03] hover:rotate-0 focus-visible:rotate-0 focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none"
      href={`/zdjecia/${event.slug}`}
      style={{ '--tilt': tilts[index % tilts.length] } as React.CSSProperties}
    >
      <div className="relative aspect-square">
        <CMSImage
          alt=""
          className="object-cover"
          eager={eager}
          fill
          media={event.cover}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="px-2 pt-4 pb-5 text-center">
        <h2 className="font-display text-navy text-[22px] leading-[1.25] font-semibold">
          {event.title}
        </h2>
        <time className="text-ink-muted mt-0.5 block text-[15px]" dateTime={eventDateAttr(event.eventDate)}>
          {formatEventDate(event.eventDate)}
        </time>
      </div>
    </Link>
  </li>
)
