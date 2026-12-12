// Image loading and sizes in one place, so every section follows the same rules.

/**
 * The page's main image (in the first section) loads first, at high priority: it's usually what
 * Google measures as the Largest Contentful Paint. Every other image waits until it's near the screen.
 */
export function imageLoading(priority = false) {
  return priority ? ({loading: 'eager', fetchpriority: 'high'} as const) : ({loading: 'lazy'} as const)
}

/** Widths to generate. The browser picks the smallest one that fills the space on that screen. */
export const imageWidths = [400, 640, 960, 1280, 1600]

/** How wide each kind of image shows, matching the CSS breakpoints (container 75rem). */
export const imageSizes = {
  half: '(min-width: 80rem) 37rem, (min-width: 62rem) 50vw, 100vw',
  full: '(min-width: 80rem) 75rem, 100vw',
  // 46rem is --width-text in global.css (CSS variables can't be read here).
  article: '(min-width: 48rem) 46rem, 100vw',
  card: (columns = 3) =>
    `(min-width: 80rem) ${Math.round(75 / columns)}rem, (min-width: 62rem) ${Math.round(100 / columns)}vw, (min-width: 48rem) 50vw, 100vw`,
}
