import {page} from './documents/page'
import {post} from './documents/post'
import {person} from './documents/person'
import {settings} from './singletons/settings'
import {link} from './objects/link'
import {blockContent} from './objects/blockContent'
import {blockContentTextOnly} from './objects/blockContentTextOnly'
import {aboutCuppingCtaBlock} from './objects/about-cta-block'
import {aboutMissionStatementBlock} from './objects/about-mission-block'
import {aboutStatsBlock} from './objects/about-numbers-block'
import {aboutHeroBlock} from './objects/about-page-hero-block'
import {aboutPrinciplesGridBlock} from './objects/about-pillars-block'
import {aboutRoasteryTeamBlock} from './objects/about-team-block'
import {aboutGrowthTimelineBlock} from './objects/about-timeline-block'
import {contactFaqAccordionBlock} from './objects/contact-faq-block'
import {contactInquiryFormBlock} from './objects/contact-form-block'
import {contactHeroBlock} from './objects/contact-page-hero-block'
import {contactDetailsStripBlock} from './objects/contact-strip-block'
import button from './objects/button'
import {coffeesBeanCatalogueBlock} from './objects/coffees-bean-catalogue-block'
import {coffeesWholesaleSampleCtaBlock} from './objects/coffees-wholesale-sample-cta-block'
import {homeReleaseCardsBlock} from './objects/home-release-cards-block'
import {coffeesCategoriesBlock} from './objects/coffees-categories-block'
import {coffeesHeroBlock} from './objects/coffees-page-hero-block'
import {hero} from './objects/hero'
import {homeHeroBlock} from './objects/home-hero-block'
import {originsStoryCardsBlock} from './objects/origins-story-cards-block'
import {originsPriceTransparencyBlock} from './objects/origins-price-transparency-block'
import {originsHeroBlock} from './objects/origins-page-hero-block'
import {originsHarvestTrackerBlock} from './objects/origins-harvest-tracker-block'
import {homeValueLoopBlock} from './objects/home-value-loop-block'
import {homeProofStatsBlock} from './objects/home-proof-stats-block'
import {roastingComparisonToolBlock} from './objects/roasting-compare-block'
import {roastingSpecSheetsCtaBlock} from './objects/roasting-cta-block'
import {roastingProcessCardsBlock} from './objects/roasting-detail-block'
import {roastingMaillardWindowBlock} from './objects/roasting-formula-block'
import {roastingHeroBlock} from './objects/roasting-page-hero-block'
import {roastingMetricsStripBlock} from './objects/roasting-spec-strip-block'
import {homeSubscriptionCtaBlock} from './objects/home-subscription-cta-block'
import {pageBottomCtaBlock} from './objects/page-bottom-cta-block'
import {callToAction} from './objects/callToAction'

// Export an array of all the schema types
// https://www.sanity.io/docs/studio/schema-types

export const schemaTypes = [
  // Singletons
  settings,
  // Documents
  page,
  post,
  person,
  // Objects
  aboutHeroBlock,
  aboutMissionStatementBlock,
  aboutPrinciplesGridBlock,
  aboutStatsBlock,
  aboutRoasteryTeamBlock,
  aboutGrowthTimelineBlock,
  aboutCuppingCtaBlock,
  contactHeroBlock,
  contactDetailsStripBlock,
  contactInquiryFormBlock,
  contactFaqAccordionBlock,
  button,
  blockContent,
  blockContentTextOnly,
  link,
  hero,
  callToAction,
  coffeesHeroBlock,
  coffeesCategoriesBlock,
  coffeesBeanCatalogueBlock,
  coffeesWholesaleSampleCtaBlock,
  homeHeroBlock,
  originsHeroBlock,
  originsHarvestTrackerBlock,
  originsStoryCardsBlock,
  originsPriceTransparencyBlock,
  homeValueLoopBlock,
  homeReleaseCardsBlock,
  homeProofStatsBlock,
  pageBottomCtaBlock,
  roastingHeroBlock,
  roastingMetricsStripBlock,
  roastingComparisonToolBlock,
  roastingMaillardWindowBlock,
  roastingProcessCardsBlock,
  roastingSpecSheetsCtaBlock,
  homeSubscriptionCtaBlock,
  // Add your custom block schemas here
]
