import { PreviewSearchParams } from '@/app/(frontend)/next/preview/route'

export const generatePreviewPath = ({ slug }: { slug?: string | null }) => {
  if (slug === undefined || slug === null) {
    return null
  }

  const encodedParams = new URLSearchParams({
    // Encode to support slugs with special characters
    path: slug === 'home' ? '/' : `/${encodeURIComponent(slug)}`,
    previewSecret: process.env.PREVIEW_SECRET || '',
  } satisfies PreviewSearchParams)

  return `/next/preview?${encodedParams.toString()}`
}
