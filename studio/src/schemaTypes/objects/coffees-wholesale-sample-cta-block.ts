import {defineField, defineType} from 'sanity'

export const coffeesWholesaleSampleCtaBlock = defineType({
  name: 'coffeesWholesaleSampleCtaBlock',
  title: 'Wholesale Sample CTA',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'Custom prototype'}),
    defineField({name: 'heading', title: 'Heading', type: 'text', rows: 3, initialValue: 'Got a load case\nthat we have not solved?'}),
    defineField({name: 'emphasis', title: 'Emphasis Word', type: 'string', initialValue: 'solved?'}),
    defineField({name: 'body', title: 'Body', type: 'text', rows: 3, initialValue: 'Tell us what you are shipping. Our engineering team will spec a bio-equivalent - and prototype it on existing tooling.'}),
    defineField({name: 'button', title: 'Button', type: 'button', initialValue: {buttonText: 'Request a custom prototype'}}),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrow'},
    prepare({title, subtitle}) {
      return {title: title || 'Applications CTA Block', subtitle}
    },
  },
})