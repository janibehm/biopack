import {defineField} from 'sanity'

export function defineMediaFilterField() {
  return defineField({
    name: 'mediaFilter',
    title: 'Media Filter',
    type: 'string',
    initialValue: 'none',
    options: {
      list: [
        {title: 'None', value: 'none'},
        {title: 'Soft', value: 'soft'},
        {title: 'Warm', value: 'warm'},
        {title: 'Rich', value: 'rich'},
        {title: 'Mono', value: 'mono'},
      ],
      layout: 'radio',
    },
  })
}