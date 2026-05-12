import {defineArrayMember, defineField, defineType} from 'sanity'

import {defineVideoField} from '../lib/videoField'

export const roastingProcessCardsBlock = defineType({
  name: 'roastingProcessCardsBlock',
  title: 'Roasting Process Cards',
  type: 'object',
  fields: [
    defineField({
      name: 'cards',
      title: 'Detail Cards',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'number', title: 'Number', type: 'string'}),
            defineField({name: 'heading', title: 'Heading', type: 'text', rows: 3}),
            defineField({name: 'body', title: 'Body', type: 'text', rows: 6}),
            defineField({name: 'label', title: 'Visual Label', type: 'string'}),
            defineField({name: 'corner', title: 'Corner Code', type: 'string'}),
            defineField({
              name: 'image',
              title: 'Card Image',
              type: 'image',
              options: {
                hotspot: true,
                aiAssist: {
                  imageDescriptionField: 'alt',
                },
              },
              fields: [
                defineField({
                  name: 'alt',
                  title: 'Alternative text',
                  type: 'string',
                }),
              ],
            }),
            defineVideoField(),
            defineField({name: 'tone', title: 'Tone', type: 'string', options: {list: [{title: 'Leaf', value: 'leaf'}, {title: 'Pulp', value: 'pulp'}, {title: 'Fiber', value: 'fiber'}, {title: 'Atmos', value: 'atmos'}]}}),
            defineField({name: 'size', title: 'Visual Size', type: 'string', options: {list: [{title: 'Default', value: 'default'}, {title: 'Tall', value: 'tall'}, {title: 'Wide', value: 'wide'}]}}),
            defineField({name: 'reverse', title: 'Reverse Layout', type: 'boolean'}),
          ],
          preview: {select: {title: 'heading', subtitle: 'number', media: 'image'}},
        }),
      ],
      initialValue: [
        {number: 'I.', heading: 'Molecular architecture\n(PHA & cellulose).', body: 'Our tech is rooted in the precision of *Polyhydroxyalkanoates*. Unlike greenwashed plastics that are oil-based polymers with additives, our materials are synthesized by bacteria through fermentation. At the molecular level, these polymers are recognized by nature as food, which is why they disappear so effectively.', label: 'PHA chain / C-O-C-(CH2)n', corner: 'N I', tone: 'leaf', size: 'tall', reverse: false},
        {number: 'II.', heading: 'Advanced\nbarrier coatings.', body: 'The Achilles heel of biopackaging has always been moisture and oxygen permeation. We have solved this through *Nano-Cellulose Crystalline (NCC)* coatings - microscopic layers that create a tortuous path for gas molecules, ensuring your product stays fresh while the packaging remains 100% plastic-free.', label: 'NCC layer / <200 nm', corner: 'N II', tone: 'pulp', size: 'wide', reverse: true},
        {number: 'III.', heading: 'Drop-in\ncompatibility.', body: 'Innovation is useless if it is too expensive to implement. Our resins and films are engineered for *drop-in compatibility* - running on existing injection molding and blown-film machinery with minimal calibration. You do not need to buy new factory equipment to save the planet.', label: 'Compatible / 92% existing lines', corner: 'N III', tone: 'fiber', size: 'default', reverse: false},
        {number: 'IV.', heading: 'Rigorous Life\nCycle Assessment.', body: 'We do not guess; we measure. Every material we produce undergoes a full LCA, measuring everything from *cradle to grave*. We track Global Warming Potential and Water Scarcity Footprint to ensure that our solution is quantifiably better than the alternative.', label: 'LCA / cradle -> grave', corner: 'N IV', tone: 'atmos', size: 'wide', reverse: true},
      ],
    }),
  ],
  preview: {
    select: {title: 'cards.0.heading', subtitle: 'cards.0.number'},
    prepare({title, subtitle}) {
      return {title: title || 'Technology Detail Block', subtitle}
    },
  },
})