import {defineArrayMember, defineField, defineType} from 'sanity'

export const homeValueLoopBlock = defineType({
  name: 'homeValueLoopBlock',
  title: 'Home Value Loop Block',
  type: 'object',
  fields: [
    defineField({
      name: 'sectionLabel',
      title: 'Primary Section Label',
      type: 'string',
      initialValue: '02 / Craft',
    }),
    defineField({
      name: 'sectionLabelSecondary',
      title: 'Secondary Section Label',
      type: 'string',
      initialValue: 'The Roast',
    }),
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      initialValue: 'How we roast',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required(),
      initialValue: 'From green bean\nto the cup\nin your hand.',
    }),
    defineField({
      name: 'emphasis',
      title: 'Emphasis Phrase',
      type: 'string',
      initialValue: 'cup\nin your hand.',
    }),
    defineField({
      name: 'lede',
      title: 'Lead Text',
      type: 'text',
      rows: 3,
      initialValue:
        "We pick the greens we believe in, build a profile for each one, taste every roast, and send it on while it's still talking back.",
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'text',
      rows: 4,
      initialValue:
        "It sounds straightforward, and it should be — but most coffee skips at least half of those steps. We don't, because the difference between a fine cup and one you remember lives in exactly that work. We'd rather charge for the craft than fake it.",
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
        {number: '01', label: 'Greens we trust'},
        {number: '02', label: 'Profile, dialled in'},
        {number: '03', label: 'Tasted, every batch'},
        {number: '04', label: 'Shipped while fresh'},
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
        title: 'Home Value Loop Block',
        subtitle: title || subtitle,
      }
    },
  },
})