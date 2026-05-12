import {defineArrayMember, defineField, defineType} from 'sanity'

import {defineVideoField} from '../lib/videoField'

export const originsStoryCardsBlock = defineType({
  name: 'originsStoryCardsBlock',
  title: 'Origin Story Cards',
  type: 'object',
  fields: [
    defineField({
      name: 'cards',
      title: 'Climate Cards',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'number', title: 'Number', type: 'string'}),
            defineField({name: 'heading', title: 'Heading', type: 'text', rows: 3}),
            defineField({name: 'body', title: 'Body', type: 'text', rows: 6}),
            defineField({name: 'label', title: 'Material Label', type: 'string'}),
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
            defineField({
              name: 'tone',
              title: 'Visual Tone',
              type: 'string',
              options: {
                list: [
                  {title: 'Leaf', value: 'leaf'},
                  {title: 'Pulp', value: 'pulp'},
                  {title: 'Fiber', value: 'fiber'},
                  {title: 'Atmos', value: 'atmos'},
                ],
              },
            }),
            defineField({name: 'reverse', title: 'Reverse Layout', type: 'boolean'}),
          ],
          preview: {
            select: {
              title: 'heading',
              subtitle: 'number',
              media: 'image',
            },
          },
        }),
      ],
      initialValue: [
        {
          number: 'I.',
          heading: 'Carbon sequestration\nat the source.',
          body:
            'Unlike petroleum-based plastics that pull *ancient carbon* from the ground and release it into our atmosphere, our innovation begins with renewable biomass. We utilize agricultural by-products - corn husks, sugarcane bagasse, and seaweed - that capture CO2 during their growth phase. By turning these into packaging, we effectively *lock away* carbon in a functional form.',
          label: 'CO2 -> biomass -> polymer',
          corner: 'N I',
          tone: 'leaf',
          reverse: false,
        },
        {
          number: 'II.',
          heading: 'Banishing\nthe methane ghost.',
          body:
            'Traditional plastics sit in landfills for centuries, and even *degradable* plastics can release methane in anaerobic environments. Our materials are engineered for aerobic decomposition - when processed in industrial or home composting they return to the earth as nutrient-rich humus, skipping the methane-heavy decay cycle and supporting regenerative agriculture.',
          label: 'Aerobic decomposition / 180 d',
          corner: 'N II',
          tone: 'pulp',
          reverse: true,
        },
        {
          number: 'III.',
          heading: 'Scope 3\nemissions reduction.',
          body:
            'For most companies, the biggest carbon hurdle is their supply chain - Scope 3. Our innovation focus is on *low-energy manufacturing*. By optimizing polymer synthesis to require lower processing temperatures than traditional PE or PP, we reduce the embodied energy of every unit produced, helping your brand hit its Net Zero targets faster.',
          label: '-42% embodied energy',
          corner: 'N III',
          tone: 'fiber',
          reverse: false,
        },
        {
          number: 'IV.',
          heading: 'The waste-to-\nresource loop.',
          body:
            'We are currently piloting a *Molecular Recycling* initiative. This allows our biopolymers to be broken down into their original monomers and rebuilt without losing material quality. It is not just recycling; it is an infinite loop that eliminates the need for virgin feedstock and minimizes the carbon cost of extraction.',
          label: 'Infinity molecular loop',
          corner: 'N IV',
          tone: 'atmos',
          reverse: true,
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'cards.0.heading',
      subtitle: 'cards.0.number',
    },
    prepare({title, subtitle}) {
      return {
        title: title || 'Innovation Climate Block',
        subtitle,
      }
    },
  },
})