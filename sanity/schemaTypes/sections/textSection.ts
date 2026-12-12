import {TextIcon} from '@sanity/icons/Text'
import {defineField, defineType} from 'sanity'

import {anchorField} from './anchor'
import {backgroundField} from './background'

export const textSection = defineType({
  name: 'textSection',
  title: 'Text',
  type: 'object',
  icon: TextIcon,
  fields: [defineField({name: 'body', type: 'richText'}), backgroundField(), anchorField()],
  preview: {
    select: {blocks: 'body'},
    prepare: ({blocks}) => ({
      title: blocks?.find((block: {_type: string}) => block._type === 'block')?.children?.[0]?.text ?? 'Empty text',
      subtitle: 'Text',
    }),
  },
})
