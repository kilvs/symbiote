import {defineField, defineType} from 'sanity'

import {largeImageWarning} from '../../imageCheck'

// Webflow's page settings "SEO" and "Open Graph" panels. Empty fields fall back to Site settings.
export const seo = defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  options: {collapsible: false},
  fields: [
    defineField({
      name: 'title',
      title: 'Meta title',
      type: 'string',
      description: 'Shown in Google and the browser tab. Leave empty to use the page title.',
      validation: (rule) => rule.max(60).warning('Google shows about 60 characters.'),
    }),
    defineField({
      name: 'description',
      title: 'Meta description',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.max(160).warning('Google shows about 160 characters.'),
    }),
    defineField({
      name: 'image',
      title: 'Open Graph image',
      type: 'image',
      validation: largeImageWarning,
      description: 'Shown when the page is shared. 1200 × 630 works best.',
    }),
    defineField({
      name: 'schemaMarkup',
      title: 'Schema markup (JSON-LD)',
      type: 'text',
      rows: 8,
      description: 'Structured data for Google, as JSON. Paste the JSON only, without the <script> tag.',
      validation: (rule) =>
        rule.custom((value) => {
          if (!value) return true
          try {
            JSON.parse(value)
            return true
          } catch {
            return 'This is not valid JSON. Check for a missing comma or quote.'
          }
        }),
    }),
    defineField({
      name: 'canonical',
      title: 'Canonical URL',
      type: 'string',
      description:
        "Leave empty to use this page's own URL. Fill in only when this page copies another, to point Google at the original.",
      validation: (rule) => rule.custom((value) => !value || /^(\/|https?:\/\/)/.test(value) || 'Start with / or https://'),
    }),
    defineField({
      name: 'noIndex',
      title: 'Hide from search engines',
      type: 'boolean',
      initialValue: false,
    }),
  ],
})
