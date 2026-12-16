import {CogIcon} from '@sanity/icons/Cog'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {largeImageWarning} from '../../imageCheck'

import {RedirectsInput} from '../../components/RedirectsInput'

// Webflow's Site settings: one document for the whole site (a "singleton").
export const settings = defineType({
  name: 'settings',
  title: 'Site settings',
  type: 'document',
  icon: CogIcon,
  groups: [
    {name: 'general', title: 'General', default: true},
    {name: 'layout', title: 'Header & footer'},
    {name: 'seo', title: 'SEO'},
    {name: 'redirects', title: 'Redirects'},
    {name: 'integrations', title: 'Integrations'},
    {name: 'code', title: 'Custom code'},
  ],
  fields: [
    defineField({group: 'general', name: 'siteName', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      group: 'general',
      name: 'siteUrl',
      title: 'Site URL',
      type: 'url',
      description:
        'The live domain, for example https://www.example.com. Used for canonical tags, the sitemap and share links. Empty: the Vercel domain.',
      validation: (rule) => rule.uri({scheme: ['https', 'http']}),
    }),
    defineField({
      group: 'general',
      name: 'language',
      type: 'string',
      description: 'Language and region code, for example en or en-AU. Tells browsers and Google what language the site is in, and sets how dates read (en-AU: 10 December 2026, en: December 10, 2026).',
      initialValue: 'en',
      validation: (rule) =>
        rule.regex(/^[a-z]{2,3}(-[A-Z]{2})?$/, {name: 'language code'}).error('Use a code like en or en-AU.'),
    }),
    defineField({
      group: 'general',
      name: 'favicon',
      type: 'image',
      validation: largeImageWarning,
      description: 'The browser tab icon. A square PNG (at least 32 × 32) or an SVG.',
      options: {accept: 'image/png,image/svg+xml'},
    }),
    defineField({
      group: 'general',
      name: 'webclip',
      type: 'image',
      validation: largeImageWarning,
      description: 'The icon when someone saves the site to a phone home screen. A square PNG, 256 × 256.',
      options: {accept: 'image/png'},
    }),
    defineField({
      group: 'layout',
      name: 'logo',
      type: 'image',
      validation: largeImageWarning,
      description: 'Shown in the header. An SVG or a PNG about 2× its display size. Empty: the site name as text.',
      options: {accept: 'image/svg+xml,image/png,image/webp'},
    }),
    defineField({
      group: 'layout',
      name: 'navigation',
      type: 'array',
      of: [defineArrayMember({type: 'link'})],
      description: 'Links in the header menu.',
    }),
    defineField({group: 'layout', name: 'headerButton', type: 'link', description: 'The button in the header.'}),
    defineField({group: 'layout', name: 'footerText', type: 'text', rows: 2}),
    defineField({
      name: 'seo',
      title: 'Default SEO',
      type: 'seo',
      group: 'seo',
      description:
        'Used by every page that leaves its own SEO fields empty. Schema markup here goes on every page (for example your Organization).',
      // Pages without their own description (the blog page, most new pages) fall back to this one.
      // Without it they have none, which Google and PageSpeed's SEO check flag.
      validation: (rule) =>
        rule
          .custom((value: {description?: string} | undefined) =>
            value?.description?.trim() ? true : 'Add a default meta description: pages without their own use it.',
          )
          .warning(),
    }),
    defineField({
      group: 'redirects',
      name: 'redirects',
      type: 'array',
      description:
        "Send old URLs to new ones, like Webflow's 301 redirects. Used only when the old URL has no page. Import CSV takes columns source,target (Webflow's format) plus an optional status of 301 or 302, and adds to this list rather than replacing it. Use (.*) as a wildcard: /blog/(.*) to /news/$1.",
      components: {input: RedirectsInput},
      of: [
        defineArrayMember({
          type: 'object',
          name: 'redirect',
          fields: [
            defineField({
              name: 'from',
              type: 'string',
              description: 'The old path, for example /old-about. (.*) matches anything: /blog/(.*)',
              validation: (rule) =>
                rule.required().custom((from) => {
                  if (!from) return true
                  if (!from.startsWith('/') || /\s/.test(from)) return 'Start with / and leave out spaces.'
                  if (from.length > 1 && from.endsWith('/')) return 'Leave off the slash at the end.'
                  return true
                }),
            }),
            defineField({
              name: 'to',
              type: 'string',
              description: 'The new path (/about) or a full URL. With a wildcard, $1 is what (.*) matched: /news/$1',
              validation: (rule) =>
                rule.required().custom((to) => !to || /^(\/|https?:\/\/)/.test(to) || 'Start with / or https://'),
            }),
            defineField({
              name: 'permanent',
              type: 'boolean',
              description: 'On: permanent (301), the usual choice. Off: temporary (302).',
              initialValue: true,
            }),
          ],
          preview: {
            select: {from: 'from', to: 'to', permanent: 'permanent'},
            prepare: ({from, to, permanent}) => ({title: `${from} → ${to}`, subtitle: permanent === false ? '302' : '301'}),
          },
        }),
      ],
    }),
    defineField({
      group: 'integrations',
      name: 'integrations',
      type: 'object',
      description: 'Paste only the ID. These never run in the editor preview.',
      options: {collapsible: false},
      fields: [
        defineField({
          name: 'ga4Id',
          title: 'Google Analytics 4 ID',
          type: 'string',
          placeholder: 'G-XXXXXXXXXX',
          validation: (rule) => rule.regex(/^G-[A-Z0-9]+$/, {name: 'GA4 ID'}).error('Looks like G-XXXXXXXXXX.'),
        }),
        defineField({
          name: 'gtmId',
          title: 'Google Tag Manager ID',
          type: 'string',
          placeholder: 'GTM-XXXXXXX',
          validation: (rule) => rule.regex(/^GTM-[A-Z0-9]+$/, {name: 'GTM ID'}).error('Looks like GTM-XXXXXXX.'),
        }),
        defineField({
          name: 'googleVerification',
          title: 'Google Search Console verification',
          type: 'string',
          description: 'The content value of the HTML tag Google gives you. Pasting the whole tag works too.',
        }),
        defineField({
          name: 'vercelSpeedInsights',
          title: 'Vercel Speed Insights',
          type: 'boolean',
          description:
            "Measures real visitors' page speed (about 1 KB). Turn on Speed Insights in the Vercel project first, or the page shows an error.",
          initialValue: false,
        }),
        defineField({
          name: 'vercelAnalytics',
          title: 'Vercel Web Analytics',
          type: 'boolean',
          description:
            'Visitor counts without cookies, for sites without Google Analytics. Turn on Web Analytics in the Vercel project first.',
          initialValue: false,
          validation: (rule) =>
            rule
              .custom((value, context) => {
                const parent = context.parent as {ga4Id?: string; gtmId?: string} | undefined
                return value && (parent?.ga4Id || parent?.gtmId)
                  ? 'This site already has Google Analytics or Tag Manager. One analytics tool is enough.'
                  : true
              })
              .warning(),
        }),
      ],
    }),
    defineField({
      name: 'customCode',
      title: 'Site-wide custom code',
      type: 'customCode',
      group: 'code',
      description: 'Runs on every page. Pages can add their own code too.',
    }),
  ],
  preview: {prepare: () => ({title: 'Site settings'})},
})
