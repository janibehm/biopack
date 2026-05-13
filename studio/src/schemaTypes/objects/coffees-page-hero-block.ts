import {defineField, defineType} from 'sanity'

export const coffeesHeroBlock = defineType({
  name: 'coffeesHeroBlock',
  title: 'Coffees Hero Block',
  type: 'object',
  fields: [
    defineField({name: 'eyebrowLeft', title: 'Left Eyebrow', type: 'string', initialValue: '04 / Coffees'}),
    defineField({name: 'eyebrowRight', title: 'Right Eyebrow', type: 'string', initialValue: 'A roast for the way you brew'}),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
      initialValue: 'Coffees\nwe pour.',
    }),
    defineField({name: 'emphasis', title: 'Emphasis Word', type: 'string', initialValue: 'we pour.'}),
    defineField({
      name: 'subheading',
      title: 'Subheading',
      type: 'text',
      rows: 4,
      initialValue:
        'From bright washed lots for your V60 to chocolatey espresso blends for the café down the street — every Meridian bag is roasted against a brewing intention. *Browse by ritual below.*',
    }),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrowLeft'},
    prepare({title, subtitle}) {
      return {title: 'Coffees Hero Block', subtitle: title || subtitle}
    },
  },
})