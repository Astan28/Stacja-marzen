import React from 'react'

import type { Page } from '@/payload-types'

import { ActivitiesBlock } from '@/blocks/Activities/Component'
import { AdaptationGuideBlock } from '@/blocks/AdaptationGuide/Component'
import { BirthdayOfferBlock } from '@/blocks/BirthdayOffer/Component'
import { ComingSoonBlock } from '@/blocks/ComingSoon/Component'
import { ContactInfoBlock } from '@/blocks/ContactInfo/Component'
import { DailyScheduleBlock } from '@/blocks/DailySchedule/Component'
import { DocumentsListBlock } from '@/blocks/DocumentsList/Component'
import { EventsArchiveBlock } from '@/blocks/EventsArchive/Component'
import { FacilityGalleryBlock } from '@/blocks/FacilityGallery/Component'
import { FeaturesBlock } from '@/blocks/Features/Component'
import { type FormBlockType } from '@/blocks/Form/Component'
import { FormBlockWithContact } from '@/blocks/Form/FormBlockWithContact'
import { GalleryPreviewBlock } from '@/blocks/GalleryPreview/Component'
import { HeroBlock } from '@/blocks/Hero/Component'
import { PricingBlock } from '@/blocks/Pricing/Component'
import { ReviewsCarouselBlock } from '@/blocks/ReviewsCarousel/Component'
import { ReviewsPreviewBlock } from '@/blocks/ReviewsPreview/Component'
import { TextImageBlock } from '@/blocks/TextImage/Component'
import { TicketBlock } from '@/blocks/Ticket/Component'

type Block = Page['layout'][number]

const renderBlock = (block: Block) => {
  switch (block.blockType) {
    case 'hero':
      return <HeroBlock {...block} />
    case 'textImage':
      return <TextImageBlock {...block} />
    case 'features':
      return <FeaturesBlock {...block} />
    case 'galleryPreview':
      return <GalleryPreviewBlock {...block} />
    case 'reviewsPreview':
      return <ReviewsPreviewBlock {...block} />
    case 'reviewsCarousel':
      return <ReviewsCarouselBlock {...block} />
    case 'ticket':
      return <TicketBlock {...block} />
    case 'contactInfo':
      return <ContactInfoBlock {...block} />
    case 'adaptationGuide':
      return <AdaptationGuideBlock {...block} />
    case 'pricing':
      return <PricingBlock {...block} />
    case 'dailySchedule':
      return <DailyScheduleBlock {...block} />
    case 'activities':
      return <ActivitiesBlock {...block} />
    case 'birthdayOffer':
      return <BirthdayOfferBlock {...block} />
    case 'eventsArchive':
      return <EventsArchiveBlock {...block} />
    case 'facilityGallery':
      return <FacilityGalleryBlock {...block} />
    case 'documentsList':
      return <DocumentsListBlock {...block} />
    case 'comingSoon':
      return <ComingSoonBlock {...block} />
    case 'formBlock':
      return <FormBlockWithContact {...(block as unknown as FormBlockType)} />
    default:
      return null
  }
}

export const RenderBlocks: React.FC<{ blocks?: Page['layout'] | null }> = ({ blocks }) => (
  <>
    {blocks?.map((block, index) => (
      // Fragments keep sections as direct siblings, which the section spacing relies on.
      <React.Fragment key={block.id ?? index}>{renderBlock(block)}</React.Fragment>
    ))}
  </>
)
