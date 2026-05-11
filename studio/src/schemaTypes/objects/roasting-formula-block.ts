import {defineField, defineType} from 'sanity'

export const roastingMaillardWindowBlock = defineType({
  name: 'roastingMaillardWindowBlock',
  title: 'Maillard Window',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'The degradation formula'}),
    defineField({name: 'headingPrefix', title: 'Heading Prefix', type: 'text', rows: 3, initialValue: 'Under industrial composting, our primary material achieves '}),
    defineField({name: 'highlight', title: 'Highlight', type: 'string', initialValue: '90% mineralization within 180 days,'}),
    defineField({name: 'headingSuffix', title: 'Heading Suffix', type: 'text', rows: 3, initialValue: ' satisfying the equation for organic recovery:'}),
    defineField({name: 'equationLeft', title: 'Equation Left', type: 'string', initialValue: 'Cbiopolymer + O2'}),
    defineField({name: 'equationRight', title: 'Equation Right', type: 'string', initialValue: 'CO2 + H2O + Biomass'}),
    defineField({name: 'note', title: 'Note', type: 'string', initialValue: 'Tested per EN 13432, ISO 14855-1, and ASTM D6400. Full LCA available on request.'}),
  ],
  preview: {
    select: {title: 'eyebrow', subtitle: 'highlight'},
    prepare({title, subtitle}) {
      return {title: title || 'Technology Formula Block', subtitle}
    },
  },
})