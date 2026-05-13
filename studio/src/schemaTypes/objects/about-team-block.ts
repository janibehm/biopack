import {defineArrayMember, defineField, defineType} from 'sanity'

import {defineMediaFilterField} from '../lib/mediaFilterField'
import {defineVideoField} from '../lib/videoField'

export const aboutRoasteryTeamBlock = defineType({
  name: 'aboutRoasteryTeamBlock',
  title: 'About Roastery Team Block',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'The roastery'}),
    defineField({name: 'heading', title: 'Heading', type: 'text', rows: 3, initialValue: 'The bench,\nthe drum, the bowls.'}),
    defineField({name: 'emphasis', title: 'Emphasis Word', type: 'string', initialValue: 'the bowls.'}),
    defineMediaFilterField(),
    defineField({
      name: 'members',
      title: 'Members',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'label', title: 'Visual Label', type: 'string'}),
            defineField({name: 'name', title: 'Name', type: 'string'}),
            defineField({name: 'role', title: 'Role', type: 'string'}),
            defineField({
              name: 'image',
              title: 'Portrait Image',
              type: 'image',
              options: {
                hotspot: true,
                aiAssist: {
                  imageDescriptionField: 'alt',
                },
              },
              fields: [
            defineVideoField(),
                defineField({
                  name: 'alt',
                  title: 'Alternative text',
                  type: 'string',
                }),
              ],
            }),
            defineField({name: 'tone', title: 'Tone', type: 'string', options: {list: [{title: 'Leaf', value: 'leaf'}, {title: 'Pulp', value: 'pulp'}, {title: 'Fiber', value: 'fiber'}, {title: 'Atmos', value: 'atmos'}]}}),
          ],
          preview: {select: {title: 'name', subtitle: 'role', media: 'image'}},
        }),
      ],
      initialValue: [
        {label: 'The greens', name: 'The greens', role: 'Cherries picked, washed, sundried, rested before they ever land in a drum.', tone: 'leaf'},
        {label: 'The drum', name: 'The drum', role: '25 kg Loring · every batch profiled, every curve archived for next harvest.', tone: 'pulp'},
        {label: 'The bench', name: 'The cupping bar', role: 'Five bowls, blind, every roast. The cup decides what ships.', tone: 'fiber'},
        {label: 'The bag', name: 'The bag', role: 'Rested seven days, sealed with a recipe card, dated on the seam.', tone: 'atmos'},
      ],
    }),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrow'},
    prepare({title, subtitle}) {
      return {title: 'About Roastery Team Block', subtitle: title || subtitle}
    },
  },
})