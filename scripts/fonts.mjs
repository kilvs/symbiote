// Converts every font in fonts-original/ to WOFF2 and WOFF in src/assets/fonts/, keeping only the
// Latin characters a site uses (much smaller files). Run: npm run fonts
// Add --all to keep every character (for a site in another script, like Greek or Vietnamese).
import {mkdir, readdir, readFile, writeFile} from 'node:fs/promises'
import {extname, join, parse} from 'node:path'

import subsetFont from 'subset-font'

const INPUT = 'fonts-original'
const OUTPUT = 'src/assets/fonts'
const keepAll = process.argv.includes('--all')

// Basic Latin, Latin-1 (accents like é, ñ), Latin Extended-A, and common punctuation and symbols.
const LATIN = [
  [0x20, 0x7e], [0xa0, 0x17f], [0x2000, 0x206f], [0x20ac, 0x20ac], [0x2122, 0x2122], [0x2190, 0x2193],
]
  .flatMap(([from, to]) => Array.from({length: to - from + 1}, (_, i) => String.fromCodePoint(from + i)))
  .join('')
// Every character in the font's usual range, skipping the surrogate block that isn't real text.
const EVERYTHING = Array.from({length: 0xffff - 0x20}, (_, i) => 0x20 + i)
  .filter((code) => code < 0xd800 || code > 0xdfff)
  .map((code) => String.fromCodePoint(code))
  .join('')

const files = (await readdir(INPUT).catch(() => [])).filter((file) =>
  ['.ttf', '.otf', '.woff', '.woff2'].includes(extname(file).toLowerCase()),
)
if (!files.length) {
  console.log(`No fonts found. Put the .ttf or .otf files in ${INPUT}/ and run this again.`)
  process.exit(0)
}

await mkdir(OUTPUT, {recursive: true})
for (const file of files) {
  const original = await readFile(join(INPUT, file))
  const name = parse(file).name
  const sizes = []
  for (const format of ['woff2', 'woff']) {
    const font = await subsetFont(original, keepAll ? EVERYTHING : LATIN, {targetFormat: format})
    await writeFile(join(OUTPUT, `${name}.${format}`), font)
    sizes.push(`${format} ${(font.length / 1024).toFixed(0)} KB`)
  }
  console.log(`${file} (${(original.length / 1024).toFixed(0)} KB) -> ${sizes.join(', ')}`)
}
console.log(`Done. Fonts are in ${OUTPUT}/. Set them up in astro.config.mjs (see docs/performance.md).`)
