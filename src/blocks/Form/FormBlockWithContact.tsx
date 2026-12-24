import React from 'react'

import { getCachedGlobal } from '@/utilities/getGlobals'

import { FormBlock, type FormBlockType } from './Component'

/** The client-side form can't read globals, so the contact fallback for a failed send comes from here. */
export async function FormBlockWithContact(props: FormBlockType) {
  const { phone, email } = await getCachedGlobal('site-settings')()

  return <FormBlock {...props} contact={{ phone, email }} />
}
