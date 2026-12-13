// npm run new:section <name>: scaffold a page-builder section in one go.
//
//   npm run new:section quote
//   npm run new:section "logo strip"        becomes logoStrip / LogoStrip.astro
//
// It writes the five pieces from "Add a section" in README.md:
//   sanity/schemaTypes/sections/<name>.ts       fields (a heading to start), Background, Anchor ID
//   sanity/schemaTypes/sections/index.ts        adds it to the list editors pick from
//   src/components/sections/<Name>.astro        the markup, typed from Sanity
//   src/components/PageBuilder.astro            pairs the type with the component
//   public/studio-thumbnails/<name>.svg         a plain placeholder for the Add menu
// then runs typegen so the new type exists. You still: set the real fields, add a line to
// pageQuery in src/lib/queries.ts if it has links, images or rich text, draw a real
// thumbnail, and run npm run schema:deploy when it is ready.

import {execFileSync} from 'node:child_process'
import {existsSync, readFileSync, writeFileSync} from 'node:fs'

const input = process.argv.slice(2).join(' ').trim()
if (!input) {
  console.error('Give the section a name: npm run new:section "logo strip"')
  process.exit(1)
}

const words = input
  .replace(/([a-z])([A-Z])/g, '$1 $2')
  .split(/[^A-Za-z0-9]+/)
  .filter(Boolean)
  .map((w) => w.toLowerCase())
if (!words.length || /^[0-9]/.test(words[0])) {
  console.error('The name must start with a letter.')
  process.exit(1)
}
const cap = (w) => w[0].toUpperCase() + w.slice(1)
const type = words[0] + words.slice(1).map(cap).join('') // logoStrip
const Component = words.map(cap).join('') // LogoStrip
const title = cap(words.join(' ')) // Logo strip
const cssName = words.join('-') // logo-strip

const paths = {
  schema: `sanity/schemaTypes/sections/${type}.ts`,
  index: 'sanity/schemaTypes/sections/index.ts',
  component: `src/components/sections/${Component}.astro`,
  builder: 'src/components/PageBuilder.astro',
  thumbnail: `public/studio-thumbnails/${type}.svg`,
}

for (const key of ['schema', 'component']) {
  if (existsSync(paths[key])) {
    console.error(`${paths[key]} already exists. Pick another name.`)
    process.exit(1)
  }
}

// 1. Schema
writeFileSync(
  paths.schema,
  `import {BlockElementIcon} from '@sanity/icons/BlockElement'
import {defineField, defineType} from 'sanity'

import {anchorField} from './anchor'
import {backgroundField} from './background'

export const ${type} = defineType({
  name: '${type}',
  title: '${title}',
  type: 'object',
  icon: BlockElementIcon,
  groups: [{name: 'content', default: true}, {name: 'design'}],
  fields: [
    defineField({name: 'heading', type: 'string', group: 'content', validation: (rule) => rule.required()}),
    backgroundField('design'),
    anchorField('design'),
  ],
  preview: {
    select: {title: 'heading'},
    prepare: ({title}) => ({title, subtitle: '${title}'}),
  },
})
`,
)

// 2. Section list
let index = readFileSync(paths.index, 'utf8')
const lastImport = [...index.matchAll(/^import .*$/gm)].at(-1)
index =
  index.slice(0, lastImport.index + lastImport[0].length) +
  `\nimport {${type}} from './${type}'` +
  index.slice(lastImport.index + lastImport[0].length)
index = index.replace(/export const sections = \[([^\]]*)\]/, (_, list) => `export const sections = [${list.trim()}, ${type}]`)
writeFileSync(paths.index, index)

// 3. Component
writeFileSync(
  paths.component,
  `---
import type {SectionOf} from '../../lib/types'

type Props = SectionOf<'${type}'>

const {heading} = Astro.props
---

<section class="section">
  <div class="container ${cssName}_inner stack">
    <h2>{heading}</h2>
  </div>
</section>

<style>
  /* Only the layout unique to this section. Colours, type and spacing come from global.css. */
</style>
`,
)

// 4. PageBuilder registration
let builder = readFileSync(paths.builder, 'utf8')
const lastSectionImport = [...builder.matchAll(/^import .* from '\.\/sections\/.*$/gm)].at(-1)
builder =
  builder.slice(0, lastSectionImport.index + lastSectionImport[0].length) +
  `\nimport ${Component} from './sections/${Component}.astro'` +
  builder.slice(lastSectionImport.index + lastSectionImport[0].length)
builder = builder.replace(/\n\} satisfies Record<Section\['_type'\]/, `\n  ${type}: ${Component},\n} satisfies Record<Section['_type']`)
writeFileSync(paths.builder, builder)

// 5. Thumbnail placeholder
if (!existsSync(paths.thumbnail)) {
  writeFileSync(
    paths.thumbnail,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400"><rect width="600" height="400" fill="#f4f3ef"/><rect x="170" y="180" width="260" height="26" rx="4" fill="#2f5d50"/></svg>\n`,
  )
}

// 6. Types
console.log(`Scaffolded "${title}" (${type}). Running typegen...`)
execFileSync('npm', ['run', 'typegen'], {stdio: 'inherit'})

console.log(`
Done. Files:
  ${paths.schema}
  ${paths.component}
  ${paths.thumbnail}
  (registered in ${paths.index} and ${paths.builder})
Next:
  1. Set the real fields in the schema, the markup in the component.
  2. Links, images or rich text? Add a "${type}" line to pageQuery in src/lib/queries.ts (copy the cta one).
  3. npm run typegen && npm run check
  4. npm run schema:deploy when it is ready.
`)
