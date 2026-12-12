import {visionTool} from '@sanity/vision'
import {defineConfig} from 'sanity'
import {presentationTool} from 'sanity/presentation'
import {structureTool} from 'sanity/structure'

import {dataset, projectId} from './sanity/env'
import {resolve} from './sanity/presentation'
import {schemaTypes} from './sanity/schemaTypes'
import {structure} from './sanity/structure'

// The Studio, served by the website at /admin.
export default defineConfig({
  name: 'default',
  title: 'Website',
  projectId,
  dataset,
  plugins: [
    // "Visual" tab first: the page preview with click-to-edit, closest to the Webflow Designer.
    presentationTool({
      title: 'Visual',
      resolve,
      previewUrl: {
        initial: '/',
        previewMode: {enable: '/api/draft-mode/enable', disable: '/api/draft-mode/disable'},
      },
    }),
    structureTool({title: 'Content', structure}),
    // GROQ playground for developers.
    visionTool(),
  ],
  schema: {types: schemaTypes},
  document: {singletons: ['settings']},
})
