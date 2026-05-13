import {defineArrayMember, defineField, defineType} from 'sanity'

import {defineVideoField} from '../lib/videoField'

export const homeHeroBlock = defineType({
  name: 'homeHeroBlock',
  title: 'Home Hero Block',
  type: 'object',
  fields: [
    defineField({
      name: 'eyebrowLeft',
      title: 'Left Eyebrow',
      type: 'string',
      initialValue: '01 / 06 · Roasted in small batches',
    }),
    defineField({
      name: 'eyebrowRight',
      title: 'Right Eyebrow',
      type: 'string',
      initialValue: 'Roast week · No. 26',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required(),
      initialValue: 'Coffee, roasted\nfor the cup you\nactually want.',
    }),
    defineField({
      name: 'emphasis',
      title: 'Emphasis Word',
      type: 'string',
      initialValue: 'actually want.',
    }),
    defineField({
      name: 'subheading',
      title: 'Subheading',
      type: 'text',
      rows: 3,
      initialValue:
        "We've spent years dialling in profiles, tasting through every batch, and refining how we roast — so the cup in your hand has the balance, depth, and sweetness we set out to find.",
    }),
    defineField({
      name: 'primaryButton',
      title: 'Primary Button',
      type: 'button',
      initialValue: {
        buttonText: 'Browse the roasts',
      },
    }),
    defineField({
      name: 'secondaryButton',
      title: 'Secondary Button',
      type: 'button',
      initialValue: {
        buttonText: 'Read how we roast',
      },
    }),
    defineField({
      name: 'materialLabel',
      title: 'Material Label',
      type: 'string',
      initialValue: "Roast N° 042 · This week's release",
    }),
    defineField({
      name: 'materialCode',
      title: 'Material Code',
      type: 'string',
      initialValue: 'R-26',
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
    defineVideoField(),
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
        {label: 'Profile', value: 'Light · filter'},
        {label: 'Body', value: 'Silky · clean'},
        {label: 'Sweetness', value: 'Honey · stone fruit'},
      ],
    }),
    defineField({
      name: 'marqueeItems',
      title: 'Marquee Items',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      initialValue: [
        'Roasted this week · rested before it ships',
        'Tasted at every roast — nothing leaves untouched',
        'Profiled for clarity, balance, and a long finish',
        'Drink it the way you brew, not the way we tell you',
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
        title: 'Home Hero Block',
        subtitle: title || subtitle,
        media,
      }
    },
  },
})