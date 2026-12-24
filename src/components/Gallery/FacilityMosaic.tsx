'use client'

import React, { useState } from 'react'

import type { Media } from '@/payload-types'
import { CMSImage } from '@/components/CMSImage'
import { Lightbox, wrapIndex } from '@/components/Gallery/Lightbox'

export type FacilityPhoto = {
  image: Media
  large?: boolean | null
}

/** Photo mosaic with a lightbox, matching `design/zdjecia-placowka.html`. */
export const FacilityMosaic: React.FC<{ photos: FacilityPhoto[] }> = ({ photos }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const images = photos.map((photo) => photo.image)

  return (
    <>
      <div
        className="grid gap-4"
        style={{
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gridAutoRows: '220px',
          gridAutoFlow: 'dense',
        }}
      >
        {photos.map((photo, index) => (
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
