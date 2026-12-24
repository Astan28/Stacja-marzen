import type { Metadata } from 'next'

import configPromise from '@payload-config'
import { draftMode } from 'next/headers'
import { getPayload, type Where } from 'payload'
import React, { cache } from 'react'

import type { EventCategory } from '@/collections/Events'
import { eventCategories } from '@/collections/Events'
import { CategoryFilter, type FilterOption } from '@/components/Gallery/CategoryFilter'
import { EventCard } from '@/components/Gallery/EventCard'
import { Pagination } from '@/components/Gallery/Pagination'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { generateMeta } from '@/utilities/generateMeta'

export const PER_PAGE = 12

const categoryValues = eventCategories.map((category) => category.value) as readonly string[]

const isCategory = (value?: string): value is EventCategory =>
  typeof value === 'string' && categoryValues.includes(value)

type Args = {
  searchParams: Promise<{ kategoria?: string | string[]; strona?: string | string[] }>
}

const firstValue = (value?: string | string[]) => (Array.isArray(value) ? value[0] : value)

export default async function GalleryPage({ searchParams: searchParamsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const searchParams = await searchParamsPromise

  const category = isCategory(firstValue(searchParams.kategoria))
    ? (firstValue(searchParams.kategoria) as EventCategory)
    : undefined

  const requestedPage = Number(firstValue(searchParams.strona))
  const page = Number.isInteger(requestedPage) && requestedPage > 1 ? requestedPage : 1

  const [events, counts, galleryPage] = await Promise.all([
    queryEvents({ category, page, draft }),
    queryCounts(draft),
    queryGalleryPage(draft),
  ])

  const header = galleryPage?.layout?.length ? galleryPage.layout : null

  const filterOptions: FilterOption[] = [
    { label: 'Wszystkie', count: counts.total },
    ...eventCategories.map((option) => ({
      label: option.label,
      value: option.value,
      count: counts.byCategory[option.value] ?? 0,
    })),
  ]

  return (
    <>
      {draft && <LivePreviewListener />}

      <section className="section flex flex-col gap-8">
        {/* Heading and intro come from the page's blocks, so the client can edit them. */}
        {header ? (
          <RenderBlocks blocks={header} />
        ) : (
          <div className="flex flex-col gap-4">
            <h1 className="heading">{galleryPage?.title || 'Z życia żłobka'}</h1>
            <p className="max-w-[40em]">
              Kolaże z zajęć, świąt i spotkań. Kliknij, aby zobaczyć wydarzenie.
            </p>
          </div>
        )}

        <CategoryFilter active={category} options={filterOptions} />

        {events.docs.length === 0 ? (
          <p className="text-ink-muted">
            Nie ma jeszcze wydarzeń w tej kategorii. Zajrzyj do nas wkrótce.
          </p>
        ) : (
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(280px,100%),1fr))] gap-x-9 gap-y-11 py-2">
            {events.docs.map((event, index) => (
              <EventCard eager={index < 3} event={event} index={index} key={event.id} />
            ))}
          </ul>
        )}
      </section>

      <div className="content-width pb-20">
        <Pagination category={category} currentPage={page} totalPages={events.totalPages} />
      </div>
    </>
  )
}

export async function generateMetadata(): Promise<Metadata> {
  const { isEnabled: draft } = await draftMode()
  const page = await queryGalleryPage(draft)

  return generateMeta({ doc: page, path: '/zdjecia' })
}

const queryEvents = cache(
  async ({
    category,
    page,
    draft,
  }: {
    category?: EventCategory
    page: number
    draft: boolean
  }) => {
    const payload = await getPayload({ config: configPromise })

    const where: Where = category ? { category: { equals: category } } : {}

    return payload.find({
      collection: 'events',
      draft,
      overrideAccess: draft,
      limit: PER_PAGE,
      page,
      sort: '-eventDate',
      where,
      select: {
        title: true,
        slug: true,
        eventDate: true,
        cover: true,
      },
    })
  },
)

/** Counts for the filter pills, so each one can show how much sits behind it. */
const queryCounts = cache(async (draft: boolean) => {
  const payload = await getPayload({ config: configPromise })

  const results = await Promise.all(
    eventCategories.map(async (category) => {
      const { totalDocs } = await payload.count({
        collection: 'events',
        overrideAccess: draft,
        where: { category: { equals: category.value } },
      })

      return [category.value, totalDocs] as const
    }),
  )

  const byCategory = Object.fromEntries(results) as Record<EventCategory, number>

  return {
    byCategory,
    total: results.reduce((sum, [, count]) => sum + count, 0),
  }
})

/**
 * The gallery's title and SEO still live on the `zdjecia` page in the admin panel, so the
 * client can edit them, even though this route renders the list itself.
 */
const queryGalleryPage = cache(async (draft: boolean) => {
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'pages',
    draft,
    limit: 1,
    pagination: false,
    overrideAccess: draft,
    where: { slug: { equals: 'zdjecia' } },
  })

  return result.docs?.[0] || null
})
