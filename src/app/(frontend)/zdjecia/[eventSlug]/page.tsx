import type { Metadata } from 'next'

import configPromise from '@payload-config'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { draftMode } from 'next/headers'
import { getPayload } from 'payload'
import React, { cache } from 'react'

import type { Event, Media } from '@/payload-types'
import { CMSImage } from '@/components/CMSImage'
import { CollageGallery } from '@/components/Gallery/CollageGallery'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import RichText from '@/components/RichText'
import { eventDateAttr, formatEventDate } from '@/utilities/formatEventDate'
import { generateMeta } from '@/utilities/generateMeta'

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const events = await payload.find({
    collection: 'events',
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: { slug: true },
  })

  return events.docs
    .filter((doc) => Boolean(doc.slug))
    .map(({ slug }) => ({ eventSlug: slug as string }))
}

type Args = {
  params: Promise<{ eventSlug?: string }>
}

export default async function EventPage({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { eventSlug } = await paramsPromise

  if (!eventSlug) notFound()

  const event = await queryEventBySlug(decodeURIComponent(eventSlug))

  if (!event) notFound()

  const gallery = (event.gallery ?? []).filter(
    (image): image is Media => typeof image === 'object' && image !== null,
  )

  const { previous, next } = await queryNeighbours(event)

  return (
    <>
      {draft && <LivePreviewListener />}

      <div className="content-width pt-8">
        <Link className="text-brand font-extrabold" href="/zdjecia">
          ← Wróć do wszystkich wydarzeń
        </Link>
      </div>

      <article className="content-width flex flex-wrap items-start gap-10 py-14">
        <div className="min-w-0 flex-[1.5_1_460px]">
          <div className="rounded-card overflow-hidden border-8 border-white bg-white">
            <CMSImage
              className="block w-full"
              eager
              media={event.cover}
              sizes="(max-width: 1024px) 100vw, 640px"
            />
          </div>
        </div>

        <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-3.5">
          <time
            className="bg-ticket font-display self-start rounded-full px-4 py-1.5 text-[15px] font-semibold"
            dateTime={eventDateAttr(event.eventDate)}
          >
            {formatEventDate(event.eventDate)}
          </time>

          <h1 className="font-display text-navy text-[clamp(32px,8vw,46px)] leading-[1.1] font-bold">
            {event.title}
          </h1>

          {event.description && <RichText data={event.description} />}
        </div>
      </article>

      {gallery.length > 0 && <CollageGallery heading="Więcej kolaży" images={gallery} />}

      <nav
        aria-label="Kolejne wydarzenia"
        className="content-width flex flex-wrap items-center justify-between gap-4 py-10 pb-[72px] font-extrabold"
      >
        {previous ? (
          <Link
            className="border-brand text-brand rounded-full border-2 px-[26px] py-3.5 transition hover:bg-white"
            href={`/zdjecia/${previous.slug}`}
            rel="prev"
          >
            ← {previous.title}
          </Link>
        ) : (
          <span />
        )}

        {next ? (
          <Link
            className="border-brand bg-brand rounded-full border-2 px-[26px] py-3.5 text-white transition hover:brightness-110"
            href={`/zdjecia/${next.slug}`}
            rel="next"
          >
            {next.title} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { eventSlug } = await paramsPromise
  const event = eventSlug ? await queryEventBySlug(decodeURIComponent(eventSlug)) : null

  return generateMeta({ doc: event, path: event ? `/zdjecia/${event.slug}` : '/zdjecia' })
}

const queryEventBySlug = cache(async (slug: string) => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'events',
    draft,
    limit: 1,
    pagination: false,
    overrideAccess: draft,
    where: { slug: { equals: slug } },
  })

  return result.docs?.[0] || null
})

/**
 * The event before and after this one by date. "Next" is the newer one, so the arrows
 * read the same way round as the gallery list, which is newest first.
 */
const queryNeighbours = cache(async (event: Event) => {
  const payload = await getPayload({ config: configPromise })

  const common = {
    collection: 'events' as const,
    limit: 1,
    overrideAccess: false,
    pagination: false,
    select: { title: true, slug: true },
  } as const

  const [older, newer] = await Promise.all([
    payload.find({
      ...common,
      sort: '-eventDate',
      where: { eventDate: { less_than: event.eventDate }, id: { not_equals: event.id } },
    }),
    payload.find({
      ...common,
      sort: 'eventDate',
      where: { eventDate: { greater_than: event.eventDate }, id: { not_equals: event.id } },
    }),
  ])

  return { previous: older.docs?.[0] || null, next: newer.docs?.[0] || null }
})
