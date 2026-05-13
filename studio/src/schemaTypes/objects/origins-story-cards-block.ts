import {defineArrayMember, defineField, defineType} from 'sanity'

import {defineMediaFilterField} from '../lib/mediaFilterField'
import {defineVideoField} from '../lib/videoField'

export const originsStoryCardsBlock = defineType({
  name: 'originsStoryCardsBlock',
  title: 'Origins Story Cards Block',
  type: 'object',
  fields: [
    defineMediaFilterField(),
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
          heading: 'The lots we\nwalk away from.',
          body:
            "For every coffee we ship, we cup five we don't. We taste blind, mark scores, send the ones that don't clear our line back where they came from. The bar is *high enough that a beautiful lot can still fail it* — and the result is a menu that's smaller, slower, and more deliberate than it could be.",
          label: 'Five rejected for every one kept',
          corner: 'N° I',
          tone: 'leaf',
          reverse: false,
        },
        {
          number: 'II.',
          heading: 'Why we wait\nfor fermentation.',
          body:
            "Some of the lots we love spend ninety-six hours in sealed tanks before they ever see a pulping screen. It's a discipline most operations can't justify — the windows are tight, the variables stacked, the spoilage real. We wait, because what comes out tastes *nothing like the coffee you expect.*",
          label: 'Up to 96 h sealed ferment',
          corner: 'N° II',
          tone: 'pulp',
          reverse: true,
        },
        {
          number: 'III.',
          heading: 'Slow drying,\nslower decisions.',
          body:
            "Raised beds, shade, fourteen days of turning by hand. We buy from producers who *measure in weeks where others measure in hours.* The cup that arrives has depth you can't shortcut — sweetness that holds through the cool-down, a finish that doesn't fade by the third sip.",
          label: '14 d shade-dry · turned by hand',
          corner: 'N° III',
          tone: 'fiber',
          reverse: false,
        },
        {
          number: 'IV.',
          heading: 'The same hands,\nyear after year.',
          body:
            "We come back. Same producers, same lots, same long conversations about what changed this harvest and what didn't. We pay above market, in advance, with the price published. *Long relationships make better coffee* — and they're the only kind worth keeping.",
          label: 'Eight-year average partnership',
          corner: 'N° IV',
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
        title: 'Origins Story Cards Block',
        subtitle: [subtitle, title].filter(Boolean).join(' · '),
      }
    },
  },
})