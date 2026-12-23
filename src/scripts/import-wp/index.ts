/**
 * Imports events from the old WordPress site into the `events` collection:
 * `pnpm import:wp`.
 *
 * Safe to run again: an event whose slug already exists is skipped, so a failed run can
 * simply be repeated. Downloaded photos are cached in `migration/wp-images/` (gitignored)
 * so a repeat run does not pull ~70 MB again.
 *
 * Only posts published on or after CUTOFF are taken. See the notes in `./wp.ts` on why
 * the WordPress publish date stands in for the event date.
 */
import path from 'path'
import { getPayload } from 'payload'
import { fileURLToPath } from 'url'

import config from '../../payload.config'
import { CUTOFF, cacheDir, downloadImage, fetchPosts, toEvent } from './wp'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const imageCacheDir = path.resolve(dirname, '../../../migration/wp-images')

// There is no Next.js server in this process, so page cache hooks must stay off.
const context = { disableRevalidate: true }

const payload = await getPayload({ config })

await cacheDir(imageCacheDir)

const posts = await fetchPosts()
const wanted = posts.filter((post) => post.date >= CUTOFF)

payload.logger.info(
  `WordPress has ${posts.length} posts; ${wanted.length} are from ${CUTOFF} onwards.`,
)

let created = 0
let skipped = 0
let failed = 0

for (const post of wanted) {
  const event = toEvent(post)

  const existing = await payload.find({
    collection: 'events',
    where: { slug: { equals: event.slug } },
    limit: 1,
    depth: 0,
  })

  if (existing.docs[0]) {
    skipped++
    continue
  }

  if (!event.imageUrl) {
    payload.logger.warn(`Skipping "${event.title}" (${event.slug}): no featured image.`)
    failed++
    continue
  }

  try {
    const filePath = await downloadImage(event.imageUrl, imageCacheDir)

    const cover = await payload.create({
      collection: 'media',
      data: { alt: `Kolaż zdjęć z wydarzenia: ${event.title}` },
      filePath,
      context,
    })

    await payload.create({
      collection: 'events',
      data: {
        title: event.title,
        slug: event.slug,
        generateSlug: false,
        eventDate: event.eventDate,
        category: event.category,
        cover: cover.id,
        ...(event.description ? { description: event.description } : {}),
        _status: 'published',
      },
      context,
    })

    created++
    payload.logger.info(`[${created}/${wanted.length}] ${event.title} (${event.slug})`)
  } catch (error) {
    failed++
    payload.logger.error(
      `Failed on "${event.title}" (${event.slug}): ${error instanceof Error ? error.message : error}`,
    )
  }
}

payload.logger.info(`Done. Created ${created}, already there ${skipped}, failed ${failed}.`)

process.exit(0)
