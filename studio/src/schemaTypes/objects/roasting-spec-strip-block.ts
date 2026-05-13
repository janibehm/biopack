import {defineArrayMember, defineField, defineType} from 'sanity'

export const roastingMetricsStripBlock = defineType({
  name: 'roastingMetricsStripBlock',
  title: 'Roasting Metrics Strip Block',
  type: 'object',
  fields: [
    defineField({
      name: 'specs',
      title: 'Specs',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
            defineField({name: 'value', title: 'Value', type: 'string'}),
            defineField({name: 'suffix', title: 'Suffix', type: 'string'}),
            defineField({name: 'description', title: 'Description', type: 'text', rows: 3}),
          ],
          preview: {
            select: {title: 'eyebrow', subtitle: 'description'},
          },
        }),
      ],
      initialValue: [
        {
          eyebrow: 'Drop temperature',
          value: '208',
          suffix: ' °C',
          description: 'First crack onset target. Logged on every batch, profile by profile.',
        },
        {
          eyebrow: 'Development time',
          value: '22',
          suffix: '%',
          description: 'Ratio of post-first-crack time. Tuned per lot and density.',
        },
        {
          eyebrow: 'Cupping minimum',
          value: '86',
          suffix: '+',
          description: 'SCA score floor on every micro-lot we release into the world.',
        },
        {
          eyebrow: 'Days to brew',
          value: '14',
          suffix: ' d',
          description: 'Average time from roast date to your grinder, anywhere in Europe.',
        },
      ],
    }),
  ],
  preview: {
    select: {title: 'specs.0.eyebrow', subtitle: 'specs.0.description'},
    prepare({title, subtitle}) {
      return {title: 'Roasting Metrics Strip Block', subtitle: [title, subtitle].filter(Boolean).join(' · ')}
    },
  },
})