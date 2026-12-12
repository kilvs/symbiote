import {StarIcon} from '@sanity/icons/Star'
import {defineField, defineType} from 'sanity'

import {anchorField} from './anchor'
import {backgroundField} from './background'

export const hero = defineType({
  name: 'hero',
  title: 'Hero',
  type: 'object',
  icon: StarIcon,
  groups: [{name: 'content', default: true}, {name: 'design'}],
  fields: [
    defineField({name: 'heading', type: 'string', group: 'content', validation: (rule) => rule.required()}),
    defineField({name: 'text', type: 'text', rows: 3, group: 'content'}),
    defineField({name: 'buttons', type: 'array', of: [{type: 'link'}], group: 'content', validation: (rule) => rule.max(2)}),
    defineField({name: 'image', type: 'imageWithAlt', group: 'content'}),
    defineField({
      name: 'layout',
      type: 'string',
      group: 'design',
      initialValue: 'split',
      options: {
        layout: 'radio',
        list: [
          {title: 'Text left, image right', value: 'split'},
          {title: 'Centered text, image below', value: 'center'},
        ],
      },
    }),
    backgroundField('design'),
    anchorField('design'),
  ],
  preview: {
    select: {title: 'heading', media: 'image'},
    prepare: ({title, media}) => ({title, subtitle: 'Hero', media}),
  },
})
