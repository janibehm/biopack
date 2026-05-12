import {defineArrayMember, defineField, defineType} from 'sanity'

export const homeHeroBlock = defineType({
  name: 'homeHeroBlock',
  title: 'Home Hero',
  type: 'object',
  fields: [
    defineField({
      name: 'eyebrowLeft',
      title: 'Left Eyebrow',
      type: 'string',
      initialValue: 'Series 26 / Material Index',
    }),
    defineField({
      name: 'eyebrowRight',
      title: 'Right Eyebrow',
      type: 'string',
      initialValue: 'Helsinki / 60.1699 N',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required(),
      initialValue: 'Packaging\nthat does not\noutlive its\npurpose.',
    }),
    defineField({
      name: 'emphasis',
      title: 'Emphasis Word',
      type: 'string',
      initialValue: 'outlive',
    }),
    defineField({
      name: 'subheading',
      title: 'Subheading',
      type: 'text',
      rows: 3,
      initialValue:
        'High-performance, plant-based packaging engineered to protect your products today and nourish the soil tomorrow.',
    }),
    defineField({
      name: 'primaryButton',
      title: 'Primary Button',
      type: 'button',
      initialValue: {
        buttonText: 'Explore materials',
      },
    }),
    defineField({
      name: 'secondaryButton',
      title: 'Secondary Button',
      type: 'button',
      initialValue: {
        buttonText: 'Request a sample kit',
      },
    }),
    defineField({
      name: 'materialLabel',
      title: 'Material Label',
      type: 'string',
      initialValue: 'PHA-04 / Sugarcane bagasse',
    }),
    defineField({
      name: 'materialCode',
      title: 'Material Code',
      type: 'string',
      initialValue: 'N004',
    }),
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
    defineField({
      name: 'specs',
      title: 'Specs',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'label', title: 'Label', type: 'string'}),
            defineField({name: 'value', title: 'Value', type: 'string'}),
          ],
          preview: {
            select: {
              title: 'label',
              subtitle: 'value',
            },
          },
        }),
      ],
      initialValue: [
        {label: 'Tensile', value: '42 MPa'},
        {label: 'Thermal', value: '110 C'},
        {label: 'Compost', value: '180 d'},
        {label: 'Bio-content', value: '100%'},
      ],
    }),
    defineField({
      name: 'marqueeItems',
      title: 'Marquee Items',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      initialValue: [
        'TUV Home Compost',
        'ASTM D6400',
        'EN 13432',
        'USP Class VI',
        'FDA compliant',
        'Zero microplastic residue',
        'OK Compost Industrial',
        'BPI Certified',
      ],
    }),
  ],
  preview: {
    select: {
      title: 'heading',
      subtitle: 'subheading',
      media: 'image',
    },
    prepare({title, subtitle, media}) {
      return {
        title: title || 'Home Hero Block',
        subtitle,
        media,
      }
    },
  },
})