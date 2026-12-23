'use client'

import React, { useState } from 'react'

import type { Media } from '@/payload-types'
import { CMSImage } from '@/components/CMSImage'
import { Lightbox, wrapIndex } from '@/components/Gallery/Lightbox'

type Props = {
  heading: string
  images: Media[]
}

export const CollageGallery: React.FC<Props> = ({ heading, images }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  if (images.length === 0) return null

  return (
    <section className="bg-white py-14">
      <div className="content-width">
        <h2 className="heading mb-6 text-[32px]">{heading}</h2>

        <ul className="flex flex-wrap gap-5">
          {images.map((image, index) => (
            <li className="min-w-0 flex-[1_1_280px]" key={image.id}>
              <button
                aria-label={`Powiększ: ${image.alt || `kolaż ${index + 1}`}`}
                className="focus-visible:outline-brand rounded-photo relative block aspect-square w-full cursor-pointer overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2"
                onClick={() => setOpenIndex(index)}
                type="button"
              >
                <CMSImage
                  alt=""
                  className="object-cover"
                  fill
                  media={image}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Lightbox
        images={images}
        label="Powiększony kolaż"
        onClose={() => setOpenIndex(null)}
        onStep={(delta) =>
          setOpenIndex((current) => (current === null ? current : wrapIndex(current + delta, images.length)))
        }
        openIndex={openIndex}
      />
    </section>
  )
}
