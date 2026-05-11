import {defineArrayMember, defineField, defineType} from 'sanity'

export const roastingComparisonToolBlock = defineType({
  name: 'roastingComparisonToolBlock',
  title: 'Roast Comparison Tool',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'Interactive / Material Comparison'}),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'text',
      rows: 3,
      initialValue: 'PHA bio-polymer\nvs. petroleum plastic.',
    }),
    defineField({name: 'footerRight', title: 'Footer Right Label', type: 'string', initialValue: 'BioPack / spec sheet on request'}),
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
        {name: 'PHA-04', sub: 'Sugarcane bagasse', feedstock: 'Sugarcane bagasse', tensile: 42, tensileMax: 50, thermal: 110, thermalMax: 200, barrier: 92, biocontent: 100, co2: -1.4, eol: '180 days', eolLabel: 'Industrial compost / 90% mineralized'},
        {name: 'Cellulose Film NCC-02', sub: 'Wood pulp + nano-cellulose', feedstock: 'FSC-certified wood pulp', tensile: 38, tensileMax: 50, thermal: 120, thermalMax: 200, barrier: 96, biocontent: 100, co2: -0.8, eol: '90 days', eolLabel: 'Home compost / TUV certified'},
        {name: 'Molded Pulp CM-21', sub: 'Recycled fiber composite', feedstock: 'Post-consumer fiber', tensile: 28, tensileMax: 50, thermal: 140, thermalMax: 200, barrier: 70, biocontent: 100, co2: -2.1, eol: '60 days', eolLabel: 'Curbside compost / backyard ok'},
        {name: 'Bio-Foam SF-09', sub: 'Seaweed-derived', feedstock: 'Algae & corn starch', tensile: 22, tensileMax: 50, thermal: 95, thermalMax: 200, barrier: 64, biocontent: 100, co2: -1.8, eol: '120 days', eolLabel: 'Industrial compost / zero microplastic'},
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
        {name: 'LDPE', sub: 'Low-density polyethylene', feedstock: 'Crude oil / natural gas', tensile: 30, tensileMax: 50, thermal: 95, thermalMax: 200, barrier: 88, biocontent: 0, co2: 2.1, eol: '500+ years', eolLabel: 'Landfill / microplastic shedding'},
        {name: 'PP', sub: 'Polypropylene', feedstock: 'Crude oil', tensile: 35, tensileMax: 50, thermal: 130, thermalMax: 200, barrier: 90, biocontent: 0, co2: 1.9, eol: '450+ years', eolLabel: 'Recyclable / 9% global rate'},
        {name: 'PET', sub: 'Polyethylene terephthalate', feedstock: 'Crude oil', tensile: 55, tensileMax: 60, thermal: 160, thermalMax: 200, barrier: 95, biocontent: 0, co2: 2.5, eol: '450+ years', eolLabel: 'Recyclable / 30% rate; quality drops'},
        {name: 'EPS (Styrofoam)', sub: 'Expanded polystyrene', feedstock: 'Crude oil', tensile: 8, tensileMax: 50, thermal: 80, thermalMax: 200, barrier: 50, biocontent: 0, co2: 3.4, eol: '500+ years', eolLabel: 'Landfill / banned in 12+ countries'},
      ],
    }),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrow'},
    prepare({title, subtitle}) {
      return {title: title || 'Technology Compare Block', subtitle}
    },
  },
})