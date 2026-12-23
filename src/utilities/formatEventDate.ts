const formatter = new Intl.DateTimeFormat('pl-PL', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'Europe/Warsaw',
})

/** "12 czerwca 2026". Empty string when the date is missing or unparsable. */
export const formatEventDate = (value?: string | null): string => {
  if (!value) return ''

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''

  return formatter.format(date)
}

/** For <time dateTime>: "2026-06-12". */
export const eventDateAttr = (value?: string | null): string | undefined => {
  if (!value) return undefined

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return undefined

  return date.toISOString().slice(0, 10)
}
