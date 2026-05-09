import {defineArrayMember, defineField, defineType} from 'sanity'

export const innovationPipelineBlock = defineType({
  name: 'innovationPipelineBlock',
  title: 'Innovation Pipeline Block',
  type: 'object',
  fields: [
    defineField({
      name: 'labelLeft',
      title: 'Left Label',
      type: 'string',
      initialValue: 'R&D Pipeline / Q2 / 2026',
    }),
    defineField({
      name: 'labelRight',
      title: 'Right Label',
      type: 'string',
      initialValue: 'Six active programs',
    }),
    defineField({
      name: 'programs',
      title: 'Programs',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'code', title: 'Code', type: 'string'}),
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({name: 'description', title: 'Description', type: 'text', rows: 3}),
            defineField({name: 'stage', title: 'Stage Label', type: 'string'}),
            defineField({
              name: 'stageTone',
              title: 'Stage Tone',
              type: 'string',
              options: {
                list: [
                  {title: 'Lab', value: 'lab'},
                  {title: 'Pilot', value: 'pilot'},
                  {title: 'Scale', value: 'scale'},
                ],
              },
            }),
            defineField({name: 'progress', title: 'Progress %', type: 'number'}),
          ],
          preview: {
            select: {
              title: 'title',
              subtitle: 'code',
            },
          },
        }),
      ],
      initialValue: [
        {
          code: 'P-01',
          title: 'Active barrier coatings',
          description: 'Antimicrobial nano-cellulose layers that extend produce shelf-life by 3 to 7 days.',
          stage: 'Pilot',
          stageTone: 'pilot',
          progress: 78,
        },
        {
          code: 'P-02',
          title: 'Seaweed bio-foam',
          description: 'High-density protective foam for electronics, replacing EPS.',
          stage: 'Lab',
          stageTone: 'lab',
          progress: 54,
        },
        {
          code: 'P-03',
          title: 'Molecular recycling loop',
          description: 'De-polymerizing PHA back to monomer without quality loss.',
          stage: 'Pilot',
          stageTone: 'pilot',
          progress: 62,
        },
        {
          code: 'P-04',
          title: 'Carbon-negative feedstock',
          description: 'Agricultural waste-stream sourcing pipeline for net-negative CO2.',
          stage: 'Scale',
          stageTone: 'scale',
          progress: 91,
        },
        {
          code: 'P-05',
          title: 'Compostable blister packs',
          description: 'USP Class VI medical-grade material for pharma secondary packaging.',
          stage: 'Lab',
          stageTone: 'lab',
          progress: 38,
        },
        {
          code: 'P-06',
          title: 'Drop-in PE replacement',
          description: 'Bio-resin running on existing blown-film machinery without recalibration.',
          stage: 'Scale',
          stageTone: 'scale',
          progress: 84,
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'labelLeft',
      subtitle: 'labelRight',
    },
    prepare({title, subtitle}) {
      return {
        title: title || 'Innovation Pipeline Block',
        subtitle,
      }
    },
  },
})