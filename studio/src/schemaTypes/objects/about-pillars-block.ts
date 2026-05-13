import {defineArrayMember, defineField, defineType} from 'sanity'

export const aboutPrinciplesGridBlock = defineType({
  name: 'aboutPrinciplesGridBlock',
  title: 'About Principles Grid Block',
  type: 'object',
  fields: [
    defineField({
      name: 'pillars',
      title: 'Pillars',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'number', title: 'Number', type: 'string'}),
            defineField({name: 'heading', title: 'Heading', type: 'string'}),
            defineField({name: 'body', title: 'Body', type: 'text', rows: 5}),
          ],
          preview: {select: {title: 'heading', subtitle: 'number'}},
        }),
      ],
      initialValue: [
        {number: 'I.', heading: 'Why we roast — the cup.', body: "We didn't open this roastery to compete with the chain on the corner. We opened it to prove that real specialty coffee — bright, traceable, fairly paid for — can live on a kitchen counter, not just behind a barista bar. *The cup is the only brief.*"},
        {number: 'II.', heading: 'Radical transparency.', body: "Specialty coffee has a transparency problem. We publish what was paid at the wet mill, the export differential, the landed green cost, and the retail bag price for every lot. *If a margin would embarrass us, it's a margin we shouldn't have.* Trust is the only currency at this altitude."},
        {number: 'III.', heading: 'Slow, on purpose.', body: '​Coffee is a slow crop. It blooms once, ripens unevenly, ferments overnight, dries in weeks. *We refuse to rush what a year of weather has just finished.* The drum runs gently. The cup is cupped before it ships. Patience is the most undervalued ingredient in this business.'},
        {number: 'IV.', heading: 'The cup, taught.', body: "We don't only sell beans — we teach how to brew them. Every wholesale bag ships with the recipe we'd brew it on. Every subscription includes a printed dial-in card. *The bar to a great cup at home is information* — and information should never cost extra."},
      ],
    }),
  ],
  preview: {
    select: {title: 'pillars.0.heading', subtitle: 'pillars.0.number'},
    prepare({title, subtitle}) {
      return {title: 'About Principles Grid Block', subtitle: [subtitle, title].filter(Boolean).join(' · ')}
    },
  },
})