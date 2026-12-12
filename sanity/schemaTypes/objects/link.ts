import {LinkIcon} from '@sanity/icons/Link'
import {defineField, defineType} from 'sanity'

import {anchorPattern} from '../sections/anchor'

// Like Webflow's link settings: pick a page, a blog post or type a URL.
export const link = defineType({
  name: 'link',
  title: 'Link',
  type: 'object',
  icon: LinkIcon,
  fields: [
    defineField({name: 'label', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'type',
      type: 'string',
      initialValue: 'page',
      options: {
        layout: 'radio',
        direction: 'horizontal',
        list: [
          {title: 'Page', value: 'page'},
          {title: 'Blog', value: 'post'},
          {title: 'URL', value: 'url'},
        ],
      },
    }),
    defineField({
      name: 'page',
      type: 'reference',
      to: [{type: 'page'}],
      hidden: ({parent}) => parent?.type !== 'page',
    }),
    defineField({
      name: 'anchor',
      title: 'Section on that page',
      type: 'string',
      description: 'Optional. The Anchor ID of a section to jump to, e.g. "contact".',
      validation: (rule) =>
        rule.custom((value) => !value || anchorPattern.test(value) || 'Type the Anchor ID without #, e.g. "contact".'),
      hidden: ({parent}) => parent?.type !== 'page',
    }),
    defineField({
      name: 'post',
      type: 'reference',
      to: [{type: 'post'}],
      hidden: ({parent}) => parent?.type !== 'post',
    }),
    defineField({
      name: 'url',
      title: 'URL',
      type: 'url',
      description: 'https://, mailto:, tel: or a path such as /contact#form',
      validation: (rule) =>
        rule.uri({allowRelative: true, scheme: ['http', 'https', 'mailto', 'tel']}),
      hidden: ({parent}) => parent?.type !== 'url',
    }),
    defineField({
      name: 'newTab',
      title: 'Open in new tab',
      type: 'boolean',
      description: 'Links to other websites always open in a new tab. Use this only for links within this site.',
      initialValue: false,
    }),
  ],
  preview: {
    select: {title: 'label', type: 'type'},
    prepare: ({title, type}) => ({title, subtitle: type}),
  },
})
