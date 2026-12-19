import React from 'react'

import type { ContactInfoBlock as Props } from '@/payload-types'

import { SmartLink } from '@/components/ButtonLink'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { telHref } from '@/utilities/telHref'

import { ContactIcon } from './icons'

const linkClass = 'inline-flex min-h-11 items-center gap-3 hover:underline'
const rowClass = 'inline-flex min-h-11 items-center gap-3'

export const ContactInfoBlock: React.FC<Props> = async ({ heading, description, showMap, anchor }) => {
  // Depth 1 matches SiteFooter's call, so both share the same unstable_cache entry
  // (its key ignores depth) instead of racing a depth-0 caller for it.
  const { phone, address, email, facebookName, facebookUrl, instagramName, instagramUrl } =
    await getCachedGlobal('site-settings', 1)()

  const social = [
    { network: 'Facebook', name: facebookName, url: facebookUrl },
    { network: 'Instagram', name: instagramName, url: instagramUrl },
  ].filter((item) => item.name && item.url)

  const mapUrl =
    showMap && address
      ? `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`
      : undefined

  return (
    <section className="section flex flex-wrap items-start gap-12" id={anchor || undefined}>
      <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-6">
        <div>
          <h2 className="heading">{heading}</h2>
          {description && <p className="text-ink-soft mt-2 max-w-[30em]">{description}</p>}
        </div>

        <ul className="flex flex-col gap-3 text-lg">
          {phone && (
            <li>
              <a className={linkClass} href={telHref(phone)}>
                <ContactIcon name="phone" />
                {phone}
              </a>
            </li>
          )}
          {address && (
            <li className={rowClass}>
              <ContactIcon name="pin" />
              {address}
            </li>
          )}
          {email && (
            <li>
              <a className={linkClass} href={`mailto:${email}`}>
                <ContactIcon name="mail" />
                {email}
              </a>
            </li>
          )}
        </ul>

        {social.length > 0 && (
          <ul className="flex flex-col">
            {social.map((item) => (
              <li key={item.network}>
                <SmartLink className={`${rowClass} hover:underline`} href={item.url!} newTab>
                  {item.network}: {item.name}
                </SmartLink>
              </li>
            ))}
          </ul>
        )}
      </div>

      {mapUrl && (
        <div className="rounded-feature relative h-[480px] min-w-0 flex-[1_1_320px] overflow-hidden">
          <iframe
            className="absolute inset-0 size-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={mapUrl}
            title={`Mapa: ${address}`}
          />
        </div>
      )}
    </section>
  )
}
