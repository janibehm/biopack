import {defineArrayMember, defineField, defineType} from 'sanity'

import {defineVideoField} from '../lib/videoField'

export const coffeesCategoriesBlock = defineType({
  name: 'coffeesCategoriesBlock',
  title: 'Coffee Categories',
  type: 'object',
  fields: [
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
          heading: 'Food, beverage\n& freshness.',
          body: 'From high-barrier films for roasted coffee to breathable trays for organic berries, our food-grade packaging is FDA and EU compliant. It handles high-grease environments and sub-zero freezer temperatures without becoming brittle or leaching chemicals into the product.',
          label: 'FB-12 / breathable film',
          corner: 'N I',
          tone: 'leaf',
          size: 'tall',
          reverse: false,
          specs: [
            {label: 'Materials', value: 'PHA-04, NCC-02, FB-12'},
            {label: 'Compliance', value: 'FDA 21 CFR / EU 10/2011'},
            {label: 'Range', value: '-40 °C -> 110 °C'},
            {label: 'Shelf-life lift', value: '+3-7 days'},
          ],
        },
        {
          number: 'II.',
          heading: 'Industrial &\nprotective solutions.',
          body: 'Replace EPS (Styrofoam) with our Bio-Foam and Molded Pulp inserts. These applications provide superior shock absorption for electronics and heavy industrial parts. Custom-engineered to meet specific G-force requirements, ensuring your product arrives safe and your conscience stays clear.',
          label: 'CM-21 / molded pulp insert',
          corner: 'N II',
          tone: 'pulp',
          size: 'wide',
          reverse: true,
          specs: [
            {label: 'Materials', value: 'SF-09, CM-21, BC-15'},
            {label: 'Drop test', value: 'ISTA 3A / passed'},
            {label: 'G-force', value: '< 30 G @ 30 cm'},
            {label: 'Density range', value: '25-80 kg/m3'},
          ],
        },
        {
          number: 'III.',
          heading: 'Luxury, beauty\n& aesthetics.',
          body: 'Sustainability does not have to look recycled. Our premium bio-resins can be finished with high-gloss, matte, or soft-touch textures. We provide the unboxing experience luxury consumers expect, using materials like bio-acetate that feel weightier and more substantial than cheap plastic.',
          label: 'LX-07 / soft-touch resin',
          corner: 'N III',
          tone: 'fiber',
          size: 'tall',
          reverse: false,
          specs: [
            {label: 'Materials', value: 'LX-07, BA-03, NCC-02'},
            {label: 'Finish', value: 'gloss / matte / soft-touch'},
            {label: 'Pantone match', value: 'DE < 1.5'},
            {label: 'MOQ', value: '2,500 units'},
          ],
        },
        {
          number: 'IV.',
          heading: 'Medical &\npharmaceutical.',
          body: 'We are pioneering compostable blister packs and secondary packaging for the healthcare industry. Our materials are USP Class VI compliant, providing the sterile, tamper-evident security required for medical devices while addressing the massive waste problem in clinical settings.',
          label: 'MD-11 / blister pack',
          corner: 'N IV',
          tone: 'atmos',
          size: 'wide',
          reverse: true,
          specs: [
            {label: 'Materials', value: 'MD-11, NCC-02, PHA-04'},
            {label: 'Compliance', value: 'USP Class VI / ISO 11607'},
            {label: 'Sterilization', value: 'EO / gamma compatible'},
            {label: 'Tamper', value: 'child-resistant ASTM F2517'},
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