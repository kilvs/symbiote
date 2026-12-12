import {stegaClean} from '@sanity/client/stega'

// Turns schema markup (JSON text from the Studio, or an object built in code) into the body
// of a <script type="application/ld+json"> tag. Invalid JSON is skipped so it can't break the page.
export function toJsonLd(value: string | object | null | undefined): string | null {
  if (!value) return null
  try {
    const data = typeof value === 'string' ? JSON.parse(stegaClean(value)) : value
    // Escape "<" so the content can never close the script tag early.
    return JSON.stringify(data).replace(/</g, '\\u003c')
  } catch {
    return null
  }
}
