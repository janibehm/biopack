import {defineField, defineType} from 'sanity'

export const aboutPageHeroBlock = defineType({
  name: 'aboutPageHeroBlock',
  title: 'About Page Hero Block',
  type: 'object',
  fields: [
    defineField({name: 'eyebrowLeft', title: 'Left Eyebrow', type: 'string', initialValue: '05 / About'}),
    defineField({name: 'eyebrowRight', title: 'Right Eyebrow', type: 'string', initialValue: 'Founded 2018 / Helsinki'}),
    defineField({name: 'heading', title: 'Heading', type: 'text', rows: 4, validation: (Rule) => Rule.required(), initialValue: 'A bottle that\nacts like a\nbanana peel.'}),
    defineField({name: 'emphasis', title: 'Emphasis Word', type: 'string', initialValue: 'banana peel.'}),
    defineField({name: 'subheading', title: 'Subheading', type: 'text', rows: 4, initialValue: 'Founded by a group of disgruntled material scientists and a very optimistic oceanographer, we started with a simple question. Eight years later, we still think it is the right one.'}),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrowLeft'},
    prepare({title, subtitle}) {
      return {title: title || 'About Page Hero Block', subtitle}
    },
  },
})