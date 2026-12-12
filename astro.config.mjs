import react from '@astrojs/react'
import vercel from '@astrojs/vercel'
import sanity, {sanityImageService} from '@sanity/astro'
import {defineConfig, envField} from 'astro/config'

import {apiVersion, dataset, projectId, studioPath} from './sanity/env'

// Vercel sets this on deploys (your custom domain once added). Used for canonical URLs and the sitemap.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL

export default defineConfig({
  site: productionHost ? `https://${productionHost}` : 'http://localhost:4321',
  // Pages render on each request so editors can preview drafts (Visual Editing needs this).
  output: 'server',
  // The CSS is small (about 4 KB compressed), so it goes inside each page instead of a separate
  // file the browser must download before showing anything. Faster first paint, better PageSpeed.
  build: {inlineStylesheets: 'always'},
  // When a visitor hovers or taps a link, the next page starts loading, so the click feels
  // instant. Runs after the page has loaded, so it doesn't affect PageSpeed.
  prefetch: {prefetchAll: true, defaultStrategy: 'hover'},
  adapter: vercel(),
  image: {service: sanityImageService()},
  env: {
    schema: {
      SANITY_API_READ_TOKEN: envField.string({context: 'server', access: 'secret', optional: true}),
    },
  },
  integrations: [
    sanity({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
      studioBasePath: studioPath,
      stega: {studioUrl: studioPath},
    }),
    react(),
  ],
  vite: {
    // The visual editor's overlay script needs these pre-bundled in dev, or it fails to start.
    // From Sanity's Astro guide; production builds don't need them.
    optimizeDeps: {
      include: [
        'react/compiler-runtime',
        'react/jsx-runtime',
        'lodash/isObject.js',
        'lodash/groupBy.js',
        'lodash/keyBy.js',
        'lodash/partition.js',
        'lodash/sortedIndex.js',
      ],
    },
  },
})
