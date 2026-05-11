import {defineField, defineType} from 'sanity'

export const homeSubscriptionCtaBlock = defineType({
  name: 'homeSubscriptionCtaBlock',
  title: 'Subscription CTA',
  type: 'object',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      initialValue: '05 / Transition',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
      initialValue: 'Ready to transition\nto a circular\neconomy?',
    }),
    defineField({
      name: 'emphasis',
      title: 'Emphasis Word',
      type: 'string',
      initialValue: 'circular',
    }),
    defineField({
      name: 'statValue',
      title: 'Stat Value',
      type: 'string',
      initialValue: '500+',
    }),
    defineField({
      name: 'statLabel',
      title: 'Stat Label',
      type: 'string',
      initialValue: 'brands',
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'text',
      rows: 3,
      initialValue:
        'Join the brands that have eliminated single-use plastic from their logistics.',
    }),
    defineField({
      name: 'button',
      title: 'Button',
      type: 'button',
      initialValue: {
        buttonText: 'Talk to a material expert',
      },
    }),
  ],
  preview: {
    select: {
      title: 'heading',
      subtitle: 'eyebrow',
    },
    prepare({title, subtitle}) {
      return {
        title: title || 'Transition CTA Block',
        subtitle,
      }
    },
  },
})