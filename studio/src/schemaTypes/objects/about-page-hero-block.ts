import {defineField, defineType} from 'sanity'

export const aboutHeroBlock = defineType({
  name: 'aboutHeroBlock',
  title: 'About Hero Block',
  type: 'object',
  fields: [
    defineField({name: 'eyebrowLeft', title: 'Left Eyebrow', type: 'string', initialValue: '05 / About'}),
    defineField({name: 'eyebrowRight', title: 'Right Eyebrow', type: 'string', initialValue: 'Roastery · cupping bar'}),
    defineField({name: 'heading', title: 'Heading', type: 'text', rows: 4, validation: (Rule) => Rule.required(), initialValue: 'Coffee, treated\nlike the\ncrop it is.'}),
    defineField({name: 'emphasis', title: 'Emphasis Word', type: 'string', initialValue: 'crop it is.'}),
    defineField({name: 'subheading', title: 'Subheading', type: 'text', rows: 4, initialValue: "We started with one stubborn idea: that a great cup begins long before the brew. *Cherries picked at peak ripeness, processed with patience, paid for fairly, roasted with intent.* Eight years in, we're still cupping with it."}),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrowLeft'},
    prepare({title, subtitle}) {
      return {title: 'About Hero Block', subtitle: title || subtitle}
    },
  },
})