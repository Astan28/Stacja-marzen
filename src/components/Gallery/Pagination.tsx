import Link from 'next/link'
import React from 'react'

import { cn } from '@/utilities/ui'

type Props = {
  currentPage: number
  totalPages: number
  /** Category currently in force, kept across page changes. */
  category?: string
}

const pageHref = (page: number, category?: string) => {
  const params = new URLSearchParams()
  if (category) params.set('kategoria', category)
  if (page > 1) params.set('strona', String(page))

  const query = params.toString()
  return query ? `/zdjecia?${query}` : '/zdjecia'
}

/**
 * Shows the first page, the last page, and a window around the current one, with gaps
 * collapsed to an ellipsis, so 13 pages still fit on a phone.
 */
const pageNumbers = (currentPage: number, totalPages: number): (number | 'gap')[] => {
  const pages = new Set<number>([1, totalPages, currentPage])
  if (currentPage > 1) pages.add(currentPage - 1)
  if (currentPage < totalPages) pages.add(currentPage + 1)

  const sorted = [...pages].filter((page) => page >= 1 && page <= totalPages).sort((a, b) => a - b)

  return sorted.flatMap((page, index) =>
    index > 0 && page - sorted[index - 1] > 1 ? ['gap' as const, page] : [page],
  )
}

const linkStyles =
  'focus-visible:outline-brand border-brand inline-flex h-12 min-w-12 items-center justify-center rounded-full border-2 px-3 text-[17px] font-extrabold transition focus-visible:outline-2 focus-visible:outline-offset-2'

export const Pagination: React.FC<Props> = ({ currentPage, totalPages, category }) => {
  if (totalPages < 2) return null

  return (
    <nav aria-label="Strony galerii" className="flex flex-wrap items-center justify-center gap-2.5">
      {currentPage > 1 && (
        <Link
          className={cn(linkStyles, 'text-brand hover:bg-white')}
          href={pageHref(currentPage - 1, category)}
          rel="prev"
        >
          <span aria-hidden="true">‹</span>
          <span className="sr-only">Poprzednia strona</span>
        </Link>
      )}

      {pageNumbers(currentPage, totalPages).map((page, index) =>
        page === 'gap' ? (
          <span aria-hidden="true" className="text-ink-muted px-1" key={`gap-${index}`}>
            …
          </span>
        ) : (
          <Link
            aria-current={page === currentPage ? 'page' : undefined}
            aria-label={`Strona ${page}`}
            className={cn(
              linkStyles,
              page === currentPage ? 'bg-brand text-white' : 'text-brand bg-white hover:brightness-105',
            )}
            href={pageHref(page, category)}
            key={page}
          >
            {page}
          </Link>
        ),
      )}

      {currentPage < totalPages && (
        <Link
          className={cn(linkStyles, 'text-brand hover:bg-white')}
          href={pageHref(currentPage + 1, category)}
          rel="next"
        >
          <span aria-hidden="true">›</span>
          <span className="sr-only">Następna strona</span>
        </Link>
      )}
    </nav>
  )
}
