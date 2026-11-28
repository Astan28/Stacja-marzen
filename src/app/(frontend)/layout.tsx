import type { Metadata } from 'next'

import { Fredoka, Nunito_Sans } from 'next/font/google'
import { draftMode } from 'next/headers'
import React from 'react'

import { AdminBar } from '@/components/AdminBar'
import { SiteFooter } from '@/components/SiteFooter'
import { Header } from '@/Header/Component'
import { getServerSideURL } from '@/utilities/getURL'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { SITE_NAME } from '@/utilities/siteName'

import './globals.css'

// next/font downloads the fonts at build time and serves them from our own domain.
const nunito = Nunito_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-nunito',
})

const fredoka = Fredoka({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600', '700'],
  variable: '--font-fredoka',
})

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode()

  return (
    <html
      className={`${nunito.variable} ${fredoka.variable}`}
      data-scroll-behavior="smooth"
      lang="pl"
    >
      <body>
        <AdminBar adminBarProps={{ preview: isEnabled }} />
        <Header />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  title: SITE_NAME,
  openGraph: mergeOpenGraph(),
}
