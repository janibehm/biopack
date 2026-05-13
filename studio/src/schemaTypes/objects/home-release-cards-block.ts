import {defineArrayMember, defineField, defineType} from 'sanity'

import {defineMediaFilterField} from '../lib/mediaFilterField'
import {defineVideoField} from '../lib/videoField'

export const homeReleaseCardsBlock = defineType({
  name: 'homeReleaseCardsBlock',
  title: 'Home Release Cards Block',
  type: 'object',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      initialValue: "This week's release",
    }),
    defineMediaFilterField(),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
      initialValue: 'Three new roasts,\none obvious favourite.',
    }),
    defineField({
      name: 'cards',
      title: 'Cards',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'number', title: 'Number', type: 'string'}),
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({name: 'description', title: 'Description', type: 'text', rows: 3}),
            defineField({name: 'label', title: 'Visual Label', type: 'string'}),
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
              name: 'tone',
              title: 'Tone',
              type: 'string',
              options: {
                list: [
                  {title: 'Leaf', value: 'leaf'},
                  {title: 'Pulp', value: 'pulp'},
                  {title: 'Fiber', value: 'fiber'},
                ],
                layout: 'radio',
              },
              initialValue: 'leaf',
            }),
            defineField({name: 'featured', title: 'Featured Card', type: 'boolean', initialValue: false}),
            defineField({name: 'link', title: 'Link', type: 'link'}),
          ],
          preview: {
            select: {
              title: 'title',
              subtitle: 'label',
              media: 'image',
            },
          },
        }),
      ],
      initialValue: [
        {
          number: 'Roast N° 041',
          title: 'Bright & floral · light roast.',
          description:
            'Jasmine, white peach, bergamot. The kind of cup that makes you put your phone down and pay attention.',
          label: 'Roast N° 041 · filter',
          tone: 'leaf',
        },
        {
          number: 'Roast N° 042 · pick of the week',
          title: 'Honey-sweet & layered · anaerobic.',
          description:
            "Lychee, rose, ripe strawberry. The roast we couldn't stop tasting on the cupping table, so we made it the pick of the week.",
          label: 'Roast N° 042 · pick of the week',
          tone: 'pulp',
          featured: true,
        },
        {
          number: 'Roast N° 043',
          title: 'Bold & juicy · espresso-ready.',
          description:
            'Blackcurrant, tomato leaf, brown sugar. Built for a slow morning, an aeropress, and a bit of patience.',
          label: 'Roast N° 043 · espresso',
          tone: 'fiber',
        },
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
        title: 'Home Release Cards Block',
        subtitle: title || subtitle,
      }
    },
  },
})