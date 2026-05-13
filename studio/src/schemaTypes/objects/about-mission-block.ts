import {defineField, defineType} from 'sanity'

export const aboutMissionStatementBlock = defineType({
  name: 'aboutMissionStatementBlock',
  title: 'About Mission Statement Block',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'Why we do it'}),
    defineField({name: 'heading', title: 'Heading', type: 'text', rows: 4, validation: (Rule) => Rule.required(), initialValue: 'A fair-priced,\ntraceable, brilliant cup\non every bench.'}),
    defineField({name: 'emphasis', title: 'Emphasis Word', type: 'string', initialValue: 'on every bench.'}),
    defineField({name: 'body', title: 'Body', type: 'text', rows: 5, initialValue: 'We believe a great cup of coffee starts with a fair price at the wet mill and ends with a recipe you can actually follow at home. *Rigorous green selection, radical transparency on price, and a roast that respects what the cherry already did* — nothing on the menu goes out without earning its place at our own kitchen table.'}),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrow'},
    prepare({title, subtitle}) {
      return {title: 'About Mission Statement Block', subtitle: title || subtitle}
    },
  },
})