import {defineArrayMember, defineField, defineType} from 'sanity'

export const aboutGrowthTimelineBlock = defineType({
  name: 'aboutGrowthTimelineBlock',
  title: 'Growth Timeline',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'Trajectory'}),
    defineField({name: 'heading', title: 'Heading', type: 'text', rows: 3, initialValue: 'From a question\nto a catalogue.'}),
    defineField({name: 'emphasis', title: 'Emphasis Word', type: 'string', initialValue: 'catalogue.'}),
    defineField({
      name: 'events',
      title: 'Events',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'year', title: 'Year', type: 'string'}),
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({name: 'body', title: 'Body', type: 'text', rows: 3}),
            defineField({name: 'dotTone', title: 'Dot Tone', type: 'string', options: {list: [{title: 'Default', value: 'default'}, {title: 'Active', value: 'active'}, {title: 'Future', value: 'future'}]}}),
          ],
          preview: {select: {title: 'year', subtitle: 'title'}},
        }),
      ],
      initialValue: [
        {year: '2018', title: 'Founded in Helsinki.', body: 'A garage, four scientists, one oceanographer, and a very stubborn pitch deck.', dotTone: 'default'},
        {year: '2020', title: 'First TUV Home Compost certification.', body: 'PHA-04 becomes our flagship. First commercial pilot ships at scale.', dotTone: 'default'},
        {year: '2022', title: 'NCC barrier coatings published.', body: 'Peer-reviewed in *Nature Sustainability*; opens food-contact applications.', dotTone: 'default'},
        {year: '2024', title: 'Singapore factory online.', body: '40,000 m2 production. Drop-in compatible with existing tooling.', dotTone: 'default'},
        {year: '2026', title: '500 brands; carbon neutral.', body: 'Crossing into carbon-negative ops by Q4. Molecular recycling pilot live.', dotTone: 'active'},
        {year: '2040', title: 'The mission.', body: 'Render single-use petroleum packaging obsolete.', dotTone: 'future'},
      ],
    }),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrow'},
    prepare({title, subtitle}) {
      return {title: title || 'About Timeline Block', subtitle}
    },
  },
})