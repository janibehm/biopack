import {defineField, defineType} from 'sanity'

export const roastingSpecSheetsCtaBlock = defineType({
  name: 'roastingSpecSheetsCtaBlock',
  title: 'Spec Sheets CTA',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: "This week's roasts"}),
    defineField({name: 'heading', title: 'Heading', type: 'text', rows: 3, initialValue: 'Now,\nbrew it.'}),
    defineField({name: 'emphasis', title: 'Emphasis Word', type: 'string', initialValue: 'brew it.' }),
    defineField({name: 'body', title: 'Body', type: 'text', rows: 3, initialValue: 'The curves, the cupping, the long mornings on the drum — it all ends in a bag. *Pick the one that sounds like your cup.*'}),
    defineField({name: 'button', title: 'Button', type: 'button', initialValue: {buttonText: 'Browse the roasts'}}),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrow'},
    prepare({title, subtitle}) {
      return {title: title || 'Technology CTA Block', subtitle}
    },
  },
})