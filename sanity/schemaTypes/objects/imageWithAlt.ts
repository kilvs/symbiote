import {ImageIcon} from '@sanity/icons/Image'
import {defineField, defineType} from 'sanity'

import {largeImageWarning} from '../../imageCheck'

// An image with required alt text and a hotspot, so crops keep the subject in frame.
export const imageWithAlt = defineType({
  name: 'imageWithAlt',
  title: 'Image',
  type: 'image',
  icon: ImageIcon,
  options: {hotspot: true},
  validation: largeImageWarning,
  fields: [
    defineField({
      name: 'alt',
      title: 'Alt text',
      type: 'string',
      description: 'Describe the image for screen readers. Leave empty only for decoration.',
    }),
  ],
})
