import React from 'react'

import { CMSImage } from '@/components/CMSImage'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { resolveLink } from '@/utilities/resolveLink'
import { SITE_NAME } from '@/utilities/siteName'

import { HeaderNav, type NavItem } from './HeaderNav'

export async function Header() {
  const [header, settings] = await Promise.all([
    getCachedGlobal('header', 1)(),
    getCachedGlobal('site-settings', 1)(),
  ])

  const items: NavItem[] = (header.navItems ?? []).flatMap((item): NavItem[] => {
    const children = (item.subItems ?? []).flatMap((sub) => resolveLink(sub.link) ?? [])

    if (item.subItems?.length) {
      return children.length ? [{ label: item.label, children }] : []
    }

    const link = resolveLink(item.link, item.label)

    return link ? [link] : []
  })

  return (
    <HeaderNav
      brand={
        <>
          <CMSImage
            alt=""
            className="size-16 object-contain"
            eager
            height={64}
            media={settings.logo}
            sizes="64px"
            width={64}
          />
          <span className="whitespace-pre-line">{settings.siteName || SITE_NAME}</span>
        </>
      }
      cta={resolveLink(header.cta)}
      items={items}
    />
  )
}
