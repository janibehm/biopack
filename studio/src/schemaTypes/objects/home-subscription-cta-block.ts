import {defineField, defineType} from 'sanity'

import {defineMediaFilterField} from '../lib/mediaFilterField'
import {defineVideoField} from '../lib/videoField'

export const homeSubscriptionCtaBlock = defineType({
  name: 'homeSubscriptionCtaBlock',
  title: 'Home Subscription CTA Block',
  type: 'object',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      initialValue: 'Subscribe',
    }),
    defineMediaFilterField(),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
      initialValue: 'Fresh roasts,\non your\nschedule.',
    }),
    defineField({
      name: 'emphasis',
      title: 'Emphasis Word',
      type: 'string',
      initialValue: 'schedule.',
    }),
    defineField({
      name: 'statValue',
      title: 'Stat Value',
      type: 'string',
      initialValue: '7 d',
    }),
    defineField({
      name: 'statLabel',
      title: 'Stat Label',
      type: 'string',
      initialValue: 'roast to door',
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'text',
      rows: 3,
      initialValue:
        "Tell us how you brew and how often you drink. We'll send a roast dialled in for your method — weekly, fortnightly, or monthly — straight from the cupping table to your kitchen. Pause anytime.",
    }),
    defineField({
      name: 'button',
      title: 'Button',
      type: 'button',
      initialValue: {
        buttonText: 'Start a subscription',
      },
    }),
    defineField({
      name: 'image',
      title: 'Panel Image',
      type: 'image',
      options: {
        hotspot: true,
        aiAssist: {
          imageDescriptionField: 'alt',
        },
      },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative text',
          type: 'string',
        }),
      ],
    }),
    defineVideoField(),
  ],
  preview: {
    select: {
      title: 'heading',
      subtitle: 'eyebrow',
    },
    prepare({title, subtitle}) {
      return {
        title: 'Home Subscription CTA Block',
        subtitle: title || subtitle,
      }
    },
  },
})