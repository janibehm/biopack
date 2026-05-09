import {defineField, defineType} from 'sanity'

export const contactPageHeroBlock = defineType({
  name: 'contactPageHeroBlock',
  title: 'Contact Page Hero Block',
  type: 'object',
  fields: [
    defineField({name: 'eyebrowLeft', title: 'Left Eyebrow', type: 'string', initialValue: '06 / Contact'}),
    defineField({name: 'eyebrowRight', title: 'Right Eyebrow', type: 'string', initialValue: 'Helsinki / Singapore'}),
    defineField({name: 'heading', title: 'Heading', type: 'text', rows: 3, validation: (Rule) => Rule.required(), initialValue: "Let's build\nsomething better."}),
    defineField({name: 'emphasis', title: 'Emphasis Word', type: 'string', initialValue: 'better.'}),
    defineField({name: 'subheading', title: 'Subheading', type: 'text', rows: 3, initialValue: 'Whether you need a thousand custom mailers or a million food-grade trays, our engineering team is ready to scale with you.'}),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrowLeft'},
    prepare({title, subtitle}) {
      return {title: title || 'Contact Page Hero Block', subtitle}
    },
  },
})