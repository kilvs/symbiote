import {CodeIcon} from '@sanity/icons/Code'
import {defineField, defineType} from 'sanity'

// Like Webflow's custom code: tracking scripts, chat widgets, verification tags.
// Raw code can break the site, so only Administrators see these fields.
// It never runs in the Studio preview, so editing doesn't count as visits.
const adminsOnly = ({currentUser}: {currentUser?: {roles: {name: string}[]} | null}) =>
  !currentUser?.roles.some((role) => role.name === 'administrator')

export const customCode = defineType({
  name: 'customCode',
  title: 'Custom code',
  type: 'object',
  icon: CodeIcon,
  hidden: adminsOnly,
  options: {collapsible: false},
  fields: [
    defineField({
      name: 'head',
      title: 'Head code',
      type: 'text',
      rows: 6,
      description: 'Added inside <head>. For analytics, tag managers and site verification.',
    }),
    defineField({
      name: 'footer',
      title: 'Footer code',
      type: 'text',
      rows: 6,
      description: 'Added before </body>. For chat widgets and scripts that can load last.',
    }),
  ],
})
