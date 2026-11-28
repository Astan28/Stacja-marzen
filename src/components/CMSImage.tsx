import Image from 'next/image'
import React from 'react'

import type { Media } from '@/payload-types'
import { getMediaUrl } from '@/utilities/getMediaUrl'

type Props = {
  media?: number | Media | null
  /** How wide the image is on screen, so the browser downloads a fitting size. */
  sizes: string
  className?: string
  /** Fill the positioned parent and crop around the focal point set in the admin panel. */
  fill?: boolean
  width?: number
  height?: number
  /** Overrides the description from the media library. Pass "" for decorative images. */
  alt?: string
  eager?: boolean
}

export const CMSImage: React.FC<Props> = ({
  media,
  sizes,
  className,
  fill,
  width,
  height,
  alt,
  eager,
}) => {
  if (!media || typeof media !== 'object' || !media.url) return null

  return (
    <Image
      alt={alt ?? media.alt}
      className={className}
      fetchPriority={eager ? 'high' : undefined}
      fill={fill}
      height={fill ? undefined : (height ?? media.height ?? undefined)}
      loading={eager ? 'eager' : 'lazy'}
      sizes={sizes}
      src={getMediaUrl(media.url, media.updatedAt)}
      style={fill ? { objectPosition: `${media.focalX ?? 50}% ${media.focalY ?? 50}%` } : undefined}
      width={fill ? undefined : (width ?? media.width ?? undefined)}
    />
  )
}
