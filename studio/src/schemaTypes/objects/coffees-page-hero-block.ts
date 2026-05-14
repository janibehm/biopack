import {defineField, defineType} from 'sanity'

import {defineMediaFilterField} from '../lib/mediaFilterField'

export const coffeesHeroBlock = defineType({
  name: 'coffeesHeroBlock',
  title: 'Coffees Hero Block',
  type: 'object',
  fields: [
    defineField({name: 'eyebrowLeft', title: 'Left Eyebrow', type: 'string', initialValue: '04 / Coffees'}),
    defineField({name: 'eyebrowRight', title: 'Right Eyebrow', type: 'string', initialValue: 'A roast for the way you brew'}),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
      initialValue: 'Coffees\nwe pour.',
    }),
    defineField({name: 'emphasis', title: 'Emphasis Word', type: 'string', initialValue: 'we pour.'}),
    defineField({
      name: 'subheading',
      title: 'Subheading',
      type: 'text',
      rows: 4,
      initialValue:
        'From bright washed lots for your V60 to chocolatey espresso blends for the café down the street — every Meridian bag is roasted against a brewing intention. *Browse by ritual below.*',
    }),
    defineMediaFilterField(),
    defineField({
      name: 'image',
      title: 'Hero Image',
      type: 'image',
      options: {
        hotspot: true,
        aiAssist: {imageDescriptionField: 'alt'},
      },
      fields: [
        defineField({name: 'alt', title: 'Alternative text', type: 'string'}),
      ],
    }),
    defineField({
      name: 'plateLabel',
      title: 'Plate Label (image top-right caption)',
      type: 'string',
      initialValue: 'Plate I · 2024',
    }),
    defineField({
      name: 'captionLeft',
      title: 'Image Caption Left',
      type: 'string',
      initialValue: 'Meridian · Specialty Coffee Roasters',
    }),
    defineField({
      name: 'captionRight',
      title: 'Image Caption Right',
      type: 'string',
      initialValue: 'No. 04 · Coffees',
    }),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrowLeft'},
    prepare({title, subtitle}) {
      return {title: 'Coffees Hero Block', subtitle: title || subtitle}
    },
  },
})
