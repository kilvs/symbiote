# Webflow to Astro + Sanity

How each Webflow idea maps onto this starter. Different tools, same jobs.

| Webflow | Here | Where |
|---|---|---|
| Designer canvas | Studio **Visual** tab: the real page with click-to-edit | `/admin` |
| Editor mode | The same Visual tab, or the **Content** tab for plain forms | `/admin` |
| Static page | A **Page** document: a stack of sections | `sanity/schemaTypes/documents/page.ts` |
| Page settings | Tabs on each page: **Settings** (URL), **SEO** (meta title, description, share image, schema markup, hide from search), **Custom code** | `page.ts`, `seo.ts` |
| Site settings | The **Site settings** document, under Config: name, nav, header button, footer, default SEO, site-wide schema and custom code | `settings.ts` |
| Schema markup (JSON-LD) | **SEO** tab: paste the JSON. Site settings for site-wide schema (Organization). Blogs add Article schema on their own | `seo.ts`, `blog/[slug].astro` |
| Custom code (head and footer) | **Custom code** tab, site-wide in Site settings and per page. Admins only, and never runs in the editor preview | `customCode.ts`, `Layout.astro` |
| Navbar and footer | Built from each project's design in code (`Header.astro`, `Footer.astro`). Logo, menu links, button and footer text are fields in **Site settings > Header & footer** | `settings.ts` |
| Pages, CMS and settings panels | Studio sidebar groups: **Pages**, **CMS / Collections**, **Config** | `sanity/structure.ts` |
| Components | **Sections**: a schema (fields) plus an Astro component (looks) | `sanity/schemaTypes/sections/`, `src/components/sections/` |
| Component properties | The section's fields | same |
| Variants | Option fields in the section's **Design** tab (layout, theme, columns) | e.g. `hero.ts` |
| Add panel | The section menu with thumbnails | `public/studio-thumbnails/` |
| CMS collection | A document type (Blogs) | `post.ts` |
| Collection template page | A route file | `src/pages/blog/[slug].astro` |
| Collection list | The **Latest posts** section | `postList.ts` |
| Variables | CSS custom properties | `src/styles/global.css` |
| Classes and the style panel | CSS in each component, in code | `src/components/` |
| Interactions | Code (CSS transitions or GSAP) | |
| Publish | **Publish** button per document. Live on the next page load, no rebuild | |
| Staging | Drafts, previewed in the Visual tab. Vercel preview URLs for code changes | |
| Backups and versions | Document history (3 days Free, 90 days Growth) and Git for code | |
| Auto sitemap | Built from Sanity on each request | `src/pages/sitemap.xml.ts` |
| Global canonical URL | **Site settings > General > Site URL**. Every page gets a canonical tag on that domain; a page can point elsewhere in its SEO tab | `settings.ts`, `Layout.astro` |
| Favicon and webclip | **Site settings > General** | `settings.ts` |
| Site language | **Site settings > General > Language** (`en`, `en-AU`): sets `<html lang>` and `og:locale` | `settings.ts` |
| 301 redirects | **Site settings > Redirects**: old path, new path or URL, 301 or 302, `(.*)` wildcards, CSV import and export. Used when the old URL has no page | `docs/redirects.md` |
| Integrations (Google Analytics, Tag Manager, Search Console) | **Site settings > Integrations**: paste the ID. Skipped in the editor preview | `Layout.astro` |
| Editors and roles | Sanity members and roles | sanity.io/manage |
| Forms | Not included | `BACKLOG.md` |
| 301 redirects | Not included yet | `BACKLOG.md` |
| Localization | Plugin | `BACKLOG.md` |

## Can we build components in Astro and drop them into pages in Sanity?

Yes, that is how this starter works. A developer builds a section once: its fields in Sanity,
its markup in Astro. Editors then add it to any page as many times as they like, fill in the
fields, and drag it up or down. Seven sections ship with the starter (Hero, Text, Image and
text, Card grid, Call to action, FAQ, Latest posts). A new one takes about six small steps
(`README.md`, "Add a section").

The difference from Webflow is where design happens. Editors can't restyle a section freely.
They choose from the options the developer exposes (light or dark, image left or right). That
keeps every page on-brand.

## What the visual editor can and can't do here

Tested in the browser on 13th Dec 2026.

- **Can:** show drafts on the real page; click any text to open its field; see typing appear
  on the page as you type; duplicate, remove, move (up, down, top, bottom) or insert sections
  from a right-click menu on the page; add sections from a thumbnail menu; switch pages.
- **Drag to reorder:** each section has a drag handle on the page. Not yet confirmed by hand;
  the menu's Move options do the same job.
- **Never:** drag elements around freely or change styles. That stays in code.

Live typing uses an experimental option in Sanity's Astro integration (`experimental_refreshStrategy="in-place"`
in `src/layouts/Layout.astro`). Without it the preview reloads after each edit and can miss
fast typing. Next.js has this built in; Astro sends less JavaScript and is simpler to work in.
