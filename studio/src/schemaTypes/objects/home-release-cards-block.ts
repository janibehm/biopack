import {defineArrayMember, defineField, defineType} from 'sanity'

export const homeReleaseCardsBlock = defineType({
  name: 'homeReleaseCardsBlock',
  title: 'Release Cards',
  type: 'object',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      initialValue: '03 / Applications',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
      initialValue: 'Versatility\nwithout compromise.',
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
          number: '01',
          title: 'Food and Beverage',
          description: 'Breathable, ASTM-certified films. Heat-sealable, anti-fog, freezer-stable.',
          label: 'FB-12 / breathable film',
          tone: 'leaf',
        },
        {
          number: '02',
          title: 'E-commerce',
          description: 'Carbon-neutral mailers. Tear-resistant, water-repellent, drop-tested.',
          label: 'EC-08 / molded mailer',
          tone: 'pulp',
          featured: true,
        },
        {
          number: '03',
          title: 'Custom Molded',
          description: 'Precision-engineered protective pulp. G-force rated. Bio-foam composites.',
          label: 'CM-21 / protective pulp',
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
        title: title || 'Applications Glance Block',
        subtitle,
      }
    },
  },
})