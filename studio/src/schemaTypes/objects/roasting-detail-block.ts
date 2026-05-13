import {defineArrayMember, defineField, defineType} from 'sanity'

import {defineMediaFilterField} from '../lib/mediaFilterField'
import {defineVideoField} from '../lib/videoField'

export const roastingProcessCardsBlock = defineType({
  name: 'roastingProcessCardsBlock',
  title: 'Roasting Process Cards Block',
  type: 'object',
  fields: [
    defineMediaFilterField(),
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
              description: 'Use hotspot and crop to control how the image is framed inside this card.',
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
            defineField({
              name: 'aspectRatio',
              title: 'Aspect Ratio',
              description: 'Controls the media frame shape for this card.',
              type: 'string',
              initialValue: '6/5',
              options: {
                list: [
                  {title: '1:1', value: '1/1'},
                  {title: '6:5', value: '6/5'},
                  {title: '5:6', value: '5/6'},
                  {title: '4:5', value: '4/5'},
                  {title: '16:10', value: '16/10'},
                ],
                layout: 'radio',
              },
            }),
            defineField({name: 'size', title: 'Visual Size', type: 'string', options: {list: [{title: 'Default', value: 'default'}, {title: 'Tall', value: 'tall'}, {title: 'Wide', value: 'wide'}]}}),
            defineField({name: 'reverse', title: 'Reverse Layout', type: 'boolean'}),
          ],
          preview: {select: {title: 'heading', subtitle: 'number', media: 'image'}},
        }),
      ],
      initialValue: [
        {number: 'I.', heading: 'Reading the\ngreen coffee.', body: "Before a roast curve is plotted, every green is profiled — moisture, density, screen size, water activity — and tasted in *three roast levels*. Density tells us how fast heat will move through the bean. Water activity tells us how quickly the cup will stale. The plan starts at the bag, not the drum.", label: 'Aw 0.52 · density 720 g/L', corner: 'N° I', tone: 'leaf', aspectRatio: '1/1', size: 'tall', reverse: false},
        {number: 'II.', heading: 'Profiling\non the drum.', body: 'Our 25 kg Loring runs hotter, cleaner and more efficiently than the cast-iron machines of the last century. Every batch is logged in *Cropster* — bean temperature, environment temperature, rate of rise, gas, airflow — so a profile we like in March can be reproduced in November when the next harvest arrives.', label: 'Loring 25 kg · CO2-low', corner: 'N° II', tone: 'pulp', aspectRatio: '6/5', size: 'wide', reverse: true},
        {number: 'III.', heading: 'Cupping\nbefore it ships.', body: "Every batch is cupped blind — by the roaster, against the prior nine of the same lot, plus a control. If the cup drifts, it goes back to the drum or stays out of the bag entirely. *Consistency* is what subscriptions are built on, and it's the part most roasters quietly skip.", label: 'Q-grader · 5-bowl protocol', corner: 'N° III', tone: 'fiber', aspectRatio: '6/5', size: 'default', reverse: false},
        {number: 'IV.', heading: 'Dialing in,\nat your bench.', body: "We ship every wholesale bag with the recipe we'd brew it on — dose, ratio, time, water — measured at our cupping bar. It's a starting point, not a mandate. Your espresso machine, your *kettle*, your taste buds get the final say. We just refuse to leave you guessing.", label: 'Recipe card · in every bag', corner: 'N° IV', tone: 'atmos', aspectRatio: '6/5', size: 'wide', reverse: true},
      ],
    }),
  ],
  preview: {
    select: {title: 'cards.0.heading', subtitle: 'cards.0.number'},
    prepare({title, subtitle}) {
      return {title: 'Roasting Process Cards Block', subtitle: [subtitle, title].filter(Boolean).join(' · ')}
    },
  },
})