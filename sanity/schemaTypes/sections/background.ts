import {defineField} from 'sanity'

// Every section can sit on the page colours or swap them (light on dark becomes dark on light),
// so neighbouring sections can stand apart. Swapping is the .is-inverted class in global.css.
export const backgroundField = (group?: string) =>
  defineField({
    name: 'background',
    type: 'string',
    group,
    description: 'Inverted swaps the colours, so a section stands apart from its neighbours.',
    initialValue: 'default',
    options: {
      layout: 'radio',
      direction: 'horizontal',
      list: [
        {title: 'Default', value: 'default'},
        {title: 'Inverted', value: 'inverted'},
      ],
    },
  })
