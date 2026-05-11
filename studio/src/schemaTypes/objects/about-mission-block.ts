import {defineField, defineType} from 'sanity'

export const aboutMissionStatementBlock = defineType({
  name: 'aboutMissionStatementBlock',
  title: 'Mission Statement',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'Mission'}),
    defineField({name: 'heading', title: 'Heading', type: 'text', rows: 4, validation: (Rule) => Rule.required(), initialValue: 'To render petroleum-based\nsingle-use packaging\nobsolete by 2040.'}),
    defineField({name: 'emphasis', title: 'Emphasis Word', type: 'string', initialValue: 'obsolete by 2040.'}),
    defineField({name: 'body', title: 'Body', type: 'text', rows: 5, initialValue: 'We believe that the convenience of modern life should not be a debt charged to the next generation. We combine rigorous scientific inquiry with a commitment to *radical transparency* in the supply chain - and we do not ship anything we would not compost in our own backyard.'}),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrow'},
    prepare({title, subtitle}) {
      return {title: title || 'About Mission Block', subtitle}
    },
  },
})