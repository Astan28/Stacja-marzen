import React from 'react'

import type { EventsArchiveBlock as Props } from '@/payload-types'

/**
 * Only the wording. The gallery, its filters and its pages are rendered by
 * `app/(frontend)/zdjecia/page.tsx`, straight from the `events` collection.
 */
export const EventsArchiveBlock: React.FC<Props> = ({ heading, intro }) => (
  <div className="flex flex-col gap-4">
    <h1 className="heading">{heading}</h1>
    {intro && <p className="max-w-[40em]">{intro}</p>}
  </div>
)
