import {defineField, defineType} from 'sanity'

export const innovationPageHeroBlock = defineType({
  name: 'innovationPageHeroBlock',
  title: 'Innovation Page Hero Block',
  type: 'object',
  fields: [
    defineField({
      name: 'eyebrowLeft',
      title: 'Left Eyebrow',
      type: 'string',
      initialValue: '02 / Innovation',
    }),
    defineField({
      name: 'eyebrowRight',
      title: 'Right Eyebrow',
      type: 'string',
      initialValue: 'R&D / Bio-Lab',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
      initialValue: 'Combatting\nclimate\nchange.',
    }),
    defineField({
      name: 'emphasis',
      title: 'Emphasis Word',
      type: 'string',
      initialValue: 'climate',
    }),
    defineField({
      name: 'subheading',
      title: 'Subheading',
      type: 'text',
      rows: 5,
      initialValue:
        'Innovation is not a department; it is our DNA. Our Bio-Lab is currently focused on the next generation of barrier coatings - moving beyond simple substitution and toward *active packaging* that can extend shelf-life through natural antimicrobial properties.',
    }),
  ],
  preview: {
    select: {
      title: 'heading',
      subtitle: 'eyebrowLeft',
    },
    prepare({title, subtitle}) {
      return {
        title: title || 'Innovation Page Hero Block',
        subtitle,
      }
    },
  },
})