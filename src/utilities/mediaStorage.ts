/**
 * Neon Object Storage settings for the `media` collection.
 *
 * The bucket is declared in `neon.ts` and provisioned by `neon config apply`,
 * which also writes the `AWS_*` variables below into `.env`. The endpoint is
 * branch-scoped: every Neon branch serves its own copy of the objects, so a
 * preview branch never reads or writes production media.
 */

/** Bucket name. Must match the key under `buckets` in `neon.ts`. */
export const MEDIA_BUCKET = 'media'

/**
 * Branch S3 endpoint, e.g. `https://br-xxx.storage.c-9.eu-central-1.aws.neon.tech`.
 *
 * Throws on a production build rather than returning an empty string. Falling
 * back silently is what broke images on Vercel before: uploads went to a local
 * disk that no deploy ever served, and the failure only showed up in the
 * browser. A missing variable should stop the build instead.
 */
export const mediaEndpoint = (): string => {
  const endpoint = process.env.AWS_ENDPOINT_URL_S3 ?? ''

  if (!endpoint && process.env.NODE_ENV === 'production') {
    throw new Error(
      'AWS_ENDPOINT_URL_S3 is not set, so Payload media has nowhere to go. ' +
        'Run `neon env pull` locally, or set the four AWS_* variables on the ' +
        'host (Vercel needs them at build time too, for images.remotePatterns).',
    )
  }

  return endpoint
}

/**
 * Public base URL for objects in the bucket, without a trailing slash.
 *
 * Neon uses path-style addressing, so a `public_read` object is readable at
 * `<endpoint>/<bucket>/<key>`.
 */
export const mediaPublicBaseUrl = (): string => {
  const endpoint = mediaEndpoint().replace(/\/$/, '')

  return endpoint ? `${endpoint}/${MEDIA_BUCKET}` : ''
}
