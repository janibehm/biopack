import {defineArrayMember, defineField, defineType} from 'sanity'

export const scienceStatsBlock = defineType({
  name: 'scienceStatsBlock',
  title: 'Science Stats Block',
  type: 'object',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      initialValue: '04 / Science First',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
      initialValue: 'Certified.\nProven. Circular.',
    }),
    defineField({
      name: 'emphasis',
      title: 'Emphasis Word',
      type: 'string',
      initialValue: 'Circular.',
    }),
    defineField({
      name: 'lede',
      title: 'Lead Text',
      type: 'text',
      rows: 4,
      initialValue:
        'We do not just wish-cycle. Our materials are backed by rigorous life cycle assessments and global compostability certifications.',
    }),
    defineField({
      name: 'stats',
      title: 'Stats',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'value', title: 'Value', type: 'string'}),
            defineField({name: 'suffix', title: 'Suffix', type: 'string'}),
            defineField({name: 'label', title: 'Label', type: 'text', rows: 3}),
          ],
          preview: {
            select: {
              title: 'value',
              subtitle: 'label',
            },
          },
        }),
      ],
      initialValue: [
        {
          value: '100',
          suffix: '%',
          label: 'Bio-based content. No fossil-derived monomers in the polymer matrix.',
        },
        {
          value: '180',
          suffix: 'd',
          label: 'Industrial compost mineralization (90%) per ASTM D6400.',
        },
        {
          value: '0',
          suffix: '',
          label: 'Microplastic residue. Verified ecotoxicity testing on seven species.',
        },
        {
          value: '42',
          suffix: '',
          label: 'Active certifications including TUV Home Compost, BPI, and EN 13432.',
        },
      ],
    }),
    defineField({
      name: 'certifications',
      title: 'Certifications',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({name: 'detail', title: 'Detail', type: 'string'}),
          ],
          preview: {
            select: {
              title: 'title',
              subtitle: 'detail',
            },
          },
        }),
      ],
      initialValue: [
        {title: 'TUV Home Compost', detail: 'OK-HC-7-F-1119'},
        {title: 'ASTM D6400', detail: '2024 revised'},
        {title: 'EN 13432', detail: 'CIC certified'},
        {title: 'USP Class VI', detail: 'biocompatible'},
        {title: 'FDA 21 CFR', detail: 'food contact'},
        {title: 'ISO 14001', detail: 'env. mgmt'},
      ],
    }),
  ],
  preview: {
    select: {
      title: 'heading',
      subtitle: 'eyebrow',
    },
    prepare({title, subtitle}) {
      return {
        title: title || 'Science Stats Block',
        subtitle,
      }
    },
  },
})