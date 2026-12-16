# Symbiote

**The Astro + Sanity Starter Kit.** Like a symbiote, it bonds with each brand and takes its
shape: the core stays the same (Studio, page builder, speed, checks), and the brand's design
gives it its look.

> **Symbiote isn't an out-of-the-box website.** It's an out-of-the-box base for developers and AI
> agents to build custom sites on. The demo pages, the dark theme and the hero graphic are
> placeholders, replaced by each project's own sections and design.

A small base for marketing sites: **Astro** draws the pages, **Sanity** holds the content,
**Vercel** hosts it. Editors build pages from ready-made sections and edit them on the page in
the Studio's **Visual** tab, the closest thing to the Webflow Designer.

- Website: `http://localhost:4321`
- Studio (the CMS): `http://localhost:4321/admin`

## Setup on a new machine

Full step-by-step manual for Mac and Windows, including where to get the API key:
**[docs/SETUP.md](docs/SETUP.md)**. The short version, with Node 22.12 or later:

```bash
npm install
cp .env.example .env          # then fill in SANITY_API_READ_TOKEN (see the comment in the file)
npx sanity login              # once per machine
npm run dev
```

## New site from this starter

1. On GitHub, open the starter repo and press **Use this template > Create a new repository**. The
   new repo starts with one clean commit, no history, and keeps Dependabot and the workflows.
   Clone it, then:
2. `npx sanity login` once per machine, then `npm run setup` (asks for the project name; or
   `npm run setup -- --name "<Client name>" --org <organization id>`). It creates the Sanity
   project, writes its ID into `sanity/env.ts`, allows `localhost:4321`, saves a Viewer preview
   token in `.env` and deploys the schema. `--seed` also imports the demo content.
3. Commit `sanity/env.ts`. `.env` stays on the machine.

The same by hand: `npx sanity projects create`, put the ID in `sanity/env.ts`,
`npx sanity cors add http://localhost:4321 --credentials`, a Viewer token from sanity.io/manage >
API > Tokens into `.env`, then `npm run schema:deploy`.

## Scripts

| Command | What it does |
|---|---|
| `npm run setup` | New project in one go: Sanity project, `sanity/env.ts`, CORS, preview token in `.env`, schema deploy (`--seed` adds the demo content) |
| `npm run new:section "<name>"` | Scaffold a section: schema, component, registration, thumbnail, typegen |
| `npm run dev` | Website and Studio on localhost:4321 |
| `npm run build` | Production build, as Vercel runs it |
| `npm run check` | Type check every file |
| `npm run typegen` | Regenerate `src/sanity.types.ts` after changing a schema or query |
| `npm run schema:deploy` | Send the content model to Sanity, for the MCP server and AI agents |
| `npm run seed` | Import the Symbiote demo content (replaces documents with the same IDs) |

## Where things live

```
sanity/                 The CMS side
  env.ts                Project ID and dataset (public values)
  schemaTypes/
    documents/          page, post (blog), settings (site settings)
    objects/            link, seo, image with alt, rich text
    sections/           one file per page-builder section
  structure.ts          The Studio sidebar
  presentation.ts       Which URL shows which document, for the Visual tab
sanity.config.ts        The Studio, served at /admin
src/                    The website side
  components/sections/  One Astro component per section
  components/PageBuilder.astro   Pairs each section type with its component
  layouts/Layout.astro  <head>, SEO, schema markup, custom code, header, footer
  lib/queries.ts        Every GROQ query (what each page asks Sanity for)
  lib/sanity.ts         Fetches published content, or drafts in preview
  pages/                Routes: [...slug] for pages, blog/ for posts, sitemap, robots
  styles/global.css     Design tokens (colours, type, spacing) and base styles
docs/                   Field reference, Webflow comparison, AI agents
```

## Add a section (a "component")

Each section has two halves with the same name: a schema in Sanity (its fields) and an Astro
component (how it looks).

Quickest: `npm run new:section "quote"` writes steps 1, 3, 4, 5 and 6 for you, then fill in the
fields and markup. By hand:

1. **Schema:** copy `sanity/schemaTypes/sections/cta.ts` to `quote.ts`, rename `name: 'quote'`,
   set its fields. Keep `backgroundField()` and `anchorField()` (copied from `cta.ts`), so every
   section has the Background option and an Anchor ID. Add it to the list in
   `sanity/schemaTypes/sections/index.ts`.
2. **Query:** if it has links, images or rich text, add a line for it in `pageQuery` in
   `src/lib/queries.ts` (copy the `cta` line). Plain text fields need nothing.
3. **Types:** `npm run typegen`.
4. **Component:** copy `src/components/sections/Cta.astro` to `Quote.astro`, set
   `type Props = SectionOf<'quote'>`, write the markup.
5. **Register:** add `quote: Quote` to `components` in `src/components/PageBuilder.astro`.
   TypeScript fails `npm run check` until you do.
