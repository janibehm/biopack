import {defineField, defineType} from 'sanity'

import {defineMediaFilterField} from '../lib/mediaFilterField'

export const roastingHeroBlock = defineType({
  name: 'roastingHeroBlock',
  title: 'Roasting Hero Block',
  type: 'object',
  fields: [
    defineField({name: 'eyebrowLeft', title: 'Left Eyebrow', type: 'string', initialValue: '03 / Roasting'}),
    defineField({name: 'eyebrowRight', title: 'Right Eyebrow', type: 'string', initialValue: 'Curve · Develop · Cup'}),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
      initialValue: 'The craft of\ndevelopment.',
    }),
    defineField({name: 'emphasis', title: 'Emphasis Word', type: 'string', initialValue: 'development.'}),
    defineField({
      name: 'subheading',
      title: 'Subheading',
      type: 'text',
      rows: 4,
      initialValue:
        "We roast on a 25 kg Loring drum, profile every batch on Cropster, and cup the result against the previous nine before it ships. *Light enough to keep the cup's character* — developed enough to brew without grimacing.",
    }),
    defineMediaFilterField(),
    defineField({
      name: 'image',
      title: 'Background Asset',
      type: 'image',
      options: {
        hotspot: true,
        aiAssist: {
          imageDescriptionField: 'alt',
        },
      },
      fields: [defineField({name: 'alt', title: 'Alternative text', type: 'string'})],
    }),
    defineField({
      name: 'plateLabel',
      title: 'Plate Label (image top-right caption)',
      type: 'string',
      initialValue: 'Plate I · 2024',
    }),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrowLeft', media: 'image'},
    prepare({title, subtitle, media}) {
      return {title: 'Roasting Hero Block', subtitle: title || subtitle, media}
    },
  },
})