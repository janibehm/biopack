import {defineArrayMember, defineField, defineType} from 'sanity'

import {defineVideoField} from '../lib/videoField'

export const aboutRoasteryTeamBlock = defineType({
  name: 'aboutRoasteryTeamBlock',
  title: 'Roastery Team',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'Leadership'}),
    defineField({name: 'heading', title: 'Heading', type: 'text', rows: 3, initialValue: 'Scientists, designers,\nactivists.'}),
    defineField({name: 'emphasis', title: 'Emphasis Word', type: 'string', initialValue: 'activists.'}),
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
        {label: 'Portrait', name: 'Dr. Aino Virtanen', role: 'Chief Scientist / PHA synthesis', tone: 'leaf'},
        {label: 'Portrait', name: 'Mateo Ferreira', role: 'Co-founder / Oceanographer', tone: 'pulp'},
        {label: 'Portrait', name: 'Kenji Hara', role: 'Head of Manufacturing / Singapore', tone: 'fiber'},
        {label: 'Portrait', name: 'Lena Korhonen', role: 'Director of Policy & Advocacy', tone: 'atmos'},
      ],
    }),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrow'},
    prepare({title, subtitle}) {
      return {title: title || 'About Team Block', subtitle}
    },
  },
})