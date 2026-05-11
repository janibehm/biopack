import {defineArrayMember, defineField, defineType} from 'sanity'

export const contactDetailsStripBlock = defineType({
  name: 'contactDetailsStripBlock',
  title: 'Contact Details Strip',
  type: 'object',
  fields: [
    defineField({
      name: 'cards',
      title: 'Cards',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
            defineField({name: 'value', title: 'Value', type: 'string'}),
            defineField({name: 'note', title: 'Note', type: 'string'}),
          ],
          preview: {select: {title: 'value', subtitle: 'eyebrow'}},
        }),
      ],
      initialValue: [
        {eyebrow: 'General', value: 'hello@biopack-solutions.com', note: 'Press, partnerships, careers'},
        {eyebrow: 'Technical', value: 'engineering@biopack-solutions.com', note: 'Specs, datasheets, prototyping'},
        {eyebrow: 'Office / HQ', value: '123 Green-Tech Way', note: 'Innovation District / Helsinki'},
        {eyebrow: 'Manufacturing', value: 'Tuas Industrial Park', note: 'Singapore / 40,000 m2'},
      ],
    }),
  ],
  preview: {
    select: {title: 'cards.0.value', subtitle: 'cards.0.eyebrow'},
    prepare({title, subtitle}) {
      return {title: title || 'Contact Strip Block', subtitle}
    },
  },
})