import {defineField, defineType} from 'sanity'

export const coffeesWholesaleSampleCtaBlock = defineType({
  name: 'coffeesWholesaleSampleCtaBlock',
  title: 'Wholesale Sample CTA',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'Custom blend'}),
    defineField({name: 'heading', title: 'Heading', type: 'text', rows: 3, initialValue: "Got a brew bar\nwe haven't dialled?"}),
    defineField({name: 'emphasis', title: 'Emphasis Word', type: 'string', initialValue: 'dialled?'}),
    defineField({name: 'body', title: 'Body', type: 'text', rows: 3, initialValue: 'Tell us your machine, your water, your menu. Our wholesale team will build a house blend on green you can taste before you commit.'}),
    defineField({name: 'button', title: 'Button', type: 'button', initialValue: {buttonText: 'Request a wholesale sample'}}),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrow'},
    prepare({title, subtitle}) {
      return {title: title || 'Applications CTA Block', subtitle}
    },
  },
})