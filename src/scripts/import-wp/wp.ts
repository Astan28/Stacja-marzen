/**
 * Reading the old WordPress site's public REST API. No credentials needed: the API is
 * open, and only published posts come back.
 */
import fs from 'fs/promises'
import path from 'path'

import type { EventCategory } from '../../collections/Events'

const SITE = 'https://www.stacjamarzen.com'

/**
 * Posts from this date on. It is a batch boundary in the old site's history, and gives 55
 * of the 146 posts: a deep enough archive to be worth browsing without pulling ~450 MB.
 */
export const CUTOFF = '2025-11-01'

export type WpPost = {
  id: number
  slug: string
  /** WordPress publish date, e.g. "2026-09-01T10:12:33". */
  date: string
  title: { rendered: string }
  content: { rendered: string }
  categories: number[]
  featured_media: number
  _embedded?: { 'wp:featuredmedia'?: { source_url?: string }[] }
}

/**
 * The old site's category ids. A post often carries several, so the most specific one
 * wins: a birthday post also tagged "zajęcia" is still a birthday post.
 */
const categoryById: Record<number, EventCategory> = {
  14: 'urodziny',
  12: 'wydarzenia',
  13: 'zajecia',
  1: 'inne',
  17: 'inne',
}

const categoryPriority: EventCategory[] = ['urodziny', 'wydarzenia', 'zajecia', 'inne']

/** Leftovers from the old page builder, e.g. "elementor-4485", make useless addresses. */
const isJunkSlug = (slug: string) => /^(elementor|post|page)?-?\d+$/.test(slug)

const polishChars: Record<string, string> = {
  ą: 'a', ć: 'c', ę: 'e', ł: 'l', ń: 'n', ó: 'o', ś: 's', ź: 'z', ż: 'z',
}

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[ąćęłńóśźż]/g, (char) => polishChars[char] ?? char)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

export const fetchPosts = async (): Promise<WpPost[]> => {
  const posts: WpPost[] = []

  // The API caps per_page at 100, and the site has ~146 posts.
  for (let page = 1; page <= 10; page++) {
    const url = `${SITE}/wp-json/wp/v2/posts?per_page=100&page=${page}&_embed=wp:featuredmedia`
    const response = await fetch(url)

    if (response.status === 400) break // past the last page
    if (!response.ok) throw new Error(`WordPress API returned ${response.status} for page ${page}`)

    const batch = (await response.json()) as WpPost[]
    posts.push(...batch)

    const totalPages = Number(response.headers.get('x-wp-totalpages') || '1')
    if (page >= totalPages) break
  }

  return posts.sort((a, b) => b.date.localeCompare(a.date))
}

/** Entities WordPress leaves in `title.rendered`. */
const decodeEntities = (text: string) =>
  text
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#8217;|&rsquo;/g, '’')
    .replace(/&#8211;|&ndash;/g, '–')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')

/**
 * The posts were pasted from Facebook, so every emoji arrives as an `<img>` pointing at
 * fbcdn with the character itself in `alt`. Those are the only images in the body: the
 * real photo is the featured image, kept separately.
 */
const bodyToParagraphs = (html: string): string[] =>
  decodeEntities(
    html
      .replace(/<img[^>]*\balt="([^"]*)"[^>]*>/gi, '$1')
      .replace(/<img[^>]*>/gi, '')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(p|div|h[1-6])>/gi, '\n\n')
      .replace(/<[^>]+>/g, ''),
  )
    .split(/\n{2,}/)
    .map((line) => line.replace(/[ \t\u00a0]+/g, ' ').trim())
    .filter(Boolean)

const paragraph = (text: string) => ({
  type: 'paragraph',
  version: 1,
  direction: 'ltr' as const,
  format: '' as const,
  indent: 0,
  textFormat: 0,
  children: [{ type: 'text', version: 1, text, detail: 0, format: 0, mode: 'normal', style: '' }],
})

const richText = (paragraphs: string[]) => ({
  root: {
    type: 'root',
    version: 1,
    direction: 'ltr' as const,
    format: '' as const,
    indent: 0,
    children: paragraphs.map(paragraph),
  },
})

export const toEvent = (post: WpPost) => {
  const categories = post.categories
    .map((id) => categoryById[id])
    .filter((value): value is EventCategory => Boolean(value))

  const category =
    categoryPriority.find((candidate) => categories.includes(candidate)) ?? 'zajecia'

  const paragraphs = bodyToParagraphs(post.content.rendered)

  const title = decodeEntities(post.title.rendered).trim() || post.slug

  return {
    title,
    slug: isJunkSlug(post.slug) ? slugify(title) || post.slug : post.slug,
    // The old site published in batches, so this is the batch date, not the day the event
    // happened. It orders the archive correctly; the client can correct single dates in
    // the admin panel, where the field is editable.
    eventDate: new Date(post.date).toISOString(),
    category,
    description: paragraphs.length > 0 ? richText(paragraphs) : null,
    imageUrl: post._embedded?.['wp:featuredmedia']?.[0]?.source_url ?? null,
  }
}

export const cacheDir = async (dir: string) => {
  await fs.mkdir(dir, { recursive: true })
}

/** Downloads once and reuses the file on later runs. */
export const downloadImage = async (url: string, dir: string): Promise<string> => {
  const name = path.basename(new URL(url).pathname)
  const filePath = path.join(dir, name)

  try {
    await fs.access(filePath)
    return filePath
  } catch {
    // not cached yet
  }

  const response = await fetch(url)
  if (!response.ok) throw new Error(`Image download returned ${response.status} for ${url}`)

  await fs.writeFile(filePath, Buffer.from(await response.arrayBuffer()))

  return filePath
}
