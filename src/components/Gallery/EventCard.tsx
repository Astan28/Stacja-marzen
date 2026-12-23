import Link from 'next/link'
import React from 'react'

import type { Event } from '@/payload-types'
import { CMSImage } from '@/components/CMSImage'
import { eventDateAttr, formatEventDate } from '@/utilities/formatEventDate'

type Props = {
  event: Pick<Event, 'title' | 'slug' | 'eventDate' | 'cover'>
  /** The first row loads eagerly so the gallery does not flash in empty. */
  eager?: boolean
}

export const EventCard: React.FC<Props> = ({ event, eager }) => (
  <li className="min-w-0 flex-[1_1_320px]">
    <Link
      className="rounded-card focus-visible:outline-brand block h-full overflow-hidden bg-white transition hover:brightness-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2"
      href={`/zdjecia/${event.slug}`}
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
      <div className="px-6 pt-[18px] pb-[22px]">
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
