import {defineArrayMember, defineField, defineType} from 'sanity'

export const contactDetailsStripBlock = defineType({
  name: 'contactDetailsStripBlock',
  title: 'Contact Details Strip Block',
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
        {eyebrow: 'First cup', value: 'Weigh the beans', note: 'Eyeballing is a romance, not a method.'},
        {eyebrow: 'Second cup', value: 'Grind right before', note: 'Aroma escapes in minutes, not hours.'},
        {eyebrow: 'Third cup', value: 'Pour off the boil', note: 'Rest the kettle thirty seconds \u2014 let the steam settle.'},
        {eyebrow: 'Fourth cup', value: 'Drink it warm', note: "Cold notes lie. Warm notes don't."},
      ],
    }),
  ],
  preview: {
    select: {title: 'cards.0.value', subtitle: 'cards.0.eyebrow'},
    prepare({title, subtitle}) {
      return {title: 'Contact Details Strip Block', subtitle: [subtitle, title].filter(Boolean).join(' · ')}
    },
  },
})