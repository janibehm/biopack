import {defineField, defineType} from 'sanity'

export const originsHeroBlock = defineType({
  name: 'originsHeroBlock',
  title: 'Origins Hero Block',
  type: 'object',
  fields: [
    defineField({
      name: 'eyebrowLeft',
      title: 'Left Eyebrow',
      type: 'string',
      initialValue: '02 / Origins',
    }),
    defineField({
      name: 'eyebrowRight',
      title: 'Right Eyebrow',
      type: 'string',
      initialValue: 'How the cup begins',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
      initialValue: 'Where the\ncup actually\nbegins.',
    }),
    defineField({
      name: 'emphasis',
      title: 'Emphasis Word',
      type: 'string',
      initialValue: 'actually',
    }),
    defineField({
      name: 'subheading',
      title: 'Subheading',
      type: 'text',
      rows: 5,
      initialValue:
        "Long before the roaster, there's the choosing. We taste, weigh, and walk away from far more coffee than we keep — so the lot that lands in the drum is one we already trust. *No anonymous beans, no shortcuts, no fillers.*",
    }),
  ],
  preview: {
    select: {
      title: 'heading',
      subtitle: 'eyebrowLeft',
    },
    prepare({title, subtitle}) {
      return {
        title: 'Origins Hero Block',
        subtitle: title || subtitle,
      }
    },
  },
})