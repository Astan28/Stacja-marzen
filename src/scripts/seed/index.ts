/**
 * Fills an empty database with the content from the mockups: `pnpm seed`.
 * Safe to run again: it adds only what is missing and never overwrites edits.
 */
import path from 'path'
import { getPayload } from 'payload'
import { fileURLToPath } from 'url'

import type { FacilityCategory } from '../../blocks/FacilityGallery/config'
import type { Page } from '../../payload-types'

import config from '../../payload.config'
import {
  aboutParagraphs,
  activities,
  adaptationGuide,
  birthdayOffer,
  comingSoonPages,
  dailySchedule,
  facilityGalleryPage,
  features,
  galleryPage,
  images,
  type PageSlug,
  pricing,
  recruitmentForm,
  reviews,
  siteSettings,
} from './content'

// The slugs listed below 'PageSlug' are not in it: they get real content here instead of
// a comingSoon placeholder, but their page ids are still referenced elsewhere (the header
// nav, the home page's hero/ticket buttons) like the others.
type AllPageSlug =
  | PageSlug
  | 'zdjecia'
  | 'zdjecia-placowki'
  | 'kontakt'
  | 'opinie'
  | 'rekrutacja'
  | 'adaptacja'
  | 'cennik'
  | 'zajecia'
  | 'plan-dnia'
  | 'oferta-dodatkowa'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const imageDir = path.resolve(dirname, '../../../design/img')

// There is no Next.js server in this process, so page cache hooks must stay off.
const context = { disableRevalidate: true }

const payload = await getPayload({ config })

/** Uploads a design/img file, or returns the existing Media id for the same alt text. */
const ensureImage = async (image: {
  file: string
  alt: string
  focalX?: number
}): Promise<number> => {
  const { file, alt, focalX } = image
  const existing = await payload.find({
    collection: 'media',
    where: { alt: { equals: alt } },
    limit: 1,
    depth: 0,
  })

  if (existing.docs[0]) return existing.docs[0].id

  const created = await payload.create({
    collection: 'media',
    data: { alt, ...(focalX !== undefined ? { focalX, focalY: 50 } : {}) },
    filePath: path.join(imageDir, file),
    context,
  })

  return created.id
}

const ensureReview = async (review: (typeof reviews)[number], order: number): Promise<number> => {
  const existing = await payload.find({
    collection: 'reviews',
    where: { name: { equals: review.name } },
    limit: 1,
    depth: 0,
  })

  if (existing.docs[0]) return existing.docs[0].id

  const created = await payload.create({
    collection: 'reviews',
    data: { ...review, rating: 5, order },
    context,
  })

  return created.id
}

/**
 * Creates a page, or fills in one that is still just a `comingSoon` placeholder from an
 * earlier run. A page the client has already edited is left exactly as it is.
 */
const ensurePage = async (
  slug: string,
  data: { title: string; layout: Page['layout'] },
): Promise<number> => {
  const existing = await payload.find({
    collection: 'pages',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
    draft: true,
  })

  const page = existing.docs[0]

  if (!page) {
    const created = await payload.create({
      collection: 'pages',
      data: { ...data, slug, generateSlug: false, _status: 'published' },
      context,
    })

    return created.id
  }

  const isPlaceholder =
    page.layout?.length === 1 && page.layout[0]?.blockType === 'comingSoon'

  if (isPlaceholder) {
    payload.logger.info(`Replacing the placeholder on /${slug} with its real content.`)

    await payload.update({
      collection: 'pages',
      id: page.id,
      data: { ...data, _status: 'published' },
      context,
    })
  }

  return page.id
}

const findPageId = async (slug: string): Promise<number | undefined> => {
  const result = await payload.find({
    collection: 'pages',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
    draft: true,
  })

  return result.docs[0]?.id
}

const media = {
  logo: await ensureImage(images.logo),
  hero: await ensureImage(images.hero),
  about: await ensureImage(images.about),
  hall: await ensureImage(images.hall),
  corridor: await ensureImage(images.corridor),
  train: await ensureImage(images.train),
}

