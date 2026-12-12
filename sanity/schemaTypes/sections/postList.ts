import {DocumentsIcon} from '@sanity/icons/Documents'
import {defineField, defineType} from 'sanity'

import {anchorField} from './anchor'
import {backgroundField} from './background'

// Webflow's Collection List: shows the newest blog posts.
export const postList = defineType({
  name: 'postList',
  title: 'Latest posts',
  type: 'object',
  icon: DocumentsIcon,
  fields: [
    defineField({name: 'heading', type: 'string', initialValue: 'Latest posts'}),
    defineField({name: 'limit', title: 'How many', type: 'number', initialValue: 3, validation: (rule) => rule.min(1).max(12)}),
    backgroundField(),
    anchorField(),
  ],
  preview: {
    select: {title: 'heading', limit: 'limit'},
    prepare: ({title, limit}) => ({title, subtitle: `Latest posts · ${limit ?? 3}`}),
  },
})
