import {defineArrayMember, defineField, defineType} from 'sanity'

import {defineVideoField} from '../lib/videoField'

export const coffeesCategoriesBlock = defineType({
  name: 'coffeesCategoriesBlock',
  title: 'Coffee Categories',
  type: 'object',
  fields: [
    defineField({
      name: 'mediaFilter',
      title: 'Media Filter',
      type: 'string',
      initialValue: 'none',
      options: {
        list: [
          {title: 'None', value: 'none'},
          {title: 'Soft', value: 'soft'},
          {title: 'Warm', value: 'warm'},
          {title: 'Rich', value: 'rich'},
          {title: 'Mono', value: 'mono'},
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'industries',
      title: 'Industries',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'number', title: 'Number', type: 'string'}),
            defineField({name: 'heading', title: 'Heading', type: 'text', rows: 3}),
            defineField({name: 'body', title: 'Body', type: 'text', rows: 5}),
            defineField({name: 'label', title: 'Visual Label', type: 'string'}),
            defineField({name: 'corner', title: 'Corner Code', type: 'string'}),
            defineField({
              name: 'image',
              title: 'Category Image',
              type: 'image',
              options: {
                hotspot: true,
                aiAssist: {
                  imageDescriptionField: 'alt',
                },
              },
              fields: [
            defineVideoField(),
                defineField({
                  name: 'alt',
                  title: 'Alternative text',
                  type: 'string',
                }),
              ],
            }),
            defineField({name: 'tone', title: 'Tone', type: 'string', options: {list: [{title: 'Leaf', value: 'leaf'}, {title: 'Pulp', value: 'pulp'}, {title: 'Fiber', value: 'fiber'}, {title: 'Atmos', value: 'atmos'}]}}),
            defineField({name: 'size', title: 'Visual Size', type: 'string', options: {list: [{title: 'Default', value: 'default'}, {title: 'Tall', value: 'tall'}, {title: 'Wide', value: 'wide'}]}}),
            defineField({name: 'reverse', title: 'Reverse Layout', type: 'boolean'}),
            defineField({
              name: 'specs',
              title: 'Industry Specs',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'object',
                  fields: [
                    defineField({name: 'label', title: 'Label', type: 'string'}),
                    defineField({name: 'value', title: 'Value', type: 'string'}),
                  ],
                  preview: {select: {title: 'label', subtitle: 'value'}},
                }),
              ],
            }),
          ],
          preview: {select: {title: 'heading', subtitle: 'number', media: 'image'}},
        }),
      ],
      initialValue: [
        {
          number: 'I.',
          heading: 'Filter, pour-over\n& clarity.',
          body: "Light roasts for the brewers that reward acidity and aroma — V60, Chemex, Kalita, batch. We push development just enough to round the bean without burying the years of work it took to grow. *Brew it black, with good water.*",
          label: 'FIL-12 · filter blend',
          corner: 'N° I',
          tone: 'leaf',
          size: 'tall',
          reverse: false,
          specs: [
            {label: 'Profile', value: 'Bright · floral · stone fruit'},
            {label: 'Roast level', value: 'Light · Agtron 75–80'},
            {label: 'Recipe', value: '15 g / 250 g · 3:00'},
            {label: 'Best in', value: 'V60 · Chemex · Kalita'},
          ],
        },
        {
          number: 'II.',
          heading: 'Espresso\n& milk drinks.',
          body: "Two seasonal blends and a rotating single lot, roasted slightly deeper to carry through milk without losing the cup. Built for nine-bar machines, dialed for ratios that don't lie. *Forgiving with cortados, electric with flat whites.*",
          label: 'ESP-08 · espresso blend',
          corner: 'N° II',
          tone: 'pulp',
          size: 'wide',
          reverse: true,
          specs: [
            {label: 'Blends', value: 'ESP-08 · ESP-12 · ESP-SO'},
            {label: 'Roast level', value: 'Med · Agtron 55–60'},
            {label: 'Recipe', value: '18 g in / 38 g out · 28 s'},
            {label: 'Best in', value: '9-bar · 92–94 °C'},
          ],
        },
        {
          number: 'III.',
          heading: 'Cold brew\n& iced filter.',
          body: "Naturally-processed lots and lower-altitude micro-lots, roasted for immersion. *Low acid, full body, syrupy on ice.* Ratios printed on the bag for an 18-hour cold steep, or a Japanese-style flash brew across cubes.",
          label: 'CB-21 · cold-brew lot',
          corner: 'N° III',
          tone: 'fiber',
          size: 'tall',
          reverse: false,
          specs: [
            {label: 'Profile', value: 'Natural · sweet · syrupy'},
            {label: 'Roast level', value: 'Med-dark · Agtron 50'},
            {label: 'Cold brew', value: '1:8 · 18 h · 4 °C'},
            {label: 'Flash brew', value: '15 g / 150 g + 100 g ice'},
          ],
        },
        {
          number: 'IV.',
          heading: 'Decaf\nwithout compromise.',
          body: "A sugarcane EA decaffeination process — a naturally-derived ester from fermented sugarcane removes the caffeine without flattening the cup. *The result tastes like coffee, not like instant.* Brew it the way you'd brew the regular.",
          label: 'DEC-11 · sugarcane decaf',
          corner: 'N° IV',
          tone: 'atmos',
          size: 'wide',
          reverse: true,
          specs: [
            {label: 'Profile', value: 'Round · cocoa-forward'},
            {label: 'Process', value: 'Sugarcane EA · 99.9%'},
            {label: 'Caffeine', value: '< 0.1% residual'},
            {label: 'Notes', value: 'cocoa · almond · brown sugar'},
          ],
        },
      ],
    }),
  ],
  preview: {
    select: {title: 'industries.0.heading', subtitle: 'industries.0.number'},
    prepare({title, subtitle}) {
      return {title: title || 'Applications Industry Block', subtitle}
    },
  },
})