const facilityItems: { image: number; category: FacilityCategory; large: boolean }[] = []
for (const photo of facilityGalleryPage.photos) {
  facilityItems.push({
    image: await ensureImage({ file: photo.file, alt: photo.alt }),
    category: photo.category,
    large: photo.large,
  })
}

const reviewIds: number[] = []
for (const [index, review] of reviews.entries()) {
  reviewIds.push(await ensureReview(review, index + 1))
}

const pageIds = {} as Record<AllPageSlug, number>
for (const { slug, title } of comingSoonPages) {
  pageIds[slug] =
    (await findPageId(slug)) ??
    (
      await payload.create({
        collection: 'pages',
        data: {
          title,
          slug,
          generateSlug: false,
          _status: 'published',
          layout: [{ blockType: 'comingSoon', heading: title }],
        },
        context,
      })
    ).id
}

const toPage = (slug: AllPageSlug, label: string) => ({
  label,
  type: 'reference' as const,
  reference: pageIds[slug],
})

const paragraph = (text: string) => ({
  type: 'paragraph',
  version: 1,
  direction: 'ltr' as const,
  format: '' as const,
  indent: 0,
  textFormat: 0,
  children: [{ type: 'text', version: 1, text, detail: 0, format: 0, mode: 'normal', style: '' }],
})

pageIds.zdjecia = await ensurePage('zdjecia', {
  title: galleryPage.title,
  // Only the wording: /zdjecia renders the event list itself.
  layout: [
    { blockType: 'eventsArchive', heading: galleryPage.heading, intro: galleryPage.intro },
  ],
})

pageIds['zdjecia-placowki'] = await ensurePage('zdjecia-placowki', {
  title: facilityGalleryPage.title,
  layout: [
    {
      blockType: 'facilityGallery',
      heading: facilityGalleryPage.heading,
      intro: facilityGalleryPage.intro,
      items: facilityItems,
    },
  ],
})

pageIds.opinie =
  (await findPageId('opinie')) ??
  (
    await payload.create({
      collection: 'pages',
      data: {
        title: 'Opinie rodziców',
        slug: 'opinie',
        generateSlug: false,
        _status: 'published',
        layout: [
          {
            blockType: 'reviewsCarousel',
            heading: 'Opinie rodziców',
            ratingSummary: '5,0 / 5 · 10 opinii w Google',
          },
        ],
      },
      context,
    })
  ).id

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

const findFormId = async (title: string): Promise<number | undefined> => {
  const result = await payload.find({
    collection: 'forms',
    where: { title: { equals: title } },
    limit: 1,
    depth: 0,
  })

  return result.docs[0]?.id
}

const recruitmentFormId =
  (await findFormId(recruitmentForm.title)) ??
  (
    await payload.create({
      collection: 'forms',
      data: {
        title: recruitmentForm.title,
        submitButtonLabel: 'Wyślij',
        confirmationType: 'message',
        confirmationMessage: richText(recruitmentForm.confirmationParagraphs),
        fields: [
          { blockType: 'text', name: 'parentName', label: 'Imię i nazwisko zgłaszającego', required: true },
          { blockType: 'email', name: 'email', label: 'E-mail', required: true, width: 50 },
          { blockType: 'text', name: 'phone', label: 'Telefon', required: true, width: 50 },
          { blockType: 'text', name: 'childName', label: 'Imię dziecka', required: true, width: 50 },
          {
            blockType: 'date',
            name: 'childBirthDate',
            label: 'Data urodzenia dziecka',
            required: true,
            width: 50,
          },
          {
            blockType: 'date',
            name: 'startDate',
            label: 'Przewidywany termin rozpoczęcia opieki',
            required: true,
          },
          { blockType: 'checkbox', name: 'consent', label: recruitmentForm.consentLabel, required: true },
        ],
        emails: [
          {
            emailTo: siteSettings.email,
            emailFrom: 'formularz@stacjamarzen.com',
            subject: recruitmentForm.notificationSubject,
            message: richText([recruitmentForm.notificationParagraph]),
          },
        ],
      },
      context,
    })
  ).id

