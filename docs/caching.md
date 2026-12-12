# Page caching (off by default)

Right now every page is built fresh on each visit: Vercel runs the site's code and fetches the
content from Sanity's CDN. That keeps things simple and always up to date, and it is fast enough
for most small sites. Caching makes pages load faster, but adds a moving part, so turn it on only
when a site needs it.

## 1. Check whether the site needs it

On the live (production) site:

- Run [PageSpeed Insights](https://pagespeed.web.dev) on the homepage and a few other pages, or
  open Vercel > the project > **Speed Insights**.
- Look at **Time to First Byte (TTFB)**: how long the server takes before the page starts arriving.
- **Under about 0.8 s on mobile:** leave caching off.
- **Often over 0.8 s,** or the first visit after a quiet spell is slow: turn caching on.

## 2. Turn it on

Vercel keeps each page for a set time and serves the saved copy instantly, rebuilding it in the
background when it expires (Incremental Static Regeneration).

1. Make a random secret of at least 32 characters, for example with `openssl rand -hex 32`.
2. Add it in Vercel > the project > Settings > Environment Variables as `VERCEL_ISR_BYPASS_TOKEN`
   (Production and Preview), and to your local `.env`. Add the name to `.env.example` too.
3. In `astro.config.mjs`, give the adapter the `isr` option:

   ```js
   adapter: vercel({
     isr: {
       // Pages are rebuilt at most once a minute after someone publishes.
       expiration: 60,
       // Editors in preview send this token, so they always see drafts, never the cached page.
       bypassToken: process.env.VERCEL_ISR_BYPASS_TOKEN,
       // Never cache the Studio or the preview switches.
       exclude: [/^\/admin/, /^\/api\//],
     },
   }),
   ```

4. Make preview skip the cache. In `src/pages/api/draft-mode/enable.ts`, next to the draft cookie,
   also set Vercel's bypass cookie:

   ```ts
   cookies.set('__prerender_bypass', process.env.VERCEL_ISR_BYPASS_TOKEN!, {
     path: '/', httpOnly: true, sameSite: 'lax', secure: true, maxAge: 60 * 60 * 8,
   })
   ```

   and delete it in `disable.ts` with `cookies.delete('__prerender_bypass', {path: '/'})`.
5. Deploy to staging and check:
   - Publish a change: the live page shows it within about a minute.
   - Open the page in the Studio's Visual tab: drafts still show and update as you type.
   - TTFB is lower than before.

## 3. What changes for editors

Published changes take up to the `expiration` time (60 seconds above) to appear, instead of
instantly. Previews in the Studio are not affected. For instant updates, a Sanity webhook can ask
Vercel to rebuild a page the moment it is published; add that only if the delay is a problem.

## Turning it off again

Remove the `isr` option and the bypass cookie lines, then redeploy.
