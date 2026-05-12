import {defineField} from 'sanity'

type VideoFieldOptions = {
  description?: string
  name?: string
  title?: string
}

export function defineVideoField({
  name = 'video',
  title = 'Video',
  description = 'Optional. If set, this will be shown instead of the image.',
}: VideoFieldOptions = {}) {
  return defineField({
    name,
    title,
    type: 'file',
    description,
    options: {
      accept: 'video/*',
    },
    fields: [
      defineField({
        name: 'poster',
        title: 'Poster Image',
        type: 'image',
        options: {
          hotspot: true,
        },
      }),
      defineField({
        name: 'autoplay',
        title: 'Autoplay',
        type: 'boolean',
        initialValue: true,
      }),
      defineField({
        name: 'muted',
        title: 'Muted',
        type: 'boolean',
        initialValue: true,
      }),
      defineField({
        name: 'loop',
        title: 'Loop',
        type: 'boolean',
        initialValue: true,
      }),
      defineField({
        name: 'showControls',
        title: 'Show Controls',
        type: 'boolean',
        initialValue: false,
      }),
    ],
  })
}