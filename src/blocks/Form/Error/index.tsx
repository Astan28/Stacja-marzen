'use client'

import * as React from 'react'
import { useFormContext } from 'react-hook-form'

const messages: Record<string, string> = {
  required: 'To pole jest wymagane.',
  pattern: 'Wpisz poprawny adres e-mail.',
}

export const Error = ({ name }: { name: string }) => {
  const {
    formState: { errors },
  } = useFormContext()
  const error = errors[name]

  return (
    <div className="text-destructive mt-2 text-sm font-semibold" role="alert">
      {(error?.message as string) || messages[error?.type as string] || messages.required}
    </div>
  )
}
