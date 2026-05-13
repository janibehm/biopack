import {defineArrayMember, defineField, defineType} from 'sanity'

export const coffeesBeanCatalogueBlock = defineType({
  name: 'coffeesBeanCatalogueBlock',
  title: 'Coffees Bean Catalogue Block',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'Bean catalogue'}),
    defineField({name: 'heading', title: 'Heading', type: 'text', rows: 3, initialValue: 'Every lot, every\ntasting note.'}),
    defineField({name: 'emphasis', title: 'Emphasis Word', type: 'string', initialValue: 'tasting note.'}),
    defineField({
      name: 'columns',
      title: 'Column Labels',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      initialValue: ['Code', 'Lot', 'Process', 'Roast', 'Cup score', 'Tasting notes'],
    }),
    defineField({
      name: 'rows',
      title: 'Catalogue Rows',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'code', title: 'Code', type: 'string'}),
            defineField({name: 'material', title: 'Material', type: 'string'}),
            defineField({name: 'form', title: 'Form', type: 'string'}),
            defineField({name: 'tensile', title: 'Tensile', type: 'string'}),
            defineField({name: 'thermal', title: 'Thermal', type: 'string'}),
            defineField({name: 'endOfLife', title: 'End Of Life', type: 'string'}),
          ],
          preview: {select: {title: 'code', subtitle: 'material'}},
        }),
      ],
      initialValue: [
        {code: 'R-041', material: 'Bright washed lot', form: 'Washed', tensile: 'Light', thermal: '88.0', endOfLife: 'Jasmine · bergamot · peach'},
        {code: 'R-042', material: 'Anaerobic micro-lot', form: 'Anaerobic natural', tensile: 'Light', thermal: '89.5', endOfLife: 'Lychee · rose · white grape'},
        {code: 'R-043', material: 'Classic washed', form: 'Washed', tensile: 'Light-med', thermal: '87.0', endOfLife: 'Blackcurrant · tomato leaf · brown sugar'},
        {code: 'R-044', material: 'Honey-process', form: 'Honey', tensile: 'Medium', thermal: '86.0', endOfLife: 'Brown butter · milk chocolate · fig'},
        {code: 'R-045', material: 'Long-rest washed', form: 'Washed', tensile: 'Light', thermal: '87.5', endOfLife: 'Black tea · peach · lemon zest'},
        {code: 'R-046', material: 'Lactic micro-process', form: 'Lactic ferment', tensile: 'Light', thermal: '88.5', endOfLife: 'Yoghurt · raspberry jam · cane sugar'},
        {code: 'ESP-08', material: 'House espresso blend', form: 'Seasonal blend', tensile: 'Medium', thermal: '87.0', endOfLife: 'Caramel · milk chocolate · dried fig'},
        {code: 'DEC-03', material: 'Sugarcane EA decaf', form: 'Decaf EA', tensile: 'Med-dark', thermal: '85.0', endOfLife: 'Cocoa · almond · brown sugar'},
      ],
    }),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrow'},
    prepare({title, subtitle}) {
      return {title: 'Coffees Bean Catalogue Block', subtitle: title || subtitle}
    },
  },
})