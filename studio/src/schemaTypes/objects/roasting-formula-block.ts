import {defineField, defineType} from 'sanity'

export const roastingMaillardWindowBlock = defineType({
  name: 'roastingMaillardWindowBlock',
  title: 'Roasting Maillard Window Block',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'The Maillard window'}),
    defineField({name: 'headingPrefix', title: 'Heading Prefix', type: 'text', rows: 3, initialValue: "A balanced curve hits first crack between 8'30\" and 10', then develops "}),
    defineField({name: 'highlight', title: 'Highlight', type: 'string', initialValue: '18–22% of total roast time'}),
    defineField({name: 'headingSuffix', title: 'Heading Suffix', type: 'text', rows: 3, initialValue: ' to convert sugars without crossing the line:'}),
    defineField({name: 'equationLeft', title: 'Equation Left', type: 'string', initialValue: 'Sucrose + heat'}),
    defineField({name: 'equationRight', title: 'Equation Right', type: 'string', initialValue: 'Melanoidins + CO2 + aroma'}),
    defineField({name: 'note', title: 'Note', type: 'string', initialValue: 'Logged on Cropster IO, calibrated weekly against Q-grader cuppings. Curves on request.'}),
  ],
  preview: {
    select: {title: 'eyebrow', subtitle: 'highlight'},
    prepare({title, subtitle}) {
      return {title: 'Roasting Maillard Window Block', subtitle: [title, subtitle].filter(Boolean).join(' · ')}
    },
  },
})