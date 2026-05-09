import {defineField, defineType} from 'sanity'

export const technologyPageHeroBlock = defineType({
  name: 'technologyPageHeroBlock',
  title: 'Technology Page Hero Block',
  type: 'object',
  fields: [
    defineField({name: 'eyebrowLeft', title: 'Left Eyebrow', type: 'string', initialValue: '03 / Technology'}),
    defineField({name: 'eyebrowRight', title: 'Right Eyebrow', type: 'string', initialValue: 'Material Science / The Breakdown'}),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
      initialValue: 'The science of\nsustainability.',
    }),
    defineField({name: 'emphasis', title: 'Emphasis Word', type: 'string', initialValue: 'sustainability.'}),
    defineField({
      name: 'subheading',
      title: 'Subheading',
      type: 'text',
      rows: 4,
      initialValue:
        'We specialize in the synthesis of advanced biopolymers - primarily Polyhydroxyalkanoates (PHA) and tailored Fiber-Matrix Composites - engineered to meet or exceed the performance specifications of conventional plastics.',
    }),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrowLeft'},
    prepare({title, subtitle}) {
      return {title: title || 'Technology Page Hero Block', subtitle}
    },
  },
})