6. **Thumbnail:** add `public/studio-thumbnails/quote.svg` for the Add menu.
7. `npm run schema:deploy` when it is ready.

## How preview works

Visitors get published content from Sanity's CDN. When an editor opens the Visual tab, the
Studio proves who they are to `/api/draft-mode/enable`, which sets a signed cookie. With that
cookie the site shows drafts and adds invisible markers that make every field clickable. The
cookie never reaches other visitors, and those pages are never cached.

## Branches

`main` is production, `staging` is the staging site. Work lands on `staging` first and reaches
`main` through a pull request. Details in [docs/SETUP.md](docs/SETUP.md#branches-staging-and-production).

## Deploy (Vercel)

1. In Vercel, **Add New > Project** and import the GitHub repo (an agent with the Vercel MCP can
   do it on your word). No build settings needed. Every push to `main` deploys production.
2. Add `SANITY_API_READ_TOKEN` under Project > Settings > Environment Variables (the same value
   as in `.env`), then redeploy. The public site works without it; draft preview needs it.
3. Let the Studio log in from the live address:
   `npx sanity cors add https://your-site.vercel.app --credentials` (again for a custom domain).
4. For the checks on each deployment, add the GitHub secret `VERCEL_AUTOMATION_BYPASS_SECRET`
   ([`docs/quality.md`](docs/quality.md)).
5. **At launch**, open the site to search engines: add `PUBLIC_INDEXABLE=true` to the Vercel
   **Production** environment, then redeploy. Until then `robots.txt` returns `Disallow: /`, so
   Google can't index it (previews and staging always stay blocked). Check
   `https://your-domain/robots.txt` shows `Allow: /` afterwards.
6. Fill in **Site settings > SEO > Meta description**. Pages without their own description use
   it; without it they have none, and PageSpeed's SEO check drops.

**Once per account vs per project.** The Vercel GitHub app's permissions are accepted once per
GitHub account. The read token, CORS origin, Vercel's **repository_dispatch Events** switch (Settings > Git, so
the checks start after each deploy) and GitHub secrets (`VERCEL_AUTOMATION_BYPASS_SECRET`,
`SANITY_BACKUP_TOKEN`) belong to each project: set them on real client builds; a demo or test clone
can skip the secrets (those workflows skip themselves).

Only the production address is public. Vercel's other addresses (per deployment, per branch)
sit behind Vercel login by default. The Symbiote demo itself runs at
https://symbiote-pearl.vercel.app.

## Anchor links

Every section has an optional **Anchor ID** (design tab), like an element ID in Webflow. A section
with the Anchor ID `contact` is reached at `/#contact`. In a link, pick **Page**, then type the ID
under **Section on that page**; for the page you're on, a URL link `#contact` works too. The Studio
stops two sections on a page from sharing an ID.

## Client access

Invite clients as **Editor** (Sanity Growth plan) so custom code and settings stay yours. On the
Free plan the only roles are Administrator and Viewer; see "Client access" in `AGENTS.md`.

## Updates

Dependabot opens update pull requests every Monday, grouped by family, majors on their own; GitHub
adds security fixes. How to review them: "Keeping it up to date" in `AGENTS.md`.

## Redirects

Old URLs to new ones, with CSV import and export: see [`docs/redirects.md`](docs/redirects.md).

## Quality checks, monitoring and security

`npm run test:a11y` (accessibility, skip link included) and `npm run check:links` (broken links),
with `npm run dev` running. They also run on every Vercel deployment through GitHub Actions. The
style guide is at `/styleguide`. Monitoring, security headers and the nightly content backup:
[`docs/quality.md`](docs/quality.md).

## Speed and caching

Targets and the rules that keep scores at 90 to 100: [`docs/performance.md`](docs/performance.md).

**Motion:** [`docs/motion.md`](docs/motion.md) lists the animation options and the rules that keep
them fast. Nothing in the first screen starts hidden.

**Fonts:** copy the font files (TTF, OTF) into `fonts-original/`, run `npm run fonts`, and use the
WOFF2 and WOFF files it puts in `src/assets/fonts/`. Details in the performance doc.

Page caching is off by default: every page renders fresh on each visit. That's fine for most small
sites. If a site feels slow, check it and turn caching on with [`docs/caching.md`](docs/caching.md).

## Share a draft with someone who has no Studio login

In the Studio's **Visual** tab, click the share icon next to the address bar and switch on
**Share this preview**. Copy the link (or scan the QR code on a phone). Anyone with it sees the
site with drafts for 8 hours, without logging in. Switch it off again when the review is done:
the link stops working straight away. Someone who already opened it keeps seeing drafts until
their 8 hours run out; to cut everyone off at once, make a new read token and swap it in.

## License

MIT, see `LICENSE`. Sites built from Symbiote belong to whoever builds them; keep the notice in
the starter's own files.
