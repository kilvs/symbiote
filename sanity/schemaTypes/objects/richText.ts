import {defineArrayMember, defineType} from 'sanity'

// Webflow's Rich Text field. Stored as structured JSON (Portable Text), not HTML.
export const richText = defineType({
  name: 'richText',
  title: 'Rich text',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        {title: 'Paragraph', value: 'normal'},
        {title: 'Heading 2', value: 'h2'},
        {title: 'Heading 3', value: 'h3'},
        {title: 'Heading 4', value: 'h4'},
        {title: 'Quote', value: 'blockquote'},
      ],
      marks: {
        decorators: [
          {title: 'Bold', value: 'strong'},
          {title: 'Italic', value: 'em'},
        ],
        annotations: [
          {
            name: 'link',
            title: 'Link',
            type: 'object',
            fields: [
              {name: 'href', title: 'URL', type: 'url', validation: (rule) =>
                rule.uri({allowRelative: true, scheme: ['http', 'https', 'mailto', 'tel']})},
              {name: 'newTab', title: 'Open in new tab', type: 'boolean'},
            ],
          },
        ],
      },
    }),
    defineArrayMember({type: 'imageWithAlt'}),
  ],
})
