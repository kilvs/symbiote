import {BulbOutlineIcon} from '@sanity/icons/BulbOutline'
import {defineField, defineType} from 'sanity'

import {anchorField} from './anchor'
import {backgroundField} from './background'

export const cta = defineType({
  name: 'cta',
  title: 'Call to action',
  type: 'object',
  icon: BulbOutlineIcon,
  groups: [{name: 'content', default: true}, {name: 'design'}],
  fields: [
    defineField({name: 'heading', type: 'string', group: 'content', validation: (rule) => rule.required()}),
    defineField({name: 'text', type: 'text', rows: 2, group: 'content'}),
    defineField({name: 'button', type: 'link', group: 'content'}),
    defineField({
      name: 'theme',
      type: 'string',
      group: 'design',
      initialValue: 'dark',
      options: {layout: 'radio', direction: 'horizontal', list: ['light', 'dark']},
    }),
    backgroundField('design'),
    anchorField('design'),
  ],
  preview: {
    select: {title: 'heading'},
    prepare: ({title}) => ({title, subtitle: 'Call to action'}),
  },
})
