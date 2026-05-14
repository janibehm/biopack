import React from 'react'

import AboutCuppingCtaBlock from '@/app/blocks/about-cta-block'
import AboutMissionStatementBlock from '@/app/blocks/about-mission-block'
import AboutStatsBlock from '@/app/blocks/about-numbers-block'
import AboutHeroBlock from '@/app/blocks/about-page-hero-block'
import AboutPrinciplesGridBlock from '@/app/blocks/about-pillars-block'
import AboutRoasteryTeamBlock from '@/app/blocks/about-team-block'
import AboutGrowthTimelineBlock from '@/app/blocks/about-timeline-block'
import ContactFaqAccordionBlock from '@/app/blocks/contact-faq-block'
import ContactInquiryFormBlock from '@/app/blocks/contact-form-block'
import ContactHeroBlock from '@/app/blocks/contact-page-hero-block'
import ContactDetailsStripBlock from '@/app/blocks/contact-strip-block'
import HomeReleaseCardsBlock from '@/app/blocks/home-release-cards-block'
import CoffeesBeanCatalogueBlock from '@/app/blocks/coffees-bean-catalogue-block'
import CoffeesWholesaleSampleCtaBlock from '@/app/blocks/coffees-wholesale-sample-cta-block'
import CoffeesCategoriesBlock from '@/app/blocks/coffees-categories-block'
import CoffeesHeroBlock from '@/app/blocks/coffees-page-hero-block'
import HomeHeroBlock from '@/app/blocks/home-hero-block'
import OriginsStoryCardsBlock from '@/app/blocks/origins-story-cards-block'
import OriginsPriceTransparencyBlock from '@/app/blocks/origins-price-transparency-block'
import OriginsHeroBlock from '@/app/blocks/origins-page-hero-block'
import OriginsHarvestTrackerBlock from '@/app/blocks/origins-harvest-tracker-block'
import HomeValueLoopBlock from '@/app/blocks/home-value-loop-block'
import HomeProofStatsBlock from '@/app/blocks/home-proof-stats-block'
import RoastingComparisonToolBlock from '@/app/blocks/roasting-compare-block'
import RoastingSpecSheetsCtaBlock from '@/app/blocks/roasting-cta-block'
import RoastingProcessCardsBlock from '@/app/blocks/roasting-detail-block'
import RoastingMaillardWindowBlock from '@/app/blocks/roasting-formula-block'
import RoastingHeroBlock from '@/app/blocks/roasting-page-hero-block'
import RoastingMetricsStripBlock from '@/app/blocks/roasting-spec-strip-block'
import HomeSubscriptionCtaBlock from '@/app/blocks/home-subscription-cta-block'
import {LazyRenderOnScroll, RevealOnScroll} from '@/app/components/ViewportMotion'
import {dataAttr} from '@/sanity/lib/utils'
import {PageBuilderSection} from '@/sanity/lib/types'

type BlockProps = {
  index: number
  block: PageBuilderSection
  pageId: string
  pageType: string
}

type BlocksType = {
  [key: string]: React.FC<BlockProps>
}

/**
 * Register your block components here.
 * The key should match the _type in your Sanity schema.
 * Example:
 *   import HeroBlock from '@/app/blocks/hero/HeroBlock'
 *   hero: HeroBlock,
 */
const Blocks = {
  aboutCuppingCtaBlock: AboutCuppingCtaBlock,
  aboutMissionStatementBlock: AboutMissionStatementBlock,
  aboutStatsBlock: AboutStatsBlock,
  aboutHeroBlock: AboutHeroBlock,
  aboutPrinciplesGridBlock: AboutPrinciplesGridBlock,
  aboutRoasteryTeamBlock: AboutRoasteryTeamBlock,
  aboutGrowthTimelineBlock: AboutGrowthTimelineBlock,
  contactFaqAccordionBlock: ContactFaqAccordionBlock,
  contactInquiryFormBlock: ContactInquiryFormBlock,
  contactHeroBlock: ContactHeroBlock,
  contactDetailsStripBlock: ContactDetailsStripBlock,
  coffeesBeanCatalogueBlock: CoffeesBeanCatalogueBlock,
  coffeesWholesaleSampleCtaBlock: CoffeesWholesaleSampleCtaBlock,
  homeReleaseCardsBlock: HomeReleaseCardsBlock,
  coffeesCategoriesBlock: CoffeesCategoriesBlock,
  coffeesHeroBlock: CoffeesHeroBlock,
  homeHeroBlock: HomeHeroBlock,
  originsStoryCardsBlock: OriginsStoryCardsBlock,
  originsPriceTransparencyBlock: OriginsPriceTransparencyBlock,
  originsHeroBlock: OriginsHeroBlock,
  originsHarvestTrackerBlock: OriginsHarvestTrackerBlock,
  homeValueLoopBlock: HomeValueLoopBlock,
  homeProofStatsBlock: HomeProofStatsBlock,
  roastingComparisonToolBlock: RoastingComparisonToolBlock,
  roastingSpecSheetsCtaBlock: RoastingSpecSheetsCtaBlock,
  roastingProcessCardsBlock: RoastingProcessCardsBlock,
  roastingMaillardWindowBlock: RoastingMaillardWindowBlock,
  roastingHeroBlock: RoastingHeroBlock,
  roastingMetricsStripBlock: RoastingMetricsStripBlock,
  homeSubscriptionCtaBlock: HomeSubscriptionCtaBlock,
} as BlocksType

const revealedHomeBlocks = new Set([
  'homeSubscriptionCtaBlock',
])

const lazyHomeBlocks = new Map<string, string>([
  ['homeReleaseCardsBlock', 'min-h-[1120px] lg:min-h-[820px]'],
])

/**
 * Used by the <PageBuilder>, this component renders a the component that matches the block type.
 */
export default function BlockRenderer({block, index, pageId, pageType}: BlockProps) {
  // Block does exist
  if (typeof Blocks[block._type] !== 'undefined') {
    const renderedBlock = React.createElement(Blocks[block._type], {
      key: block._key,
      block: block,
      index: index,
      pageId: pageId,
      pageType: pageType,
    })

    return (
      <div
        key={block._key}
        data-sanity={dataAttr({
          id: pageId,
          type: pageType,
          path: `pageBuilder[_key=="${block._key}"]`,
        }).toString()}
      >
        {lazyHomeBlocks.has(block._type) ? (
          <LazyRenderOnScroll placeholderClassName={lazyHomeBlocks.get(block._type)}>
            {renderedBlock}
          </LazyRenderOnScroll>
        ) : revealedHomeBlocks.has(block._type) ? (
          <RevealOnScroll delayMs={Math.min(index * 70, 210)}>
            {renderedBlock}
          </RevealOnScroll>
        ) : (
          renderedBlock
        )}
      </div>
    )
  }
  // Block doesn't exist yet
  return React.createElement(
    () => (
      <div className="w-full bg-gray-100 text-center text-gray-500 p-20 rounded">
        A &ldquo;{block._type}&rdquo; block hasn&apos;t been created
      </div>
    ),
    {key: block._key},
  )
}
