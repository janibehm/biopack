import {defineArrayMember, defineField, defineType} from 'sanity'

export const contactInquiryFormBlock = defineType({
  name: 'contactInquiryFormBlock',
  title: 'Contact Inquiry Form Block',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'Drop us a message'}),
    defineField({name: 'heading', title: 'Heading', type: 'text', rows: 3, initialValue: 'Tell us about your\npackaging challenge.'}),
    defineField({name: 'emphasis', title: 'Emphasis Word', type: 'string', initialValue: 'packaging challenge.'}),
    defineField({name: 'whoHeading', title: 'Step 1 Heading', type: 'string', initialValue: 'First, the basics.'}),
    defineField({name: 'whoDescription', title: 'Step 1 Description', type: 'text', rows: 2, initialValue: "Who's writing? We promise no marketing emails."}),
    defineField({name: 'whatHeading', title: 'Step 2 Heading', type: 'string', initialValue: 'Tell us your category.'}),
    defineField({name: 'whatDescription', title: 'Step 2 Description', type: 'text', rows: 2, initialValue: 'We tailor the recommended material grades and certifications to your sector.'}),
    defineField({name: 'challengeHeading', title: 'Step 3 Heading', type: 'string', initialValue: 'Tell us about your packaging challenge.'}),
    defineField({name: 'challengeDescription', title: 'Step 3 Description', type: 'text', rows: 3, initialValue: 'The more specific the load case, the faster we can prototype. Drop dimensions, weight, environment - anything that matters.'}),
    defineField({name: 'reviewHeading', title: 'Step 4 Heading', type: 'string', initialValue: 'One last look.'}),
    defineField({name: 'reviewDescription', title: 'Step 4 Description', type: 'text', rows: 2, initialValue: "Confirm the details and we'll route this to the right engineer."}),
    defineField({
      name: 'steps',
      title: 'Steps',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [defineField({name: 'label', title: 'Label', type: 'string'})],
          preview: {select: {title: 'label'}},
        }),
      ],
      initialValue: [
        {label: 'Who you are'},
        {label: 'Industry & volume'},
        {label: 'Your challenge'},
        {label: 'Review & send'},
      ],
    }),
    defineField({name: 'industries', title: 'Industries', type: 'array', of: [{type: 'string'}], initialValue: ['Food & Beverage', 'E-commerce', 'Beauty & Luxury', 'Electronics', 'Medical / Pharma', 'Industrial', 'Other']}),
    defineField({name: 'volumes', title: 'Volumes', type: 'array', of: [{type: 'string'}], initialValue: ['< 10K / yr', '10K - 100K', '100K - 1M', '1M - 10M', '10M+']}),
    defineField({name: 'timingOptions', title: 'Timing Options', type: 'array', of: [{type: 'string'}], initialValue: ['Within 1 month', '1 - 3 months', '3 - 6 months', '6 - 12 months', 'Just exploring']}),
    defineField({name: 'challengePlaceholder', title: 'Challenge Placeholder', type: 'text', rows: 4, initialValue: 'Currently shipping 200ml glass jars in EPS inserts. Looking to eliminate styrofoam by Q3. Drop tested to 1.2 m, retail unboxing matters.'}),
    defineField({name: 'sampleLabel', title: 'Sample Label', type: 'string', initialValue: 'Yes - please send a physical sample kit alongside the spec reply.'}),
    defineField({name: 'successBody', title: 'Success Body', type: 'text', rows: 3, initialValue: "An engineer will be in touch within 24 hours. We'll attach the relevant material spec sheets to our reply."}),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrow'},
    prepare({title, subtitle}) {
      return {title: 'Contact Inquiry Form Block', subtitle: title || subtitle}
    },
  },
})