pageIds.rekrutacja =
  (await findPageId('rekrutacja')) ??
  (
    await payload.create({
      collection: 'pages',
      data: {
        title: 'Rekrutacja',
        slug: 'rekrutacja',
        generateSlug: false,
        _status: 'published',
        layout: [
          {
            blockType: 'formBlock',
            heading: recruitmentForm.heading,
            description: recruitmentForm.description,
            form: recruitmentFormId,
          },
        ],
      },
      context,
    })
  ).id

pageIds.adaptacja =
  (await findPageId('adaptacja')) ??
  (
    await payload.create({
      collection: 'pages',
      data: {
        title: 'Adaptacja',
        slug: 'adaptacja',
        generateSlug: false,
        _status: 'published',
        layout: [
          {
            blockType: 'adaptationGuide',
            ...adaptationGuide,
            tips: adaptationGuide.tips.map((text) => ({ text })),
            steps: adaptationGuide.steps.map(({ linkTo, linkLabel, ...step }) => ({
              ...step,
              ...(linkTo
                ? {
                    link: {
                      label: linkLabel,
                      type: 'reference' as const,
                      reference: pageIds[linkTo],
                    },
                  }
                : {}),
            })),
          },
        ],
      },
      context,
    })
  ).id

const { linkTo: cennikLinkTo, ctaLabel: cennikCtaLabel, ...pricingFields } = pricing

pageIds.cennik =
  (await findPageId('cennik')) ??
  (
    await payload.create({
      collection: 'pages',
      data: {
        title: 'Cennik',
        slug: 'cennik',
        generateSlug: false,
        _status: 'published',
        layout: [
          {
            blockType: 'pricing',
            ...pricingFields,
            cta: cennikLinkTo
              ? {
                  label: cennikCtaLabel,
                  type: 'reference' as const,
                  reference: pageIds[cennikLinkTo],
                }
              : undefined,
          },
        ],
      },
      context,
    })
  ).id

pageIds.zajecia =
  (await findPageId('zajecia')) ??
  (
    await payload.create({
      collection: 'pages',
      data: {
        title: 'Zajęcia',
        slug: 'zajecia',
        generateSlug: false,
        _status: 'published',
        layout: [{ blockType: 'activities', ...activities }],
      },
      context,
    })
  ).id

pageIds['plan-dnia'] =
  (await findPageId('plan-dnia')) ??
  (
    await payload.create({
      collection: 'pages',
      data: {
        title: 'Plan dnia',
        slug: 'plan-dnia',
        generateSlug: false,
        _status: 'published',
        layout: [{ blockType: 'dailySchedule', ...dailySchedule }],
      },
      context,
    })
  ).id

const { ctaLabel: birthdayCtaLabel, ctaUrl, ...birthdayFields } = birthdayOffer

pageIds['oferta-dodatkowa'] =
  (await findPageId('oferta-dodatkowa')) ??
  (
    await payload.create({
      collection: 'pages',
      data: {
        title: 'Oferta dodatkowa',
        slug: 'oferta-dodatkowa',
        generateSlug: false,
        _status: 'published',
        layout: [
          {
            blockType: 'birthdayOffer',
            ...birthdayFields,
            includes: birthdayOffer.includes.map((text) => ({ text })),
            steps: birthdayOffer.steps.map((text) => ({ text })),
            cta: { label: birthdayCtaLabel, type: 'custom' as const, url: ctaUrl },
          },
        ],
      },
      context,
    })
  ).id

