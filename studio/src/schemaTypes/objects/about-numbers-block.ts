import {defineArrayMember, defineField, defineType} from 'sanity'

export const aboutStatsBlock = defineType({
  name: 'aboutStatsBlock',
  title: 'About Stats Block',
  type: 'object',
  fields: [
    defineField({
      name: 'stats',
      title: 'Stats',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'value', title: 'Value', type: 'string'}),
            defineField({name: 'suffix', title: 'Suffix', type: 'string'}),
            defineField({name: 'label', title: 'Label', type: 'string'}),
          ],
          preview: {select: {title: 'value', subtitle: 'label'}},
        }),
      ],
      initialValue: [
        {value: '4200', suffix: '+', label: 'Kitchens and cafés pouring our roasts each week'},
        {value: '5', suffix: ':1', label: 'Lots cupped for every one we release'},
        {value: '312', suffix: '%', label: 'Average premium paid above C-market on every lot'},
        {value: '2018', suffix: '', label: 'Roasting since'},
      ],
    }),
  ],
  preview: {
    select: {title: 'stats.0.value', subtitle: 'stats.0.label'},
    prepare({title, subtitle}) {
      return {title: 'About Stats Block', subtitle: [title, subtitle].filter(Boolean).join(' · ')}
    },
  },
})