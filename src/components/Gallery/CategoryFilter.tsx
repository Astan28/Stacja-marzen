import Link from 'next/link'
import React from 'react'

import { cn } from '@/utilities/ui'

export type FilterOption = {
  label: string
  /** undefined for "Wszystkie", which drops the parameter instead of setting it. */
  value?: string
  count: number
}

type Props = {
  options: FilterOption[]
  active?: string
}

/**
 * Links rather than buttons: filtering is a new address, so it works without JavaScript,
 * can be shared, and each filter is crawlable.
 */
export const CategoryFilter: React.FC<Props> = ({ options, active }) => {
  const visible = options.filter((option) => option.count > 0 || !option.value)
  if (visible.length < 2) return null

  return (
    <nav aria-label="Filtruj wydarzenia">
      <ul className="flex flex-wrap gap-2">
        {visible.map((option) => {
          const isActive = (option.value ?? undefined) === active

          return (
            <li key={option.value ?? 'all'}>
              <Link
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'focus-visible:outline-brand inline-flex min-h-11 items-center rounded-full px-[18px] text-base font-extrabold transition focus-visible:outline-2 focus-visible:outline-offset-2',
                  isActive ? 'bg-brand text-white' : 'text-brand hover:bg-white',
                )}
                href={option.value ? `/zdjecia?kategoria=${option.value}` : '/zdjecia'}
                // Filtering within a long list should not restore the previous scroll spot.
                scroll={true}
              >
                {option.label}
                <span className="ml-1.5 font-semibold opacity-70">{option.count}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
