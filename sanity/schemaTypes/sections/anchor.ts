import {defineField} from 'sanity'

// Lowercase words joined by dashes: "contact", "our-team".
export const anchorPattern = /^[a-z0-9]+(-[a-z0-9]+)*$/

// Gives a section an ID so links can jump to it, like Webflow's element ID: a section with the
// Anchor ID "contact" is reached by /#contact, or "Page" link > Section on that page.
export const anchorField = (group?: string) =>
  defineField({
    name: 'anchorId',
    title: 'Anchor ID',
    type: 'string',
    group,
    description: 'Optional. Lets links jump to this section, e.g. "contact" for /#contact. Lowercase letters, numbers and dashes.',
    validation: (rule) =>
      rule.custom((value) => !value || anchorPattern.test(value) || 'Use lowercase letters, numbers and dashes, like "our-team".'),
  })
