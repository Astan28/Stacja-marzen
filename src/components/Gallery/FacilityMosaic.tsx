'use client'

import React, { useMemo, useState } from 'react'

import type { Media } from '@/payload-types'
import { CMSImage } from '@/components/CMSImage'
import { Lightbox, wrapIndex } from '@/components/Gallery/Lightbox'
import { cn } from '@/utilities/ui'

export type FacilityPhoto = {
  image: Media
  category: string
  large?: boolean | null
}

type Props = {
  photos: FacilityPhoto[]
  categories: readonly { label: string; value: string }[]
}

/**
 * Filterable photo mosaic with a lightbox, matching `design/zdjecia-placowka.html`.
 * Filtering is local state, not a URL, since there is only one page of photos to browse
 * (unlike the paginated, shareable events gallery).
 */
export const FacilityMosaic: React.FC<Props> = ({ photos, categories }) => {
  const [filter, setFilter] = useState<string | null>(null)
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const visible = useMemo(
    () => (filter ? photos.filter((photo) => photo.category === filter) : photos),
    [photos, filter],
  )

  // Switching filters while the lightbox is open would otherwise point it at a photo
  // that may no longer be in the visible set.
  const pickFilter = (value: string | null) => {
    setFilter(value)
    setOpenIndex(null)
  }

  const images = visible.map((photo) => photo.image)

  return (
    <>
      <div className="mb-7 flex flex-wrap gap-2.5">
        <button
          aria-pressed={filter === null}
          className={cn(
            'min-h-11 cursor-pointer rounded-full border-2 px-[22px] text-base font-extrabold transition',
            filter === null ? 'bg-brand border-brand text-white' : 'border-brand text-brand hover:bg-white',
          )}
          onClick={() => pickFilter(null)}
          type="button"
        >
          Wszystko
        </button>
        {categories.map((category) => (
          <button
            aria-pressed={filter === category.value}
            className={cn(
              'min-h-11 cursor-pointer rounded-full border-2 px-[22px] text-base font-extrabold transition',
              filter === category.value
                ? 'bg-brand border-brand text-white'
                : 'border-brand text-brand hover:bg-white',
            )}
            key={category.value}
            onClick={() => pickFilter(category.value)}
            type="button"
          >
            {category.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="text-ink-muted">Brak zdjęć w tej kategorii.</p>
      ) : (
        <div
          className="grid gap-4"
          style={{
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gridAutoRows: '220px',
            gridAutoFlow: 'dense',
          }}
        >
          {visible.map((photo, index) => (
            <button
              aria-label={`Powiększ: ${photo.image.alt}`}
              className="focus-visible:outline-brand relative block min-h-0 cursor-pointer overflow-hidden rounded-[20px] border-0 bg-none p-0 focus-visible:outline-2 focus-visible:outline-offset-2"
              key={photo.image.id}
              onClick={() => setOpenIndex(index)}
              style={{ gridRow: photo.large ? 'span 2' : 'span 1' }}
              type="button"
            >
              <CMSImage
                alt=""
                className="object-cover"
                fill
                media={photo.image}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </button>
          ))}
        </div>
      )}

      <Lightbox
        images={images}
        label="Powiększone zdjęcie placówki"
        onClose={() => setOpenIndex(null)}
        onStep={(delta) =>
          setOpenIndex((current) => (current === null ? current : wrapIndex(current + delta, images.length)))
        }
        openIndex={openIndex}
      />
    </>
  )
}
