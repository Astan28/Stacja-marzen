'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'

import type { Media } from '@/payload-types'
import { CMSImage } from '@/components/CMSImage'

type Props = {
  heading: string
  images: Media[]
}

export const CollageGallery: React.FC<Props> = ({ heading, images }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const openerRef = useRef<HTMLButtonElement | null>(null)

  const isOpen = openIndex !== null

  const close = useCallback(() => {
    setOpenIndex(null)
    // Send focus back to the thumbnail the visitor came from.
    openerRef.current?.focus()
  }, [])

  const step = useCallback(
    (delta: number) =>
      setOpenIndex((current) =>
        current === null ? current : (current + delta + images.length) % images.length,
      ),
    [images.length],
  )

  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowRight') step(1)
      if (event.key === 'ArrowLeft') step(-1)
    }

    document.addEventListener('keydown', onKeyDown)
    // Stop the page behind the overlay from scrolling.
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = overflow
    }
  }, [isOpen, close, step])

  if (images.length === 0) return null

  const current = openIndex === null ? null : images[openIndex]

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
                onClick={(event) => {
                  openerRef.current = event.currentTarget
                  setOpenIndex(index)
                }}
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

      {current && (
        <div
          aria-label="Powiększony kolaż"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) close()
          }}
          role="dialog"
        >
          <div className="flex max-h-full w-full max-w-4xl flex-col items-center gap-3">
            <div className="relative w-full" style={{ aspectRatio: `${current.width ?? 1} / ${current.height ?? 1}` }}>
              <CMSImage
                alt={current.alt}
                className="rounded-photo object-contain"
                eager
                fill
                media={current}
                sizes="(max-width: 1024px) 100vw, 1024px"
              />
            </div>

            <div className="flex items-center gap-3">
              {images.length > 1 && (
                <>
                  <button
                    aria-label="Poprzedni kolaż"
                    className="on-dark min-h-11 min-w-11 cursor-pointer rounded-full border-2 border-white px-4 text-xl font-extrabold text-white transition hover:bg-white/10"
                    onClick={() => step(-1)}
                    type="button"
                  >
                    ‹
                  </button>
                  <span className="text-base font-semibold text-white">
                    {openIndex! + 1} / {images.length}
                  </span>
                  <button
                    aria-label="Następny kolaż"
                    className="on-dark min-h-11 min-w-11 cursor-pointer rounded-full border-2 border-white px-4 text-xl font-extrabold text-white transition hover:bg-white/10"
                    onClick={() => step(1)}
                    type="button"
                  >
                    ›
                  </button>
                </>
              )}
              <button
                className="on-dark min-h-11 cursor-pointer rounded-full border-2 border-white px-7 text-base font-extrabold text-white transition hover:bg-white/10"
                onClick={close}
                ref={closeRef}
                type="button"
              >
                Zamknij
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
