import {SplitHorizontalIcon} from '@sanity/icons/SplitHorizontal'
import {defineField, defineType} from 'sanity'

import {anchorField} from './anchor'
import {backgroundField} from './background'

export const mediaText = defineType({
  name: 'mediaText',
  title: 'Image and text',
  type: 'object',
  icon: SplitHorizontalIcon,
  groups: [{name: 'content', default: true}, {name: 'design'}],
  fields: [
    defineField({name: 'heading', type: 'string', group: 'content'}),
    defineField({name: 'body', type: 'richText', group: 'content'}),
    defineField({name: 'button', type: 'link', group: 'content'}),
    defineField({name: 'image', type: 'imageWithAlt', group: 'content', validation: (rule) => rule.required()}),
    defineField({
      name: 'imagePosition',
      type: 'string',
      group: 'design',
      initialValue: 'left',
      options: {layout: 'radio', direction: 'horizontal', list: ['left', 'right']},
    }),
    backgroundField('design'),
    anchorField('design'),
  ],
  preview: {
    select: {title: 'heading', media: 'image'},
    prepare: ({title, media}) => ({title: title ?? 'Image and text', subtitle: 'Image and text', media}),
  },
})
