import React from 'react'

import { SmartLink } from '@/components/ButtonLink'
import { CMSImage } from '@/components/CMSImage'
import { SocialIcon } from '@/components/icons/SocialIcon'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { SITE_NAME } from '@/utilities/siteName'
import { telHref } from '@/utilities/telHref'

const linkClass = 'inline-flex min-h-11 items-center break-all hover:underline'

export async function SiteFooter() {
  const settings = await getCachedGlobal('site-settings', 1)()
  const { phone, address, email, facebookName, facebookUrl, instagramName, instagramUrl } = settings

  const social = [
    { icon: 'facebook' as const, network: 'Facebook', name: facebookName, url: facebookUrl },
    { icon: 'instagram' as const, network: 'Instagram', name: instagramName, url: instagramUrl },
  ].filter((item) => item.name && item.url)

  return (
    <footer className="on-dark bg-ink py-14 text-white" id="kontakt">
      <div className="content-width flex flex-wrap items-start justify-between gap-x-16 gap-y-8">
        <div className="flex items-center gap-3.5 text-xl leading-[1.1] font-extrabold">
          <CMSImage
            alt=""
            className="size-16 object-contain"
            height={64}
            media={settings.logo}
            sizes="64px"
            width={64}
          />
          <span className="whitespace-pre-line">{settings.siteName || SITE_NAME}</span>
        </div>

        <div className="text-base">
          <h2 className="text-on-dark-accent font-extrabold">Skontaktuj się z nami</h2>
          <ul>
            {phone && (
              <li>
                <a className={linkClass} href={telHref(phone)}>
                  {phone}
                </a>
              </li>
            )}
            {address && <li className="py-2">{address}</li>}
            {email && (
              <li>
                <a className={linkClass} href={`mailto:${email}`}>
                  {email}
                </a>
              </li>
            )}
          </ul>
        </div>

        {social.length > 0 && (
          <div className="text-base">
            <h2 className="text-on-dark-accent font-extrabold">Znajdź nas</h2>
            <ul>
              {social.map((item) => (
                <li key={item.network}>
                  <SmartLink className={`${linkClass} gap-2`} href={item.url!} newTab>
                    <SocialIcon className="size-5 shrink-0" network={item.icon} />
                    {item.network}: {item.name}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <p className="text-on-dark-muted content-width mt-10 text-sm">
        © {new Date().getFullYear()} Stacja Marzeń
      </p>
    </footer>
  )
}
