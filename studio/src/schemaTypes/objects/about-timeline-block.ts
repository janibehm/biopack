import {defineArrayMember, defineField, defineType} from 'sanity'

export const aboutGrowthTimelineBlock = defineType({
  name: 'aboutGrowthTimelineBlock',
  title: 'About Growth Timeline Block',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'Trajectory'}),
    defineField({name: 'heading', title: 'Heading', type: 'text', rows: 3, initialValue: 'From a kettle\nto a roastery.'}),
    defineField({name: 'emphasis', title: 'Emphasis Word', type: 'string', initialValue: 'roastery.'}),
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
        {year: '2018', title: 'A back-room sample roaster.', body: 'One kilo at a time, one stubborn opinion about light roasts, one kettle and a small set of cups.', dotTone: 'default'},
        {year: '2020', title: 'The first direct contract.', body: 'A washed micro-lot becomes the flagship. The first subscription box ships, with a recipe card folded inside.', dotTone: 'default'},
        {year: '2022', title: 'Full curve archive.', body: 'Every batch logged on Cropster. The cupping bar opens to the public on Fridays.', dotTone: 'default'},
        {year: '2024', title: 'Loring 25 kg installed.', body: 'A bigger drum, a longer cool-down, the same patience. 100+ wholesale cafés on the menu.', dotTone: 'default'},
        {year: '2026', title: 'Five-year green contracts.', body: 'Long contracts at the wet mill. Carbon neutral on the roastery floor. A second drum, gently used.', dotTone: 'active'},
        {year: '2030', title: 'The standing brief.', body: '5× C-market paid at the wet mill, on every lot we release. The mission, ongoing.', dotTone: 'future'},
      ],
    }),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrow'},
    prepare({title, subtitle}) {
      return {title: 'About Growth Timeline Block', subtitle: title || subtitle}
    },
  },
})