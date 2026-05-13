import {defineField, defineType} from 'sanity'

import {defineMediaFilterField} from '../lib/mediaFilterField'
import {defineVideoField} from '../lib/videoField'

export const roastingSpecSheetsCtaBlock = defineType({
  name: 'roastingSpecSheetsCtaBlock',
  title: 'Roasting Spec Sheets CTA Block',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: "This week's roasts"}),
    defineMediaFilterField(),
    defineField({name: 'heading', title: 'Heading', type: 'text', rows: 3, initialValue: 'Now,\nbrew it.'}),
    defineField({name: 'emphasis', title: 'Emphasis Word', type: 'string', initialValue: 'brew it.' }),
    defineField({name: 'body', title: 'Body', type: 'text', rows: 3, initialValue: 'The curves, the cupping, the long mornings on the drum — it all ends in a bag. *Pick the one that sounds like your cup.*'}),
    defineField({name: 'button', title: 'Button', type: 'button', initialValue: {buttonText: 'Browse the roasts'}}),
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
      return {title: 'Roasting Spec Sheets CTA Block', subtitle: title || subtitle}
    },
  },
})