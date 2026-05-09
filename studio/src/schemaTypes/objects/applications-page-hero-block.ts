import {defineField, defineType} from 'sanity'

export const applicationsPageHeroBlock = defineType({
  name: 'applicationsPageHeroBlock',
  title: 'Applications Page Hero Block',
  type: 'object',
  fields: [
    defineField({name: 'eyebrowLeft', title: 'Left Eyebrow', type: 'string', initialValue: '04 / Applications'}),
    defineField({name: 'eyebrowRight', title: 'Right Eyebrow', type: 'string', initialValue: 'Performance / Real World'}),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
      initialValue: 'Industries\nwe serve.',
    }),
    defineField({name: 'emphasis', title: 'Emphasis Word', type: 'string', initialValue: 'we serve.'}),
    defineField({
      name: 'subheading',
      title: 'Subheading',
      type: 'text',
      rows: 4,
      initialValue:
        'From breathable films for organic produce to high-density bio-foams for fragile hardware - every BioPack material is engineered against a real-world load case. Browse by industry below.',
    }),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrowLeft'},
    prepare({title, subtitle}) {
      return {title: title || 'Applications Page Hero Block', subtitle}
    },
  },
})