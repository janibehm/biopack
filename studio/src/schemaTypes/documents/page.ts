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
        {type: 'aboutPageHeroBlock'},
        {type: 'aboutMissionBlock'},
        {type: 'aboutPillarsBlock'},
        {type: 'aboutNumbersBlock'},
        {type: 'aboutTeamBlock'},
        {type: 'aboutTimelineBlock'},
        {type: 'aboutCtaBlock'},
        {type: 'contactPageHeroBlock'},
        {type: 'contactStripBlock'},
        {type: 'contactFormBlock'},
        {type: 'contactFaqBlock'},
        {type: 'applicationsPageHeroBlock'},
        {type: 'applicationsIndustryBlock'},
        {type: 'applicationsCatalogueBlock'},
        {type: 'applicationsCtaBlock'},
        {type: 'homeHeroBlock'},
        {type: 'innovationPageHeroBlock'},
        {type: 'innovationPipelineBlock'},
        {type: 'innovationClimateBlock'},
        {type: 'innovationGoalsBlock'},
        {type: 'technologyPageHeroBlock'},
        {type: 'technologySpecStripBlock'},
        {type: 'technologyCompareBlock'},
        {type: 'technologyFormulaBlock'},
        {type: 'technologyDetailBlock'},
        {type: 'technologyCtaBlock'},
        {type: 'problemLoopBlock'},
        {type: 'applicationsGlanceBlock'},
        {type: 'scienceStatsBlock'},
        {type: 'transitionCtaBlock'},
      ],
    }),
  ],
})
