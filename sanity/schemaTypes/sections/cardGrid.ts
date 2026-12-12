import {ThLargeIcon} from '@sanity/icons/ThLarge'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {anchorField} from './anchor'
import {backgroundField} from './background'

export const cardGrid = defineType({
  name: 'cardGrid',
  title: 'Card grid',
  type: 'object',
  icon: ThLargeIcon,
  groups: [{name: 'content', default: true}, {name: 'design'}],
  fields: [
    defineField({name: 'heading', type: 'string', group: 'content'}),
    defineField({name: 'intro', type: 'text', rows: 2, group: 'content'}),
    defineField({
      name: 'cards',
      type: 'array',
      group: 'content',
      of: [
        defineArrayMember({
          name: 'card',
          type: 'object',
          fields: [
            defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'text', type: 'text', rows: 3}),
            defineField({name: 'image', type: 'imageWithAlt'}),
            defineField({name: 'link', type: 'link'}),
          ],
          preview: {select: {title: 'title', subtitle: 'text', media: 'image'}},
        }),
      ],
    }),
    defineField({
      name: 'columns',
      type: 'number',
      group: 'design',
      initialValue: 3,
      options: {layout: 'radio', direction: 'horizontal', list: [2, 3, 4]},
    }),
    backgroundField('design'),
    anchorField('design'),
  ],
  preview: {
    select: {title: 'heading', cards: 'cards'},
    prepare: ({title, cards}) => ({title: title ?? 'Card grid', subtitle: `Card grid · ${cards?.length ?? 0} cards`}),
  },
})
