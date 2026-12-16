# Speed, accessibility and SEO

Target on every page, mobile and desktop, in [PageSpeed Insights](https://pagespeed.web.dev):

| Score | Target |
|---|---|
| Performance | 90 to 100 (aim for 99) |
| Accessibility | 100 (colour contrast can drop it when the brand colours are low contrast: flag it, don't change the brand) |
| Best Practices | 100 |
| SEO | 100 |

The demo site scores 98 to 100 for Performance and 100 for the rest (Lighthouse 12, local
production build, 13th Dec 2026). Keep it there.

## What the starter already does

- **Almost no JavaScript for visitors.** Pages are plain HTML and CSS. The scripts are small and
  run after the page shows: the phone menu, the scroll reveal (`Motion.astro`) and hover
  prefetch. Preview tools load only for editors.
- **Next page loads on hover** (Astro `prefetch`), so clicks feel instant. A link that changes
  something when opened (like Exit preview) gets `data-astro-prefetch="false"`.
- **CSS is inlined** in each page (`build.inlineStylesheets`), so nothing blocks the first paint.
- **HTML, CSS and JS are minified** at build time (Astro's `compressHTML` is on by default, Vite
  minifies the rest). Vercel serves them compressed (Brotli or gzip). Use `{/* */}` comments in
  `.astro` files: `<!-- -->` comments are sent to every visitor.
- **Images** (all through `src/lib/images.ts`):
  - Sanity's CDN serves each image as **AVIF** or **WebP** (whichever the browser takes) and at
    the size asked for. The original upload is never sent to visitors.
  - Every image has `width` and `height` (no layout shift), `srcset` widths and a `sizes` value
    that matches the layout, so phones download small files.
  - The first section's image is the main one: `loading="eager"` and `fetchpriority="high"`.
    On a list (the blog page, a Post List at the top), the first card's image is.
    Every other image is `loading="lazy"`. `decoding="async"` on all.
  - `<link rel="preconnect">` to `cdn.sanity.io` so the main image starts sooner.
  - The Studio warns (doesn't block) when an upload is over 2 MB or 3200 px (`sanity/imageCheck.ts`).
- **Links:** links to other websites open in a new tab with `rel="noopener"` on their own
  (`src/lib/links.ts`). Links within the site stay in the same tab.
- **Accessibility:** a "Skip to content" link, one `h1` per page, headings in order, `alt` on
  images (empty for decoration), `aria-label`, `aria-expanded` and `aria-controls` on the menu
  button, `lang` on `<html>`, visible focus.
- **SEO:** title, description, canonical, Open Graph, sitemap, robots, JSON-LD schema.

## Rules when adding a section or component

- Images: use `SanityImage` with `width`, `height`, `widths={imageWidths}`, a `sizes` from
  `imageSizes` (add one if the layout is new) and `{...imageLoading(priority)}`. Take the
  `priority` prop so the image loads first when the section is at the top of a page.
- Use the right tag first (`button`, `a`, `nav`, `h2`), ARIA only for what the tag can't say.
  Icon-only buttons and links get an `aria-label`. Decorative icons get `aria-hidden="true"`.
- Headings follow the page outline: a section's heading is `h2`, items inside it `h3`, or `h2`
  when the section has no heading. Only the Hero has an `h1`; a page without one gets a hidden
  `h1` with its title (`PageBuilder.astro`).
- `<iframe>` embeds get a `title` and `loading="lazy"`.
- Fonts: use Astro's Fonts API (see "Fonts" below), never a Google Fonts `<link>`.
- No new client-side JavaScript or third-party script without a reason. Each one costs points.

## Fonts

The starter uses the system font (nothing to download). When a design has brand fonts, add them
with Astro's built-in Fonts API (`fonts` in `astro.config.mjs`, docs:
https://docs.astro.build/en/guides/fonts/):

- **Google Fonts or Fontsource:** Astro downloads the files at build time and serves them from the
  site itself, as **WOFF2** by default (`formats: ['woff2']`). No request to Google, no cookie
  banner issue. Only the weights, styles and subsets you list are kept (e.g. `weights: [400, 700]`,
  `subsets: ['latin']`).
- **Font files from a design or the client** (TTF, OTF, from Figma or anywhere): every file is
  converted before the site uses it. Never put a TTF or OTF in `src/` or `public/`.
  1. Copy the originals into `fonts-original/` (Git ignores it; originals stay on your machine).
     Check the licence allows web use.
  2. Run `npm run fonts`. Each font becomes **WOFF2** and **WOFF** in `src/assets/fonts/`, cut down
     to Latin characters (e.g. General Sans: 108 KB TTF to 31 KB WOFF2). Add `-- --all` to keep
     every character, for sites in other scripts.
  3. Add them with the `local` provider, WOFF2 listed first. Browsers use WOFF2; WOFF is the
     fallback for very old ones and is never downloaded otherwise.
- Astro adds `font-display: swap` and a matched fallback font (same size as the real one), so
  text shows at once and doesn't jump when the font arrives.
- Place `<Font cssVariable="--font-body" preload />` (from `astro:assets`) in the layout's
  `<head>`, and preload only the fonts used above the fold, usually one or two files.
- Point the tokens at them in `global.css`: `--font-body: var(--font-...)`.
- Keep it to two families and four files or fewer. Each extra file costs speed.

## Motion

See [`docs/motion.md`](motion.md). The strict rule: nothing in the first screen starts hidden.

## Iframes and embeds (YouTube, Vimeo, Google Maps, forms, booking widgets)

An iframe loads a whole other website inside the page, often 500 KB to 1 MB of scripts. It's the
quickest way to lose PageSpeed points.

- **Videos and maps: load on click.** Show a still image (the video thumbnail or a map
  screenshot) with a play or "View map" button, and swap in the iframe only when it's clicked.
  Visitors who never press play download nothing extra. This is the biggest saving.
- **Every iframe:** `title` (names it for screen readers; Lighthouse checks it), `loading="lazy"`,
  and a box with a fixed `aspect-ratio` (e.g. 16 / 9) so nothing jumps when it loads.
- **YouTube:** use `youtube-nocookie.com/embed/...` (no tracking cookies until play).
  **Vimeo:** add `?dnt=1`.
- **Limit what it can do:** `allow` only what it needs (e.g. `allow="autoplay; fullscreen"` for
  video) and `referrerpolicy="strict-origin-when-cross-origin"`.
- **Below the fold only** where possible. An iframe in the first screen can't be lazy.
- **Prefer a link or a native element:** a self-hosted short clip uses `<video>` with
  `preload="none"` and a `poster` image; a map can be a static image linking to Google Maps.
- Embed codes pasted into Custom code follow the same rules: add `title` and `loading="lazy"`.

## Media files

- Images: upload the best version you have, up to 3200 px and 2 MB. Sanity makes the AVIF and
  WebP copies, so there is no need to convert first. Logos and icons: SVG.
- Videos: Sanity does **not** compress or convert video files. Compress before uploading
  (H.264 MP4 or WebM, under about 5 MB for a background clip), or host on a video service
  (Mux has a Sanity plugin, or YouTube/Vimeo for long videos).

## How to check

Run PageSpeed Insights on the live or staging URL (mobile and desktop) for the homepage, one
inner page and one blog post. Until launch, `robots.txt` blocks crawlers (previews always do), so
SEO there scores below 100 for "Page is blocked from indexing" only. That is expected: read the
other SEO checks, and check SEO again on the live domain after `PUBLIC_INDEXABLE=true`. Push a branch to get a Vercel preview URL if the change isn't live
yet (there is no local preview server with the Vercel adapter). **Never judge speed on
`npm run dev`:** it serves unminified files plus Astro's dev toolbar,
so Lighthouse there scores in the 50s to 60s and flags "Minify JavaScript", "Reduce unused
JavaScript", "Duplicated JavaScript", "No compression" and a long network tree. None of those
exist on the built site.

## Baseline (the demo site, 13th Dec 2026)

PageSpeed Insights on the live demo: **100 for Performance, Accessibility, Best Practices and
SEO, on mobile and desktop.** About 64 KiB in total, one script for visitors (1.65 KiB, hover
prefetch), no layout shift, the largest element painted in about 1.5s on PageSpeed's simulated slow phone.
A build that scores below this has added weight: find out what before shipping.

Warnings you will still see, and why they're fine:
- **Network dependency tree** (Unscored): the page loads, then fetches the 1.65 KiB prefetch
  script. It is a module script, so it never holds up drawing the page or the largest element.
  The only way to clear it is to turn off hover prefetch, which makes clicks slower. Keep it.
- **Document request latency** on a local server: the local server doesn't compress; Vercel
  does (Brotli).
