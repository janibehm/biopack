import {defineArrayMember, defineField, defineType} from 'sanity'

export const aboutPrinciplesGridBlock = defineType({
  name: 'aboutPrinciplesGridBlock',
  title: 'Principles Grid',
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
        {number: 'I.', heading: 'Our why - the mission.', body: 'We did not start BioPack to make better boxes; we started it to solve a systemic failure. The world produces over 400 million tonnes of plastic waste yearly. We exist to prove that economic growth and ecological health are not mutually exclusive. We are scientists, designers, and activists working under one roof.'},
        {number: 'II.', heading: 'Radical transparency.', body: 'In an industry rife with greenwashing, we choose radical honesty. We disclose our entire supply chain - from where we source our starch to the energy mix of our production facilities. If we have not perfected a material yet, we tell you. Trust is the only currency that matters in the green economy.'},
        {number: 'III.', heading: 'Our global expert network.', body: 'Our team is not just in a lab; we are on the ground. With R&D hubs in Helsinki and manufacturing partners in Southeast Asia, we combine global scientific expertise with local supply chain knowledge. This allows us to scale bio-solutions at the speed the climate crisis requires.'},
        {number: 'IV.', heading: 'Community & advocacy.', body: 'We do not just sell packaging; we influence policy. BioPack actively consults with governments on circular economy legislation and compostable infrastructure. When you partner with us, you are supporting a team that is actively lobbying for a world where plastic waste is a relic of history.'},
      ],
    }),
  ],
  preview: {
    select: {title: 'pillars.0.heading', subtitle: 'pillars.0.number'},
    prepare({title, subtitle}) {
      return {title: title || 'About Pillars Block', subtitle}
    },
  },
})