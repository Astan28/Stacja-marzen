'use client'

import Link from 'next/link'
import React, { useEffect, useRef, useState } from 'react'

import type { ResolvedLink } from '@/utilities/resolveLink'

import { ButtonLink, SmartLink } from '@/components/ButtonLink'
import { cn } from '@/utilities/ui'

export type NavItem = ResolvedLink | { label: string; children: ResolvedLink[] }

type Props = {
  brand: React.ReactNode
  items: NavItem[]
  cta: ResolvedLink | null
}

const itemClass = 'flex min-h-11 items-center hover:underline'

export const HeaderNav: React.FC<Props> = ({ brand, items, cta }) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openSubmenu, setOpenSubmenu] = useState<number | null>(null)
  const headerRef = useRef<HTMLElement>(null)

  const closeAll = () => {
    setMenuOpen(false)
    setOpenSubmenu(null)
  }

  // A click outside the header closes an open submenu.
  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpenSubmenu(null)
    }

    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [])

  // Escape closes the innermost open level and returns focus to its button.
  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== 'Escape') return

    const toggleId =
      openSubmenu !== null ? `submenu-toggle-${openSubmenu}` : menuOpen ? 'menu-toggle' : null

    if (!toggleId) return

    if (openSubmenu !== null) setOpenSubmenu(null)
    else setMenuOpen(false)

    document.getElementById(toggleId)?.focus()
  }

  return (
    <header
      className="flex flex-wrap items-center justify-between gap-x-[clamp(12px,3vw,32px)] gap-y-3 bg-white px-[clamp(14px,4vw,32px)] py-3.5"
      onKeyDown={onKeyDown}
      ref={headerRef}
    >
      <Link
        className="text-brand flex items-center gap-3.5 text-xl leading-[1.1] font-extrabold"
        href="/"
        onClick={closeAll}
      >
        {brand}
      </Link>

      <button
        aria-controls="main-nav"
        aria-expanded={menuOpen}
        className="border-brand text-brand nav:hidden min-h-12 cursor-pointer rounded-full border-2 bg-white px-[22px] py-2.5 text-base font-extrabold"
        id="menu-toggle"
        onClick={() => {
          setMenuOpen(!menuOpen)
          setOpenSubmenu(null)
        }}
        type="button"
      >
        {menuOpen ? 'Zamknij' : 'Menu'}
      </button>

      <nav
        aria-label="Menu główne"
        className={cn('nav:block nav:w-auto w-full text-base font-bold', !menuOpen && 'hidden')}
        id="main-nav"
      >
        <ul className="nav:flex-row nav:flex-wrap flex flex-col gap-x-6 gap-y-1">
          {items.map((item, index) => {
            if (!('children' in item)) {
              return (
                <li key={item.label}>
                  <SmartLink
                    className={itemClass}
                    href={item.href}
                    newTab={item.newTab}
                    onClick={closeAll}
                  >
                    {item.label}
                  </SmartLink>
                </li>
              )
            }

            const isOpen = openSubmenu === index

            return (
              <li
                className="relative"
                key={item.label}
                // Keyboard users: tabbing past the last link closes the submenu.
                onBlur={(event) => {
                  const next = event.relatedTarget
                  if (next && !event.currentTarget.contains(next)) setOpenSubmenu(null)
                }}
              >
                <button
                  aria-controls={`submenu-${index}`}
                  aria-expanded={isOpen}
                  className={cn(itemClass, 'w-full cursor-pointer gap-1.5 font-bold')}
                  id={`submenu-toggle-${index}`}
                  onClick={() => setOpenSubmenu(isOpen ? null : index)}
                  type="button"
                >
                  {item.label}
                  <svg
                    aria-hidden="true"
                    className={cn('size-4 transition-transform', isOpen && 'rotate-180')}
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
                <ul
                  className={cn(
                    'border-reviews nav:absolute nav:top-full nav:left-0 nav:z-20 nav:mt-1 nav:min-w-56 nav:rounded-2xl nav:border nav:bg-white nav:px-4 nav:py-2 nav:shadow-lg ml-1 border-l-4 pl-4',
                    'nav:ml-0',
                    !isOpen && 'hidden',
                  )}
                  id={`submenu-${index}`}
                >
                  {item.children.map((child) => (
                    <li key={child.label}>
                      <SmartLink
                        className={cn(itemClass, 'whitespace-nowrap')}
                        href={child.href}
                        newTab={child.newTab}
                        onClick={closeAll}
                      >
                        {child.label}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ul>
      </nav>

      {cta && (
        <div
          className={cn('nav:block nav:w-auto w-full', !menuOpen && 'hidden')}
          onClick={closeAll}
        >
          <ButtonLink className="w-full" href={cta.href} newTab={cta.newTab} size="sm">
            {cta.label}
          </ButtonLink>
        </div>
      )}
    </header>
  )
}
