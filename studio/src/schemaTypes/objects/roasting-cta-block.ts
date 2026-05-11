import {defineField, defineType} from 'sanity'

export const roastingSpecSheetsCtaBlock = defineType({
  name: 'roastingSpecSheetsCtaBlock',
  title: 'Spec Sheets CTA',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'Technical data sheets'}),
    defineField({name: 'heading', title: 'Heading', type: 'text', rows: 3, initialValue: 'Need the\nnumbers?'}),
    defineField({name: 'emphasis', title: 'Emphasis Word', type: 'string', initialValue: 'numbers?' }),
    defineField({name: 'body', title: 'Body', type: 'text', rows: 3, initialValue: 'Download full TDS for every material in the BioPack catalogue - mechanical, thermal, barrier, and end-of-life specifications.'}),
    defineField({name: 'button', title: 'Button', type: 'button', initialValue: {buttonText: 'Explore technical data sheets'}}),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrow'},
    prepare({title, subtitle}) {
      return {title: title || 'Technology CTA Block', subtitle}
    },
  },
})