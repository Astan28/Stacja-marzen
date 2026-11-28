import React from 'react'

import { ButtonLink } from '@/components/ButtonLink'

export default function NotFound() {
  return (
    <section className="section text-center">
      <h1 className="heading">Nie ma takiej strony</h1>
      <p className="text-ink-soft mt-3 mb-8">Adres jest błędny albo strona została przeniesiona.</p>
      <ButtonLink href="/" variant="brand">
        Wróć na stronę główną
      </ButtonLink>
    </section>
  )
}
