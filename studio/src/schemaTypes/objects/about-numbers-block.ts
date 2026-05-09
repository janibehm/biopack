import {defineArrayMember, defineField, defineType} from 'sanity'

export const aboutNumbersBlock = defineType({
  name: 'aboutNumbersBlock',
  title: 'About Numbers Block',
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
        {value: '500', suffix: '+', label: 'Brands shipping with BioPack materials'},
        {value: '42', suffix: '', label: 'Active material certifications worldwide'},
        {value: '2840', suffix: ' t', label: 'Petroleum plastic eliminated, 2025 alone'},
        {value: '2018', suffix: '', label: 'Founded / Helsinki, Finland'},
      ],
    }),
  ],
  preview: {
    select: {title: 'stats.0.value', subtitle: 'stats.0.label'},
    prepare({title, subtitle}) {
      return {title: title || 'About Numbers Block', subtitle}
    },
  },
})