if (!(await findPageId('home'))) {
  await payload.create({
    collection: 'pages',
    data: {
      title: 'Strona główna',
      slug: 'home',
      generateSlug: false,
      _status: 'published',
      meta: {
        description:
          'Niepubliczny żłobek we Wrocławiu dla dzieci od 1 do 3 lat. Bezpieczeństwo, zabawa i wszechstronny rozwój każdego dnia.',
        image: media.hero,
      },
      layout: [
        {
          blockType: 'hero',
          eyebrow: 'Od małych kroków do wielkich skoków',
          title: 'Żłobek\nStacja Marzeń',
          description:
            'Niepubliczna placówka we Wrocławiu dla dzieci od 1 do 3 lat. Bezpieczeństwo, zabawa i wszechstronny rozwój każdego dnia.',
          button: toPage('rekrutacja', 'Zapisz dziecko'),
          showPhoneButton: true,
          image: media.hero,
        },
        {
          blockType: 'textImage',
          anchor: 'o-nas',
          heading: 'O nas',
          body: {
            root: {
              type: 'root',
              version: 1,
              direction: 'ltr',
              format: '',
              indent: 0,
              children: aboutParagraphs.map(paragraph),
            },
          },
          image: media.about,
        },
        {
          blockType: 'features',
          anchor: 'oferta',
          heading: 'Dlaczego warto nas wybrać?',
          items: features.map((item) => ({ ...item })),
        },
        {
          blockType: 'galleryPreview',
          anchor: 'zdjecia',
          heading: 'Zajrzyj do środka',
          subtitle: 'Sale, zabawki i codzienność w Stacji Marzeń.',
          images: [media.hall, media.corridor, media.train],
          links: [
            { link: toPage('zdjecia', 'Z życia żłobka') },
            { link: toPage('zdjecia-placowki', 'Zdjęcia placówki') },
          ],
        },
        {
          blockType: 'reviewsPreview',
          anchor: 'opinie',
          heading: 'Co mówią rodzice',
          ratingSummary: '5,0 / 5 · 10 opinii w Google',
          reviews: reviewIds.slice(0, 3),
          button: toPage('opinie', 'Wszystkie opinie'),
        },
        {
          blockType: 'ticket',
          anchor: 'rekrutacja',
          eyebrow: 'Bilet do Stacji Marzeń',
          heading: 'Zapisy trwają na bieżąco',
          description:
            'Wypełnij krótki formularz albo zadzwoń i umów się na wizytę. Chętnie oprowadzimy i odpowiemy na wszystkie pytania.',
          button: toPage('rekrutacja', 'Wypełnij formularz'),
        },
      ],
    },
    context,
  })
}

pageIds.kontakt =
  (await findPageId('kontakt')) ??
  (
    await payload.create({
      collection: 'pages',
      data: {
        title: 'Kontakt',
        slug: 'kontakt',
        generateSlug: false,
        _status: 'published',
        layout: [{ blockType: 'contactInfo', heading: 'Odwiedź nas' }],
      },
      context,
    })
  ).id

const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
if (!settings.phone) {
  await payload.updateGlobal({
    slug: 'site-settings',
    data: { ...siteSettings, logo: media.logo },
    context,
  })
}

const header = await payload.findGlobal({ slug: 'header', depth: 0 })
if (!header.navItems?.length) {
  const item = (slug: AllPageSlug, label: string) => ({
    label,
    link: { type: 'reference' as const, reference: pageIds[slug] },
  })

  await payload.updateGlobal({
    slug: 'header',
    data: {
      navItems: [
        { label: 'O nas', link: { type: 'custom', url: '/#o-nas' } },
        item('rekrutacja', 'Rekrutacja'),
        item('adaptacja', 'Adaptacja'),
        {
          label: 'Oferta',
          subItems: [
            { link: toPage('cennik', 'Cennik') },
            { link: toPage('zajecia', 'Zajęcia') },
            { link: toPage('oferta-dodatkowa', 'Oferta dodatkowa') },
          ],
        },
        item('zdjecia', 'Zdjęcia'),
        {
          label: 'Strefa rodzica',
          subItems: [
            { link: toPage('plan-dnia', 'Plan dnia') },
            { link: toPage('zdjecia-placowki', 'Zdjęcia placówki') },
            { link: toPage('do-pobrania', 'Do pobrania') },
          ],
        },
        item('opinie', 'Opinie'),
        item('kontakt', 'Kontakt'),
      ],
      cta: toPage('rekrutacja', 'Zapisz dziecko'),
    },
    context,
  })
}

payload.logger.info('Dane startowe gotowe.')
process.exit(0)
