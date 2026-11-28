import React from 'react'

import type { GalleryPreviewBlock as Props } from '@/payload-types'

import { ButtonLink } from '@/components/ButtonLink'
import { CMSImage } from '@/components/CMSImage'
import { resolveLink } from '@/utilities/resolveLink'

export const GalleryPreviewBlock: React.FC<Props> = ({
  heading,
  subtitle,
  images,
  links,
  anchor,
}) => {
  const buttons = (links ?? []).flatMap((item) => resolveLink(item.link) ?? [])

  return (
    <section className="section" id={anchor || undefined}>
      <h2 className="heading mb-3 text-center">{heading}</h2>
      {subtitle && <p className="text-ink-soft text-center">{subtitle}</p>}

      <div className="mt-8 flex flex-wrap gap-5">
        {images.map((image, index) => (
          <div
            className="rounded-photo relative h-80 min-w-0 flex-[1_1_280px] overflow-hidden"
            key={typeof image === 'object' ? image.id : index}
          >
            <CMSImage
              className="object-cover"
              fill
              media={image}
              sizes="(max-width: 660px) 100vw, 400px"
            />
          </div>
        ))}
      </div>

      {buttons.length > 0 && (
        <div className="mt-8 flex flex-wrap justify-center gap-3.5">
          {buttons.map((button, index) => (
            <ButtonLink
              href={button.href}
              key={button.label}
              newTab={button.newTab}
              variant={index === 0 ? 'brand' : 'outline'}
            >
              {button.label}
            </ButtonLink>
          ))}
        </div>
      )}
    </section>
  )
}
