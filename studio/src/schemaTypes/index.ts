import {page} from './documents/page'
import {post} from './documents/post'
import {person} from './documents/person'
import {settings} from './singletons/settings'
import {link} from './objects/link'
import {blockContent} from './objects/blockContent'
import {blockContentTextOnly} from './objects/blockContentTextOnly'
import {aboutCtaBlock} from './objects/about-cta-block'
import {aboutMissionBlock} from './objects/about-mission-block'
import {aboutNumbersBlock} from './objects/about-numbers-block'
import {aboutPageHeroBlock} from './objects/about-page-hero-block'
import {aboutPillarsBlock} from './objects/about-pillars-block'
import {aboutTeamBlock} from './objects/about-team-block'
import {aboutTimelineBlock} from './objects/about-timeline-block'
import {contactFaqBlock} from './objects/contact-faq-block'
import {contactFormBlock} from './objects/contact-form-block'
import {contactPageHeroBlock} from './objects/contact-page-hero-block'
import {contactStripBlock} from './objects/contact-strip-block'
import button from './objects/button'
import {applicationsCatalogueBlock} from './objects/applications-catalogue-block'
import {applicationsCtaBlock} from './objects/applications-cta-block'
import {applicationsGlanceBlock} from './objects/applications-glance-block'
import {applicationsIndustryBlock} from './objects/applications-industry-block'
import {applicationsPageHeroBlock} from './objects/applications-page-hero-block'
import {hero} from './objects/hero'
import {homeHeroBlock} from './objects/home-hero-block'
import {innovationClimateBlock} from './objects/innovation-climate-block'
import {innovationGoalsBlock} from './objects/innovation-goals-block'
import {innovationPageHeroBlock} from './objects/innovation-page-hero-block'
import {innovationPipelineBlock} from './objects/innovation-pipeline-block'
import {problemLoopBlock} from './objects/problem-loop-block'
import {scienceStatsBlock} from './objects/science-stats-block'
import {technologyCompareBlock} from './objects/technology-compare-block'
import {technologyCtaBlock} from './objects/technology-cta-block'
import {technologyDetailBlock} from './objects/technology-detail-block'
import {technologyFormulaBlock} from './objects/technology-formula-block'
import {technologyPageHeroBlock} from './objects/technology-page-hero-block'
import {technologySpecStripBlock} from './objects/technology-spec-strip-block'
import {transitionCtaBlock} from './objects/transition-cta-block'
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
  aboutPageHeroBlock,
  aboutMissionBlock,
  aboutPillarsBlock,
  aboutNumbersBlock,
  aboutTeamBlock,
  aboutTimelineBlock,
  aboutCtaBlock,
  contactPageHeroBlock,
  contactStripBlock,
  contactFormBlock,
  contactFaqBlock,
  button,
  blockContent,
  blockContentTextOnly,
  link,
  hero,
  callToAction,
  applicationsPageHeroBlock,
  applicationsIndustryBlock,
  applicationsCatalogueBlock,
  applicationsCtaBlock,
  homeHeroBlock,
  innovationPageHeroBlock,
  innovationPipelineBlock,
  innovationClimateBlock,
  innovationGoalsBlock,
  problemLoopBlock,
  applicationsGlanceBlock,
  scienceStatsBlock,
  technologyPageHeroBlock,
  technologySpecStripBlock,
  technologyCompareBlock,
  technologyFormulaBlock,
  technologyDetailBlock,
  technologyCtaBlock,
  transitionCtaBlock,
  // Add your custom block schemas here
]
