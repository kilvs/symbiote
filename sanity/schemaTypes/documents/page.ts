import {DocumentIcon} from '@sanity/icons/Document'
import {defineField, defineType} from 'sanity'
import {AutoSlugInput, slugify} from '../../components/AutoSlugInput'

import {sections} from '../sections'

// A Webflow static page: a stack of sections plus page settings.
export const page = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  icon: DocumentIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'settings', title: 'Settings'},
    {name: 'seo', title: 'SEO'},
    {name: 'code', title: 'Custom code'},
  ],
  fields: [
    defineField({name: 'title', type: 'string', group: ['content', 'settings'], validation: (rule) => rule.required()}),
    defineField({
      name: 'slug',
      type: 'slug',
      // On both tabs: it sits under the title so it can follow it as you type.
      group: ['content', 'settings'],
      description: 'The page URL. Fills in from the title on a new page; edit it any time. Use "home" for the homepage.',
      options: {source: 'title', slugify},
      components: {input: AutoSlugInput},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'sections',
      type: 'array',
      group: 'content',
      of: sections.map((section) => ({type: section.name})),
      // Two sections with the same Anchor ID would send links to the wrong place.
      validation: (rule) =>
        rule.custom((items?: {anchorId?: string}[]) => {
          const ids = (items ?? []).map((item) => item.anchorId).filter(Boolean)
          const repeated = ids.find((id, index) => ids.indexOf(id) !== index)
          return repeated ? `Two sections share the Anchor ID "${repeated}".` : true
        }),
      options: {
        // The "Add item" menu shows a thumbnail per section, like Webflow's Add panel.
        insertMenu: {
          views: [
            {name: 'grid', previewImageUrl: (type) => `/studio-thumbnails/${type}.svg`},
            {name: 'list'},
          ],
        },
      },
    }),
    defineField({name: 'seo', title: 'SEO', type: 'seo', group: 'seo'}),
    defineField({name: 'customCode', title: 'Custom code', type: 'customCode', group: 'code'}),
  ],
  preview: {
    select: {title: 'title', slug: 'slug.current'},
    prepare: ({title, slug}) => ({title, subtitle: slug === 'home' ? '/' : `/${slug ?? ''}`}),
  },
})
