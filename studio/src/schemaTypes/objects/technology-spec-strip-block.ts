import {defineArrayMember, defineField, defineType} from 'sanity'

export const technologySpecStripBlock = defineType({
  name: 'technologySpecStripBlock',
  title: 'Technology Spec Strip Block',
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
          eyebrow: 'Thermal stability',
          value: '110',
          suffix: ' °C',
          description: 'Withstands processing and storage temperatures without warping.',
        },
        {
          eyebrow: 'Mineralization',
          value: '90',
          suffix: '%',
          description: 'Within 180 days under ASTM D6400 industrial composting.',
        },
        {
          eyebrow: 'Bio-content',
          value: '100',
          suffix: '%',
          description: 'Renewable feedstock. Zero fossil-derived monomers.',
        },
        {
          eyebrow: 'Tensile strength',
          value: '42',
          suffix: ' MPa',
          description: 'Comparable to LDPE in equivalent film thickness.',
        },
      ],
    }),
  ],
  preview: {
    select: {title: 'specs.0.eyebrow', subtitle: 'specs.0.description'},
    prepare({title, subtitle}) {
      return {title: title || 'Technology Spec Strip Block', subtitle}
    },
  },
})