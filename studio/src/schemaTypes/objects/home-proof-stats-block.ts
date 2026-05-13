import {defineArrayMember, defineField, defineType} from 'sanity'

export const homeProofStatsBlock = defineType({
  name: 'homeProofStatsBlock',
  title: 'Home Proof Stats Block',
  type: 'object',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      initialValue: 'By the numbers',
    }),
    defineField({
      name: 'lede',
      title: 'Lead Text',
      type: 'text',
      rows: 4,
      initialValue:
        'A small roastery, run with the rigour of a much bigger one — and the patience of a much smaller one.',
    }),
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
            defineField({name: 'label', title: 'Label', type: 'text', rows: 3}),
          ],
          preview: {
            select: {
              title: 'value',
              subtitle: 'label',
            },
          },
        }),
      ],
      initialValue: [
        {
          value: '86',
          suffix: '+',
          label: 'Minimum cupping score on every roast we release',
        },
        {
          value: '38',
          suffix: '',
          label: 'Roast profiles refined and logged this year',
        },
        {
          value: '7',
          suffix: ' d',
          label: 'From roast day to your kitchen — every order',
        },
        {
          value: '8',
          suffix: ' yrs',
          label: 'Refining recipes, dialling roasts, sharing what we found',
        },
      ],
    }),
    defineField({
      name: 'certifications',
      title: 'Certifications',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({name: 'detail', title: 'Detail', type: 'string'}),
          ],
          preview: {
            select: {
              title: 'title',
              subtitle: 'detail',
            },
          },
        }),
      ],
      initialValue: [
        {title: 'Roasted weekly', detail: 'Tuesdays'},
        {title: 'SCA member roastery', detail: 'active'},
        {title: 'Q-grader on staff', detail: '×3'},
        {title: 'Tasted before release', detail: 'every batch'},
        {title: 'Compostable bags', detail: 'TÜV-OK'},
        {title: 'Profile transparency', detail: 'per roast'},
      ],
    }),
  ],
  preview: {
    select: {
      title: 'lede',
      subtitle: 'eyebrow',
    },
    prepare({title, subtitle}) {
      return {
<<<<<<< HEAD
        title: title || 'Proof Stats Block',
        subtitle,
=======
        title: 'Home Proof Stats Block',
        subtitle: title || subtitle,
>>>>>>> 3915dd2fe952021ff24a565c00c0098d4386295c
      }
    },
  },
})