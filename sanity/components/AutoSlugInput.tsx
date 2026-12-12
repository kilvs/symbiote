import {useEffect, useRef} from 'react'
import {set, useFormValue, type SlugInputProps} from 'sanity'

// "About Us & Team!" -> "about-us-and-team". Also used by the slug field's Generate button.
export function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '') // strip accents: café -> cafe
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 96)
}

// Webflow-style slug: on a new document it follows the title as you type.
// Once someone types in the slug or presses Generate, it stops following.
// An existing slug never changes by itself, because it is a live URL.
export function AutoSlugInput(props: SlugInputProps) {
  const {value, onChange} = props
  const title = useFormValue(['title']) as string | undefined
  const following = useRef(!value?.current)

  useEffect(() => {
    if (!following.current) return
    const current = slugify(title ?? '')
    if (current !== (value?.current ?? '')) onChange(set({_type: 'slug', current}))
  }, [title])

  return props.renderDefault({
    ...props,
    onChange: (patch) => {
      following.current = false
      onChange(patch)
    },
  })
}
