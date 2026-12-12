// Finds broken links: opens the homepage, follows every link on the site, and checks each one,
// including links to other websites and images. Run: npm run check:links
// Checks http://localhost:4321 (start npm run dev first), or another address:
//   BASE_URL=https://staging.example.com npm run check:links
import {LinkChecker} from 'linkinator'

const base = (process.env.BASE_URL ?? 'http://localhost:4321').replace(/\/$/, '')
// Vercel previews can be password protected; this header lets the check through.
const bypass = process.env.VERCEL_AUTOMATION_BYPASS_SECRET
const headers = bypass ? {'x-vercel-protection-bypass': bypass} : {}

const result = await new LinkChecker().check({
  path: base,
  recurse: true,
  retry: true,
  timeout: 15000,
  headers,
  // Not pages to check: the Studio, the preview switches, Vercel's own scripts, the dev server's
  // internal files (when run against npm run dev), and example.com, the placeholder domain.
  linksToSkip: async (link) =>
    [`${base}/admin`, `${base}/api/`, `${base}/_vercel/`, `${base}/@`, `${base}/node_modules/`, `${base}/src/`].some(
      (start) => link.startsWith(start),
    ) || /^https?:\/\/(www\.)?example\.(com|org|net)\b/.test(link),
})

const broken = result.links.filter((link) => link.state === 'BROKEN')
const checked = result.links.filter((link) => link.state !== 'SKIPPED').length
if (!broken.length) {
  console.log(`No broken links (${checked} checked on ${base}).`)
  process.exit(0)
}
console.log(`${broken.length} broken link(s) out of ${checked}:`)
for (const link of broken) console.log(`  ${link.status ?? 'no response'}  ${link.url}\n        on ${link.parent}`)
process.exit(1)
