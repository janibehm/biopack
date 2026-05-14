import {defineField, defineType} from 'sanity'

import {defineMediaFilterField} from '../lib/mediaFilterField'
import {defineVideoField} from '../lib/videoField'

export const pageBottomCtaBlock = defineType({
  name: 'pageBottomCtaBlock',
  title: 'Page Bottom CTA Block',
  type: 'object',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
    }),
    defineMediaFilterField(),
    defineField({
      name: 'tone',
      title: 'Background Tone',
      type: 'string',
      initialValue: 'leaf',
      options: {
        layout: 'radio',
        list: [
          {title: 'Leaf', value: 'leaf'},
          {title: 'Pulp', value: 'pulp'},
          {title: 'Fiber', value: 'fiber'},
        ],
      },
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'emphasis',
      title: 'Emphasis Word',
      type: 'string',
    }),
    defineField({
      name: 'statValue',
      title: 'Stat Value',
      type: 'string',
      description: 'Optional inline stat used in the body copy, for example on the home CTA.',
    }),
    defineField({
      name: 'statLabel',
      title: 'Stat Label',
      type: 'string',
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'button',
      title: 'Button',
      type: 'button',
    }),
    defineField({
      name: 'image',
      title: 'Panel Image',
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
  ],
  preview: {
    select: {
      title: 'heading',
      subtitle: 'eyebrow',
    },
    prepare({title, subtitle}) {
      return {
        title: 'Page Bottom CTA Block',
        subtitle: title || subtitle,
      }
    },
  },
})