import {ComposeIcon} from '@sanity/icons/Compose'
import {defineField, defineType} from 'sanity'
import {AutoSlugInput, slugify} from '../../components/AutoSlugInput'

// A Webflow CMS collection item. Each post gets a page at /blog/<slug> from one template.
export const post = defineType({
  name: 'post',
  title: 'Blog',
  type: 'document',
  icon: ComposeIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'settings', title: 'Settings'},
    {name: 'seo', title: 'SEO'},
    {name: 'code', title: 'Custom code'},
  ],
  fields: [
    defineField({name: 'title', type: 'string', group: 'content', validation: (rule) => rule.required()}),
    defineField({
      name: 'slug',
      type: 'slug',
      // On both tabs: it sits under the title so it can follow it as you type.
      group: ['content', 'settings'],
      description: 'The URL after /blog/. Fills in from the title on a new blog; edit it any time.',
      options: {source: 'title', slugify},
      components: {input: AutoSlugInput},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published date',
      type: 'date',
      group: 'content',
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'excerpt', type: 'text', rows: 3, group: 'content'}),
    defineField({name: 'image', title: 'Main image', type: 'imageWithAlt', group: 'content'}),
    defineField({name: 'body', type: 'richText', group: 'content'}),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
      group: 'seo',
      description: 'Blogs add Article schema on their own. Use the schema field only for extras.',
    }),
    defineField({name: 'customCode', title: 'Custom code', type: 'customCode', group: 'code'}),
  ],
  orderings: [{title: 'Newest first', name: 'newest', by: [{field: 'publishedAt', direction: 'desc'}]}],
  preview: {select: {title: 'title', subtitle: 'publishedAt', media: 'image'}},
})
