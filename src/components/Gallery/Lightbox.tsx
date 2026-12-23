'use client'

import React, { useEffect, useRef } from 'react'

import type { Media } from '@/payload-types'
import { CMSImage } from '@/components/CMSImage'

type Props = {
  images: Media[]
  openIndex: number | null
  onClose: () => void
  onStep: (delta: number) => void
  /** Screen-reader label for the dialog, e.g. "Powiększony kolaż". */
  label: string
}

/**
 * The full-screen overlay shared by the collage gallery and the facility mosaic:
 * keyboard navigation, a scroll lock, and returning focus to the thumbnail on close.
 */
export const Lightbox: React.FC<Props> = ({ images, openIndex, onClose, onStep, label }) => {
  const closeRef = useRef<HTMLButtonElement>(null)
  // The thumbnail that was focused just before this opened, so closing sends focus back
  // to it instead of dropping it at the top of the page.
  const openerRef = useRef<Element | null>(null)
  const isOpen = openIndex !== null

  // Callers pass a fresh onStep/onClose on every render (they close over `images`), so a
  // ref keeps the keydown listener reading the latest one without that churn tearing the
  // effect below down and setting it up again on every step through the photos. Refs are
  // written after commit, in their own effects, since React disallows writing them during
  // render.
  const onStepRef = useRef(onStep)
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onStepRef.current = onStep
    onCloseRef.current = onClose
  })

  // Runs once per open/close transition, not on every step, so `openerRef` only ever
  // captures the thumbnail that was focused right before the overlay appeared.
  useEffect(() => {
    if (!isOpen) return

    openerRef.current = document.activeElement

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCloseRef.current()
      if (event.key === 'ArrowRight') onStepRef.current(1)
      if (event.key === 'ArrowLeft') onStepRef.current(-1)
    }

    document.addEventListener('keydown', onKeyDown)
    // Stop the page behind the overlay from scrolling.
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = overflow
      if (openerRef.current instanceof HTMLElement) openerRef.current.focus()
    }
  }, [isOpen])

  if (openIndex === null) return null

  const current = images[openIndex]
  if (!current) return null

  return (
    <div
      aria-label={label}
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      role="dialog"
    >
      <div className="flex max-h-full w-full max-w-4xl flex-col items-center gap-3">
        <div
          className="relative w-full"
          style={{ aspectRatio: `${current.width ?? 1} / ${current.height ?? 1}` }}
        >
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
                aria-label="Poprzednie zdjęcie"
                className="on-dark min-h-11 min-w-11 cursor-pointer rounded-full border-2 border-white px-4 text-xl font-extrabold text-white transition hover:bg-white/10"
                onClick={() => onStep(-1)}
                type="button"
              >
                ‹
              </button>
              <span className="text-base font-semibold text-white">
                {openIndex + 1} / {images.length}
              </span>
              <button
                aria-label="Następne zdjęcie"
                className="on-dark min-h-11 min-w-11 cursor-pointer rounded-full border-2 border-white px-4 text-xl font-extrabold text-white transition hover:bg-white/10"
                onClick={() => onStep(1)}
                type="button"
              >
                ›
              </button>
            </>
          )}
          <button
            className="on-dark min-h-11 cursor-pointer rounded-full border-2 border-white px-7 text-base font-extrabold text-white transition hover:bg-white/10"
            onClick={onClose}
            ref={closeRef}
            type="button"
          >
            Zamknij
          </button>
        </div>
      </div>
    </div>
  )
}

/** Wraps an index into `[0, length)`, so arrow keys cycle through the open set. */
export const wrapIndex = (index: number, length: number) => ((index % length) + length) % length
