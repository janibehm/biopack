import React from 'react'

import AboutCtaBlock from '@/app/blocks/about-cta-block'
import AboutMissionBlock from '@/app/blocks/about-mission-block'
import AboutNumbersBlock from '@/app/blocks/about-numbers-block'
import AboutPageHeroBlock from '@/app/blocks/about-page-hero-block'
import AboutPillarsBlock from '@/app/blocks/about-pillars-block'
import AboutTeamBlock from '@/app/blocks/about-team-block'
import AboutTimelineBlock from '@/app/blocks/about-timeline-block'
import ContactFaqBlock from '@/app/blocks/contact-faq-block'
import ContactFormBlock from '@/app/blocks/contact-form-block'
import ContactPageHeroBlock from '@/app/blocks/contact-page-hero-block'
import ContactStripBlock from '@/app/blocks/contact-strip-block'
import ApplicationsGlanceBlock from '@/app/blocks/applications-glance-block'
import ApplicationsCatalogueBlock from '@/app/blocks/applications-catalogue-block'
import ApplicationsCtaBlock from '@/app/blocks/applications-cta-block'
import ApplicationsIndustryBlock from '@/app/blocks/applications-industry-block'
import ApplicationsPageHeroBlock from '@/app/blocks/applications-page-hero-block'
import HomeHeroBlock from '@/app/blocks/home-hero-block'
import InnovationClimateBlock from '@/app/blocks/innovation-climate-block'
import InnovationGoalsBlock from '@/app/blocks/innovation-goals-block'
import InnovationPageHeroBlock from '@/app/blocks/innovation-page-hero-block'
import InnovationPipelineBlock from '@/app/blocks/innovation-pipeline-block'
import ProblemLoopBlock from '@/app/blocks/problem-loop-block'
import ScienceStatsBlock from '@/app/blocks/science-stats-block'
import TechnologyCompareBlock from '@/app/blocks/technology-compare-block'
import TechnologyCtaBlock from '@/app/blocks/technology-cta-block'
import TechnologyDetailBlock from '@/app/blocks/technology-detail-block'
import TechnologyFormulaBlock from '@/app/blocks/technology-formula-block'
import TechnologyPageHeroBlock from '@/app/blocks/technology-page-hero-block'
import TechnologySpecStripBlock from '@/app/blocks/technology-spec-strip-block'
import TransitionCtaBlock from '@/app/blocks/transition-cta-block'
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
  aboutCtaBlock: AboutCtaBlock,
  aboutMissionBlock: AboutMissionBlock,
  aboutNumbersBlock: AboutNumbersBlock,
  aboutPageHeroBlock: AboutPageHeroBlock,
  aboutPillarsBlock: AboutPillarsBlock,
  aboutTeamBlock: AboutTeamBlock,
  aboutTimelineBlock: AboutTimelineBlock,
  contactFaqBlock: ContactFaqBlock,
  contactFormBlock: ContactFormBlock,
  contactPageHeroBlock: ContactPageHeroBlock,
  contactStripBlock: ContactStripBlock,
  applicationsCatalogueBlock: ApplicationsCatalogueBlock,
  applicationsCtaBlock: ApplicationsCtaBlock,
  applicationsGlanceBlock: ApplicationsGlanceBlock,
  applicationsIndustryBlock: ApplicationsIndustryBlock,
  applicationsPageHeroBlock: ApplicationsPageHeroBlock,
  homeHeroBlock: HomeHeroBlock,
  innovationClimateBlock: InnovationClimateBlock,
  innovationGoalsBlock: InnovationGoalsBlock,
  innovationPageHeroBlock: InnovationPageHeroBlock,
  innovationPipelineBlock: InnovationPipelineBlock,
  problemLoopBlock: ProblemLoopBlock,
  scienceStatsBlock: ScienceStatsBlock,
  technologyCompareBlock: TechnologyCompareBlock,
  technologyCtaBlock: TechnologyCtaBlock,
  technologyDetailBlock: TechnologyDetailBlock,
  technologyFormulaBlock: TechnologyFormulaBlock,
  technologyPageHeroBlock: TechnologyPageHeroBlock,
  technologySpecStripBlock: TechnologySpecStripBlock,
  transitionCtaBlock: TransitionCtaBlock,
} as BlocksType

/**
 * Used by the <PageBuilder>, this component renders a the component that matches the block type.
 */
export default function BlockRenderer({block, index, pageId, pageType}: BlockProps) {
  // Block does exist
  if (typeof Blocks[block._type] !== 'undefined') {
    return (
      <div
        key={block._key}
        data-sanity={dataAttr({
          id: pageId,
          type: pageType,
          path: `pageBuilder[_key=="${block._key}"]`,
        }).toString()}
      >
        {React.createElement(Blocks[block._type], {
          key: block._key,
          block: block,
          index: index,
          pageId: pageId,
          pageType: pageType,
        })}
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
