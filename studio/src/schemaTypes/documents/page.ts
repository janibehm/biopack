import {defineField, defineType} from 'sanity'
import {DocumentIcon} from '@sanity/icons'

/**
 * Page schema. Define and edit the fields for the 'page' content type.
 * Learn more: https://www.sanity.io/docs/studio/schema-types
 */

export const page = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      validation: (Rule) => Rule.required(),
      options: {
        source: 'name',
        maxLength: 96,
      },
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
    }),
    defineField({
      name: 'subheading',
      title: 'Subheading',
      type: 'string',
    }),
    defineField({
      name: 'pageBuilder',
      title: 'Page builder',
      type: 'array',
      of: [
        {type: 'hero'},
        {type: 'callToAction'},
        {type: 'aboutHeroBlock'},
        {type: 'aboutMissionStatementBlock'},
        {type: 'aboutPrinciplesGridBlock'},
        {type: 'aboutStatsBlock'},
        {type: 'aboutRoasteryTeamBlock'},
        {type: 'aboutGrowthTimelineBlock'},
        {type: 'aboutCuppingCtaBlock'},
        {type: 'pageBottomCtaBlock'},
        {type: 'contactHeroBlock'},
        {type: 'contactDetailsStripBlock'},
        {type: 'contactInquiryFormBlock'},
        {type: 'contactFaqAccordionBlock'},
        {type: 'coffeesHeroBlock'},
        {type: 'coffeesCategoriesBlock'},
        {type: 'coffeesBeanCatalogueBlock'},
        {type: 'coffeesWholesaleSampleCtaBlock'},
        {type: 'homeHeroBlock'},
        {type: 'homeSubscriptionCtaBlock'},
        {type: 'originsHeroBlock'},
        {type: 'originsHarvestTrackerBlock'},
        {type: 'originsStoryCardsBlock'},
        {type: 'originsPriceTransparencyBlock'},
        {type: 'roastingHeroBlock'},
        {type: 'roastingMetricsStripBlock'},
        {type: 'roastingComparisonToolBlock'},
        {type: 'roastingMaillardWindowBlock'},
        {type: 'roastingProcessCardsBlock'},
        {type: 'roastingSpecSheetsCtaBlock'},
        {type: 'homeValueLoopBlock'},
        {type: 'homeReleaseCardsBlock'},
        {type: 'homeProofStatsBlock'},
      ],
    }),
  ],
})
