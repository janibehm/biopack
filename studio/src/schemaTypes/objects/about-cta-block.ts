import {defineField, defineType} from 'sanity'

export const aboutCuppingCtaBlock = defineType({
  name: 'aboutCuppingCtaBlock',
  title: 'Cupping CTA',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'Meet the team'}),
    defineField({name: 'heading', title: 'Heading', type: 'text', rows: 3, initialValue: 'Want to talk\nshop with us?'}),
    defineField({name: 'emphasis', title: 'Emphasis Word', type: 'string', initialValue: 'talk'}),
    defineField({name: 'body', title: 'Body', type: 'text', rows: 3, initialValue: 'Our leadership team takes 30 minutes a week for material conversations. Book one.'}),
    defineField({name: 'button', title: 'Button', type: 'button', initialValue: {buttonText: 'Meet our leadership team'}}),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrow'},
    prepare({title, subtitle}) {
      return {title: title || 'About CTA Block', subtitle}
    },
  },
})