import {defineField, defineType} from 'sanity'

export const roastingHeroBlock = defineType({
  name: 'roastingHeroBlock',
  title: 'Roasting Hero Block',
  type: 'object',
  fields: [
    defineField({name: 'eyebrowLeft', title: 'Left Eyebrow', type: 'string', initialValue: '03 / Roasting'}),
    defineField({name: 'eyebrowRight', title: 'Right Eyebrow', type: 'string', initialValue: 'Curve · Develop · Cup'}),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
      initialValue: 'The craft of\ndevelopment.',
    }),
    defineField({name: 'emphasis', title: 'Emphasis Word', type: 'string', initialValue: 'development.'}),
    defineField({
      name: 'subheading',
      title: 'Subheading',
      type: 'text',
      rows: 4,
      initialValue:
        "We roast on a 25 kg Loring drum, profile every batch on Cropster, and cup the result against the previous nine before it ships. *Light enough to keep the cup's character* — developed enough to brew without grimacing.",
    }),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrowLeft'},
    prepare({title, subtitle}) {
      return {title: 'Roasting Hero Block', subtitle: title || subtitle}
    },
  },
})