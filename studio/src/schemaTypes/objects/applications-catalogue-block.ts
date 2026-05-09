import {defineArrayMember, defineField, defineType} from 'sanity'

export const applicationsCatalogueBlock = defineType({
  name: 'applicationsCatalogueBlock',
  title: 'Applications Catalogue Block',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'Material catalogue'}),
    defineField({name: 'heading', title: 'Heading', type: 'text', rows: 3, initialValue: 'Every spec, every\ndatasheet.'}),
    defineField({name: 'emphasis', title: 'Emphasis Word', type: 'string', initialValue: 'datasheet.'}),
    defineField({
      name: 'columns',
      title: 'Column Labels',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      initialValue: ['Code', 'Material', 'Form', 'Tensile', 'Thermal', 'End of life'],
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
        {code: 'PHA-04', material: 'Polyhydroxyalkanoate', form: 'Film / Resin', tensile: '42 MPa', thermal: '110 °C', endOfLife: '180 d compost'},
        {code: 'NCC-02', material: 'Nano-cellulose Crystal', form: 'Coating', tensile: '38 MPa', thermal: '120 °C', endOfLife: '90 d compost'},
        {code: 'CM-21', material: 'Molded Pulp Composite', form: 'Molded', tensile: '28 MPa', thermal: '140 °C', endOfLife: '60 d backyard'},
        {code: 'SF-09', material: 'Seaweed Bio-Foam', form: 'Foam', tensile: '22 MPa', thermal: '95 °C', endOfLife: '120 d compost'},
        {code: 'LX-07', material: 'Bio-Acetate Resin', form: 'Resin', tensile: '48 MPa', thermal: '125 °C', endOfLife: '240 d compost'},
        {code: 'FB-12', material: 'Breathable Bio-Film', form: 'Film', tensile: '35 MPa', thermal: '100 °C', endOfLife: '120 d compost'},
        {code: 'MD-11', material: 'Medical-Grade PHA', form: 'Film / Tray', tensile: '44 MPa', thermal: '115 °C', endOfLife: '180 d compost'},
        {code: 'BA-03', material: 'Bio-Acrylic Glass', form: 'Sheet', tensile: '62 MPa', thermal: '135 °C', endOfLife: '360 d compost'},
      ],
    }),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrow'},
    prepare({title, subtitle}) {
      return {title: title || 'Applications Catalogue Block', subtitle}
    },
  },
})