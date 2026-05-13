import {defineArrayMember, defineField, defineType} from 'sanity'

export const roastingComparisonToolBlock = defineType({
  name: 'roastingComparisonToolBlock',
  title: 'Roasting Comparison Tool Block',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'Interactive · Roast Comparison'}),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'text',
      rows: 3,
      initialValue: 'Specialty micro-lot\nvs. supermarket blend.',
    }),
    defineField({name: 'footerRight', title: 'Footer Right Label', type: 'string', initialValue: 'Meridian · cupping notes on request'}),
    defineField({
      name: 'bioMaterials',
      title: 'Bio Materials',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'name', title: 'Name', type: 'string'}),
            defineField({name: 'sub', title: 'Sub Label', type: 'string'}),
            defineField({name: 'feedstock', title: 'Feedstock', type: 'string'}),
            defineField({name: 'tensile', title: 'Tensile', type: 'number'}),
            defineField({name: 'tensileMax', title: 'Tensile Max', type: 'number'}),
            defineField({name: 'thermal', title: 'Thermal', type: 'number'}),
            defineField({name: 'thermalMax', title: 'Thermal Max', type: 'number'}),
            defineField({name: 'barrier', title: 'Barrier Index', type: 'number'}),
            defineField({name: 'biocontent', title: 'Bio-content', type: 'number'}),
            defineField({name: 'co2', title: 'CO2e', type: 'number'}),
            defineField({name: 'eol', title: 'End Of Life Time', type: 'string'}),
            defineField({name: 'eolLabel', title: 'End Of Life Label', type: 'string'}),
          ],
          preview: {select: {title: 'name', subtitle: 'sub'}},
        }),
      ],
      initialValue: [
        {name: 'Lot R-041', sub: 'Bright washed · filter', feedstock: 'Raised-bed sundry · 14 d', tensile: 88, tensileMax: 100, thermal: 22, thermalMax: 25, barrier: 92, biocontent: 100, co2: 8.9, eol: '88.5 SCA', eolLabel: 'Bergamot · jasmine · white peach'},
        {name: 'Lot R-042', sub: 'Anaerobic micro-lot', feedstock: '96 h sealed ferment', tensile: 89, tensileMax: 100, thermal: 24, thermalMax: 25, barrier: 96, biocontent: 100, co2: 12.4, eol: '89.5 SCA', eolLabel: 'Lychee · rose · white grape'},
        {name: 'Lot R-043', sub: 'Classic washed', feedstock: 'Pulped <2 h · 72 h ferment', tensile: 87, tensileMax: 100, thermal: 21, thermalMax: 25, barrier: 90, biocontent: 100, co2: 7.1, eol: '87.0 SCA', eolLabel: 'Blackcurrant · tomato leaf · brown sugar'},
        {name: 'Lot R-044', sub: 'Honey-process', feedstock: '18 h mucilage · shade-dried', tensile: 86, tensileMax: 100, thermal: 19, thermalMax: 25, barrier: 84, biocontent: 100, co2: 5.4, eol: '86.0 SCA', eolLabel: 'Brown butter · milk chocolate · fig'},
      ],
    }),
    defineField({
      name: 'petroleumMaterials',
      title: 'Petroleum Materials',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'name', title: 'Name', type: 'string'}),
            defineField({name: 'sub', title: 'Sub Label', type: 'string'}),
            defineField({name: 'feedstock', title: 'Feedstock', type: 'string'}),
            defineField({name: 'tensile', title: 'Tensile', type: 'number'}),
            defineField({name: 'tensileMax', title: 'Tensile Max', type: 'number'}),
            defineField({name: 'thermal', title: 'Thermal', type: 'number'}),
            defineField({name: 'thermalMax', title: 'Thermal Max', type: 'number'}),
            defineField({name: 'barrier', title: 'Barrier Index', type: 'number'}),
            defineField({name: 'biocontent', title: 'Bio-content', type: 'number'}),
            defineField({name: 'co2', title: 'CO2e', type: 'number'}),
            defineField({name: 'eol', title: 'End Of Life Time', type: 'string'}),
            defineField({name: 'eolLabel', title: 'End Of Life Label', type: 'string'}),
          ],
          preview: {select: {title: 'name', subtitle: 'sub'}},
        }),
      ],
      initialValue: [
        {name: 'Supermarket house', sub: 'Pre-ground · stale', feedstock: 'Source: undisclosed', tensile: 58, tensileMax: 100, thermal: 8, thermalMax: 25, barrier: 30, biocontent: 0, co2: 1.85, eol: '< 75 SCA', eolLabel: 'Generic roast · 6+ months on shelf'},
        {name: 'High-street chain', sub: 'Espresso blend', feedstock: 'Multi-source commercial', tensile: 64, tensileMax: 100, thermal: 12, thermalMax: 25, barrier: 50, biocontent: 0, co2: 2.4, eol: '78 SCA', eolLabel: 'Dark roast · masks the beans'},
        {name: 'Capsule coffee', sub: 'Aluminium pod', feedstock: 'Multi-source commercial', tensile: 70, tensileMax: 100, thermal: 14, thermalMax: 25, barrier: 60, biocontent: 0, co2: 3.1, eol: '80 SCA', eolLabel: 'Convenient · 1.5 g aluminium / cup'},
        {name: 'C-market commodity', sub: 'Global arabica index', feedstock: 'Anonymous · futures-traded', tensile: 50, tensileMax: 100, thermal: 6, thermalMax: 25, barrier: 20, biocontent: 0, co2: 1.85, eol: '< 80 SCA', eolLabel: 'Producers paid below cost of production'},
      ],
    }),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrow'},
    prepare({title, subtitle}) {
      return {title: 'Roasting Comparison Tool Block', subtitle: title || subtitle}
    },
  },
})