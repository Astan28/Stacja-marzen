import React from 'react'

import type { HeroBlock as Props } from '@/payload-types'

import { ButtonLink } from '@/components/ButtonLink'
import { CMSImage } from '@/components/CMSImage'
import { PhoneButton } from '@/components/PhoneButton'
import { resolveLink } from '@/utilities/resolveLink'

export const HeroBlock: React.FC<Props> = ({
  eyebrow,
  title,
  description,
  button,
  showPhoneButton,
  image,
}) => {
  const link = resolveLink(button)

  return (
    <section className="on-dark bg-brand flex flex-wrap text-white">
      <div className="flex min-w-0 flex-[1_1_440px] flex-col justify-center gap-5 py-[clamp(40px,7vw,80px)] pr-[clamp(24px,4vw,48px)] pl-[max(24px,calc((100vw-1216px)/2))]">
        {eyebrow && (
          <p className="text-on-dark-accent text-[15px] font-extrabold tracking-[0.12em] uppercase">
            {eyebrow}
          </p>
        )}
        <h1 className="text-[clamp(40px,11vw,64px)] leading-[1.05] font-extrabold whitespace-pre-line">
          {title}
        </h1>
        {description && <p className="max-w-[30em] text-xl">{description}</p>}
        <div className="mt-2 flex flex-wrap gap-3.5">
          {link && (
            <ButtonLink href={link.href} newTab={link.newTab} size="lg" variant="actionOnDark">
              {link.label}
            </ButtonLink>
          )}
          {showPhoneButton && <PhoneButton variant="outlineOnDark" />}
        </div>
      </div>
      <div className="relative min-h-[460px] flex-[1_1_380px]">
        <CMSImage
          className="object-cover"
          eager
          fill
          media={image}
          sizes="(max-width: 820px) 100vw, 50vw"
        />
      </div>
    </section>
  )
}
