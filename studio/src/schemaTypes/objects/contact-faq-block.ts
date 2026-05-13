import {defineArrayMember, defineField, defineType} from 'sanity'

export const contactFaqAccordionBlock = defineType({
  name: 'contactFaqAccordionBlock',
  title: 'Contact FAQ Accordion Block',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'FAQ'}),
    defineField({name: 'heading', title: 'Heading', type: 'text', rows: 2, initialValue: 'Common questions.'}),
    defineField({
      name: 'items',
      title: 'Items',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'question', title: 'Question', type: 'string'}),
            defineField({name: 'answer', title: 'Answer', type: 'text', rows: 4}),
          ],
          preview: {select: {title: 'question'}},
        }),
      ],
      initialValue: [
        {question: 'How fast can you prototype a custom material?', answer: 'Most prototypes take 2-4 weeks from initial spec to physical sample. Complex molded pulp or barrier-coated formats may extend to 6 weeks. We share lab data with you weekly during development.'},
        {question: 'Do your materials run on existing factory tooling?', answer: 'Yes - our PHA resins and films are engineered for drop-in compatibility with standard injection molding and blown-film equipment. Most customers report less than 5% calibration time on their existing lines.'},
        {question: 'What certifications do you hold?', answer: 'TUV Home Compost (OK-HC-7-F-1119), ASTM D6400, EN 13432 (CIC), USP Class VI for medical-grade, FDA 21 CFR for food-contact, and ISO 14001 environmental management. We disclose every certificate on request.'},
        {question: 'Are your materials really microplastic-free?', answer: 'Yes. We test every material formulation against ecotoxicity protocols on seven indicator species. No fragmentation residue is detected after the prescribed compost cycle. We publish the test methodology with each LCA.'},
        {question: 'What is your minimum order quantity?', answer: 'MOQs vary by material and form factor. Films start at 5,000 m2. Molded pulp starts at 10,000 units. Custom resins start at 1 tonne. We can ship sample kits in single-unit quantities.'},
        {question: 'How does pricing compare to petroleum plastics?', answer: 'At parity volumes, we price 5-25% above commodity LDPE and PP. Most customers offset this through marketing premium, recycled-content tax credits in the EU, and reduced waste disposal costs. We can model TCO with you.'},
      ],
    }),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrow'},
    prepare({title, subtitle}) {
      return {title: 'Contact FAQ Accordion Block', subtitle: title || subtitle}
    },
  },
})