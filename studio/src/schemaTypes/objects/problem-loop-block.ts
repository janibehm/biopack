import {defineArrayMember, defineField, defineType} from 'sanity'

export const problemLoopBlock = defineType({
  name: 'problemLoopBlock',
  title: 'Problem Loop Block',
  type: 'object',
  fields: [
    defineField({
      name: 'sectionLabel',
      title: 'Primary Section Label',
      type: 'string',
      initialValue: '02 / Premise',
    }),
    defineField({
      name: 'sectionLabelSecondary',
      title: 'Secondary Section Label',
      type: 'string',
      initialValue: 'The Loop',
    }),
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      initialValue: 'A simple question',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required(),
      initialValue: 'Nature does not\nhave a waste\nproblem. Why\nshould your brand?',
    }),
    defineField({
      name: 'emphasis',
      title: 'Emphasis Phrase',
      type: 'string',
      initialValue: 'Why\nshould your brand?',
    }),
    defineField({
      name: 'lede',
      title: 'Lead Text',
      type: 'text',
      rows: 3,
      initialValue:
        "Traditional plastics take 500 years to break down; your customers' patience takes about five seconds.",
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'text',
      rows: 4,
      initialValue:
        'We close the loop by replacing petroleum-based polymers with renewable, home-compostable alternatives that maintain the structural integrity your supply chain demands.',
    }),
    defineField({
      name: 'steps',
      title: 'Loop Steps',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'number', title: 'Number', type: 'string'}),
            defineField({name: 'label', title: 'Label', type: 'string'}),
          ],
          preview: {
            select: {
              title: 'number',
              subtitle: 'label',
            },
          },
        }),
      ],
      initialValue: [
        {number: '01', label: 'Biomass feedstock'},
        {number: '02', label: 'Bio-polymer synthesis'},
        {number: '03', label: 'Functional packaging'},
        {number: '04', label: 'Aerobic composting'},
      ],
    }),
  ],
  preview: {
    select: {
      title: 'heading',
      subtitle: 'sectionLabel',
    },
    prepare({title, subtitle}) {
      return {
        title: title || 'Problem Loop Block',
        subtitle,
      }
    },
  },
})