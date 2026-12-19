import type { CollectionBeforeChangeHook } from 'payload'

import { APIError } from 'payload'

import { HONEYPOT_FIELD_NAME } from '@/utilities/honeypot'

// Real visitors never see or fill the honeypot field (see src/blocks/Form/Component.tsx).
// A bot that fills every input trips this and the submission is rejected before it saves.
export const rejectHoneypotSubmission: CollectionBeforeChangeHook = ({ data }) => {
  const filledIn = data?.submissionData?.some(
    (entry: { field: string; value: unknown }) => entry.field === HONEYPOT_FIELD_NAME && entry.value,
  )

  if (filledIn) {
    throw new APIError('Zgłoszenie odrzucone.', 400)
  }

  return data
}
