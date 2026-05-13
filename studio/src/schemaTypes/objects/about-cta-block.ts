import {defineField, defineType} from 'sanity'

import {defineMediaFilterField} from '../lib/mediaFilterField'
import {defineVideoField} from '../lib/videoField'

export const aboutCuppingCtaBlock = defineType({
  name: 'aboutCuppingCtaBlock',
  title: 'About Cupping CTA Block',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'Visit the cupping bar'}),
    defineMediaFilterField(),
    defineField({name: 'heading', title: 'Heading', type: 'text', rows: 3, initialValue: 'Want to taste\nwhat we taste?'}),
    defineField({name: 'emphasis', title: 'Emphasis Word', type: 'string', initialValue: 'what we taste?'}),
    defineField({name: 'body', title: 'Body', type: 'text', rows: 3, initialValue: 'Free public cupping every Friday at 10 AM. *Five bowls, five lots, no charge.* Pull up a stool.'}),
    defineField({name: 'button', title: 'Button', type: 'button', initialValue: {buttonText: 'Reserve a cupping seat'}}),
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
      return {title: 'About Cupping CTA Block', subtitle: title || subtitle}
    },
  },
})