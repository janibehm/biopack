import {defineArrayMember, defineField, defineType} from 'sanity'

export const originsPriceTransparencyBlock = defineType({
  name: 'originsPriceTransparencyBlock',
  title: 'Origins Price Transparency Block',
  type: 'object',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      initialValue: 'Lot pricing · 2026',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      validation: (Rule) => Rule.required(),
      initialValue: 'What we paid, what they kept.',
    }),
    defineField({
      name: 'subheading',
      title: 'Subheading',
      type: 'text',
      rows: 4,
      initialValue:
        'The C-market sets the global price for arabica. We pay multiples above it, on every lot, every harvest. The bars below show what each release earned in USD per pound of green — paid directly, in advance, before a single bean hit the roaster.',
    }),
    defineField({
      name: 'rows',
      title: 'Graph Rows',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'year', title: 'Year', type: 'string'}),
            defineField({name: 'width', title: 'Bar Width', type: 'string'}),
            defineField({name: 'value', title: 'Value Label', type: 'string'}),
            defineField({
              name: 'tone',
              title: 'Tone',
              type: 'string',
              options: {
                list: [
                  {title: 'Positive', value: 'positive'},
                  {title: 'Zero', value: 'zero'},
                  {title: 'Negative', value: 'negative'},
                ],
              },
            }),
          ],
          preview: {
            select: {
              title: 'year',
              subtitle: 'value',
            },
          },
        }),
      ],
      initialValue: [
        {year: 'C-market', width: '14%', value: '$1.85 / lb · global commodity', tone: 'positive'},
        {year: 'Lot R-041', width: '62%', value: '$8.90 / lb · 4.8× C-market', tone: 'negative'},
        {year: 'Lot R-042', width: '84%', value: '$12.40 / lb · 6.7× C-market', tone: 'negative'},
        {year: 'Lot R-043', width: '48%', value: '$7.10 / lb · 3.8× C-market', tone: 'negative'},
        {year: 'Lot R-044', width: '36%', value: '$5.40 / lb · 2.9× C-market', tone: 'negative'},
      ],
    }),
    defineField({
      name: 'button',
      title: 'Button',
      type: 'button',
      initialValue: {
        buttonText: 'Download the 2026 pricing report',
      },
    }),
  ],
  preview: {
    select: {
      title: 'heading',
      subtitle: 'eyebrow',
    },
    prepare({title, subtitle}) {
      return {
        title: 'Origins Price Transparency Block',
        subtitle: title || subtitle,
      }
    },
  },
})