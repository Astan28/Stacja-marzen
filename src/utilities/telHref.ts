/** "735 66 41 41" -> "tel:+48735664141" */
export const telHref = (phone: string) => {
  const digits = phone.replace(/[^\d+]/g, '')
  const number = digits.length === 9 && !digits.startsWith('+') ? `+48${digits}` : digits

  return `tel:${number}`
}
