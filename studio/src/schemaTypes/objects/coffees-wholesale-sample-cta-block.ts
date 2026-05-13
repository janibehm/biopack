import {defineField, defineType} from 'sanity'

import {defineMediaFilterField} from '../lib/mediaFilterField'
import {defineVideoField} from '../lib/videoField'

export const coffeesWholesaleSampleCtaBlock = defineType({
  name: 'coffeesWholesaleSampleCtaBlock',
  title: 'Coffees Wholesale Sample CTA Block',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'Custom blend'}),
    defineMediaFilterField(),
    defineField({name: 'heading', title: 'Heading', type: 'text', rows: 3, initialValue: "Got a brew bar\nwe haven't dialled?"}),
    defineField({name: 'emphasis', title: 'Emphasis Word', type: 'string', initialValue: 'dialled?'}),
    defineField({name: 'body', title: 'Body', type: 'text', rows: 3, initialValue: 'Tell us your machine, your water, your menu. Our wholesale team will build a house blend on green you can taste before you commit.'}),
    defineField({name: 'button', title: 'Button', type: 'button', initialValue: {buttonText: 'Request a wholesale sample'}}),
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
    select: {title: 'heading', subtitle: 'eyebrow'},
    prepare({title, subtitle}) {
      return {title: 'Coffees Wholesale Sample CTA Block', subtitle: title || subtitle}
    },
  },
})