import { cva, type VariantProps } from 'class-variance-authority'
import Link from 'next/link'
import React from 'react'

import { cn } from '@/utilities/ui'

export const buttonStyles = cva(
  'inline-flex min-h-11 items-center justify-center rounded-full border-2 text-center font-extrabold transition hover:brightness-110',
  {
    variants: {
      variant: {
        action: 'bg-action border-action text-white',
        actionOnDark: 'bg-action border-white text-white',
        outlineOnDark: 'border-white text-white hover:bg-white/10',
        brand: 'bg-brand border-brand text-white',
        outline: 'border-brand text-brand hover:bg-white',
        navy: 'bg-navy border-navy font-display font-semibold text-white',
        ticket: 'bg-action border-action font-display text-[19px] font-semibold text-white',
      },
      size: {
        sm: 'px-6 py-2.5 text-base',
        md: 'px-7 py-3 text-base',
        lg: 'px-8 py-3.5',
      },
    },
    defaultVariants: {
      variant: 'action',
      size: 'md',
    },
  },
)

type Props = VariantProps<typeof buttonStyles> & {
  href: string
  newTab?: boolean
  className?: string
  children: React.ReactNode
}

export const ButtonLink: React.FC<Props> = ({
  href,
  newTab,
  variant,
  size,
  className,
  children,
}) => (
  <SmartLink className={cn(buttonStyles({ variant, size }), className)} href={href} newTab={newTab}>
    {children}
  </SmartLink>
)

/** next/link for pages of this site, a plain anchor for tel:, mailto: and other sites. */
export const SmartLink: React.FC<
  Omit<React.ComponentProps<'a'>, 'href'> & { href: string; newTab?: boolean }
> = ({ href, newTab, children, ...props }) => {
  const newTabProps = newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {}

  if (href.startsWith('/')) {
    return (
      <Link href={href} {...newTabProps} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <a href={href} {...newTabProps} {...props}>
      {children}
    </a>
  )
}
