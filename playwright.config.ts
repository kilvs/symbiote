import {defineConfig, devices} from '@playwright/test'

// Accessibility tests (tests/). They check http://localhost:4321 (start npm run dev first), or
// another address: BASE_URL=https://staging.example.com npm run test:a11y
const bypass = process.env.VERCEL_AUTOMATION_BYPASS_SECRET

export default defineConfig({
  testDir: 'tests',
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: process.env.BASE_URL ?? 'http://localhost:4321',
    // Check pages at rest: with motion on, axe can catch text halfway through a fade-in and
    // report its contrast wrongly.
    reducedMotion: 'reduce',
    // On a computer, use the Chrome that's already installed; GitHub installs its own.
    channel: process.env.CI ? undefined : 'chrome',
    // Vercel previews can be password protected; this header lets the tests through.
    extraHTTPHeaders: bypass ? {'x-vercel-protection-bypass': bypass} : {},
  },
  projects: [
    {name: 'desktop', use: {viewport: {width: 1440, height: 900}}},
    {name: 'phone', use: {...devices['Pixel 7'], channel: process.env.CI ? undefined : 'chrome'}},
  ],
})
