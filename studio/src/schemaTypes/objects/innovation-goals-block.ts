import {defineArrayMember, defineField, defineType} from 'sanity'

export const originsPriceTransparencyBlock = defineType({
  name: 'originsPriceTransparencyBlock',
  title: 'Price Transparency Graph',
  type: 'object',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      initialValue: 'Carbon negative / 2030 target',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      validation: (Rule) => Rule.required(),
      initialValue: 'From neutral, to negative.',
    }),
    defineField({
      name: 'subheading',
      title: 'Subheading',
      type: 'text',
      rows: 4,
      initialValue:
        'We are optimizing our supply chain to move from carbon-neutral to carbon-negative. By utilizing agricultural waste streams as our primary feedstock, we turn trash into high-value technical materials.',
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
        {year: '2022', width: '62%', value: '+1.84 kgCO2e/kg', tone: 'positive'},
        {year: '2024', width: '24%', value: '+0.71 kgCO2e/kg', tone: 'positive'},
        {year: '2026', width: '1%', value: '+/-0.00 kgCO2e/kg / neutral', tone: 'zero'},
        {year: '2028', width: '30%', value: '-0.92 kgCO2e/kg / target', tone: 'negative'},
        {year: '2030', width: '60%', value: '-1.80 kgCO2e/kg / negative', tone: 'negative'},
      ],
    }),
    defineField({
      name: 'button',
      title: 'Button',
      type: 'button',
      initialValue: {
        buttonText: 'Download 2026 Climate Impact Report',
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
        title: title || 'Innovation Goals Block',
        subtitle,
      }
    },
  },
})