import {defineArrayMember, defineField, defineType} from 'sanity'

export const originsHarvestTrackerBlock = defineType({
  name: 'originsHarvestTrackerBlock',
  title: 'Origins Harvest Tracker Block',
  type: 'object',
  fields: [
    defineField({
      name: 'labelLeft',
      title: 'Left Label',
      type: 'string',
      initialValue: 'On the roaster · 2026 cycle',
    }),
    defineField({
      name: 'labelRight',
      title: 'Right Label',
      type: 'string',
      initialValue: 'Six lots in rotation',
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
          code: 'R-041',
          title: 'Bright washed lot',
          description:
            'Slow-fermented, sundried on raised beds for fourteen days. Bergamot, jasmine, white peach. Built for filter.',
          stage: 'Cupped',
          stageTone: 'scale',
          progress: 92,
        },
        {
          code: 'R-042',
          title: 'Anaerobic micro-lot',
          description:
            'Ninety-six hours in sealed steel before pulping. Lychee, rose, white grape. Thirty-two kilograms only.',
          stage: 'Released',
          stageTone: 'scale',
          progress: 100,
        },
        {
          code: 'R-043',
          title: 'Classic washed',
          description:
            'Pulped within two hours, fermented seventy-two under shade. Blackcurrant, tomato leaf, brown sugar.',
          stage: 'On bar',
          stageTone: 'pilot',
          progress: 78,
        },
        {
          code: 'R-044',
          title: 'Honey-process',
          description:
            'Mucilage left eighteen hours, dried slow under shade. Brown butter, milk chocolate, fig finish.',
          stage: 'Roasting',
          stageTone: 'pilot',
          progress: 64,
        },
        {
          code: 'R-045',
          title: 'Long-rest washed',
          description:
            'Extended bed-drying with daily turning. Black tea, peach, lemon zest. A clean, quiet cup.',
          stage: 'Profiling',
          stageTone: 'lab',
          progress: 42,
        },
        {
          code: 'R-046',
          title: 'Lactic micro-process',
          description:
            "Low-temperature controlled fermentation. Yoghurt, raspberry jam, cane sugar. Brewer's choice.",
          stage: 'Cupping',
          stageTone: 'lab',
          progress: 30,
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
        title: 'Origins Harvest Tracker Block',
        subtitle: [title, subtitle].filter(Boolean).join(' · '),
      }
    },
  },
})