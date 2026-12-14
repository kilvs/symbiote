# Agent rules: Symbiote (the Astro + Sanity Starter Kit)

For any AI agent working here (Claude, Grok, Codex, Cursor). Read this, then `README.md`.

## Stack

- Astro 7, server output on Vercel (`astro.config.mjs`). Every page renders on request.
- Sanity Studio 6.28 embedded at `/admin` (`sanity.config.ts`). Content lives in Sanity's cloud.
- Plain CSS: tokens in `src/styles/global.css`, scoped `<style>` in each component. No Tailwind.
- Docs move faster than training data. Check current docs before using an API you are unsure of:
  Sanity https://www.sanity.io/docs/llms.txt, Astro https://docs.astro.build.

## Agent team

Work is split by role (lead, content editor, designer, front-end builder, Astro + Sanity
engineer, SEO, speed and accessibility, QA, reviewer, records keeper), each given to the lightest
agent that does it well. A person decides at a few gates: the plan, merging and deploying,
publishing, secrets, live switches and sign-off. When the developer asks, the agent carries out
that action. See `docs/agent-team.md`. Before a merge, the reviewer reads the change by
`docs/code-review.md` (Claude Code: the `code-reviewer` agent in `.claude/agents/`).

## Code rules

- **Simple first.** The smallest change that works. No helper, abstraction or dependency until
  the same need shows up twice. No config options nobody asked for.
- **Readable by a Webflow developer.** Short files, plain names, one comment above anything that
  is not obvious, saying why. No clever one-liners.
- **One place for each thing.** Queries in `src/lib/queries.ts`. Fetching through `loadQuery` in
  `src/lib/sanity.ts`. Tokens in `global.css`. Project ID in `sanity/env.ts`.
- **Types come from Sanity.** Run `npm run typegen` after changing a schema or query, and use the
  generated types (`SectionOf<'hero'>`). Do not hand-write content types.
- **Stega:** in preview, strings carry invisible editing markers. Wrap any string used as a URL,
  class name or comparison in `stegaClean()`.
- Class names follow Client-First style: `hero_inner`, `is-dark`.
- **Tokens first, new CSS last.** Colours, fonts, type sizes, spacing, widths and radius come
  from the variables in `global.css`; reuse the shared classes there (`.button`, `.container`,
  `.section`, `.stack`) before writing new CSS. A component's own `<style>` holds only the layout
  unique to it. Add a token when a value repeats or is a brand decision; true one-offs (a 1px
  border, an icon's geometry) stay in the component. Breakpoints can't be variables in media
  queries: use the existing ones (48rem and 62rem; 47.9375rem for "below 48rem").
- No em dashes in copy, comments or docs.
- `npm run check` and `npm run build` must pass before you call a change done. After a front-end
  change, also `npm run test:a11y` and `npm run check:links` (with `npm run dev` running). See
  `docs/quality.md`.

## Building from a design (Figma, Paper or any design tool)

Every site is built for its brand: the starter gives the plumbing, the design gives the sections.
Before writing any code, scan the whole design and make an inventory.

1. **Tokens before sections.** Bring the design's variables (colours, type, spacing, radius) into
   `global.css` under the starter's token names. A value that's almost a token (23px next to a
   24px step) snaps to the token; list those for the person to confirm.
2. **Look at every page and breakpoint.** List what repeats across the site: whole sections
   (hero, card grid, testimonials) and the **elements inside them** (button, card, stat, logo,
   team member, FAQ item, list row).
3. **Sort each repeat into one of these:**
   - **Section:** a block editors place on pages. A schema in `sanity/schemaTypes/sections/` plus a component.
   - **Object:** an element used inside sections (a card, a stat). One schema in `objects/`, reused.
   - **Site setting:** appears on every page (header, footer, menu, social links).
   - **Collection:** things that are listed and get their own page (team, projects, locations).
4. **Repeating elements inside a section become an array field**, so editors can add, remove and
   reorder items ("Add item"). Set `min` and `max` to what the design can hold.
5. **Same structure, different look** (light or dark, image left or right) is an option field on
   one section. **Different structure** is a new section.
6. **Reuse before adding.** Check existing sections and objects first. Keep the starter sections
   even when the design doesn't use them: the client may use them on later pages, and unused
   sections cost the site nothing. Restyle them to the brand. Remove one only when the person asks.
7. **Write the inventory down before building** (name, kind, fields, options, pages it's on) in
   the project's docs, and confirm it with the person.
8. Header and footer come from the design too: build `Header.astro` and `Footer.astro`, still
   reading the menu, logo and button from Site settings.

## The demo is a placeholder

The demo content, the dark neutral theme and the symbiote pieces only showcase the starter:
`SymbioteGraphic.astro` (the hero's animated helix, shown when a hero has no image),
`GooEdge.astro` (goo joining Inverted sections to their neighbours) and `src/styles/demo.css`
(the liquid button fill). On a client build, delete those three and their imports, then bring in
the brand's design: tokens in `global.css`, the hero visual, the seed content.

## Handing over to the client

When a build is done, write a short editor guide for that site in `docs/editor-guide.md`: only
the sections and settings that site has, in plain words, a few lines each (adding a page, using
each section, images and alt text, SEO tab, sharing a draft, publishing). No developer terms.
Simple beats complete.

**Client access** (sanity.io/manage > project > Members > Invite): invite the client's editors as
**Editor**, so custom code and project settings stay with the developer (custom code fields show to
Administrators only). Editor needs Sanity's Growth plan. On the Free plan the only roles are
Administrator and Viewer: an editing client must be an Administrator, so tell the person what that
exposes (custom code, members, API tokens) and let them choose. People who only review or comment
get **Viewer**, free on every plan and not counted as a seat.

## Keeping it up to date

Dependabot (`.github/dependabot.yml`) opens pull requests every Monday, in every site cloned from
this starter: minor and patch updates grouped by family (Astro, Sanity, React, Vercel, tooling),
each major update on its own. GitHub also opens security fixes on its own. Each pull request gets a
Vercel preview and the quality checks.

The Astro + Sanity engineer reviews them:
1. Minor and patch: check the preview and the checks, run `npm run check` and `npm run build`.
2. Major: read the release notes and migration guide first, change the code and docs that use
   anything removed or deprecated, and test the Studio (Visual tab, publishing), not just the site.
3. Fix deprecation warnings when they appear in `npm run check`, `npm run build` or the browser
   console; don't wait for the version that removes them.
4. A person merges, or the agent merges when the person asks.

Sanity Studio 7 waits until Sanity's own Astro examples move to it (decision log).

**Security overrides.** `overrides` in `package.json` forces fixed versions of packages that the
Vercel adapter, Sanity's command-line tool, svgo and the link checker pull in (tar, minimatch,
glob, css-what, smol-toml, js-yaml, path-to-regexp), because their parents hadn't updated yet
(13th Dec 2026). After a Dependabot update, try removing each override: `npm install`, then
`npm audit`. If it stays at 0, the override is no longer needed. Keep `npm audit` at 0 and check
the Security tab's alerts on GitHub.

## Adding a section

Follow "Add a section" in `README.md`. A section is a schema in `sanity/schemaTypes/sections/`
plus a component in `src/components/sections/`, registered in `PageBuilder.astro`.

## Header and footer

- `src/components/Header.astro` and `Footer.astro` are built from each project's design. There
  are no ready-made layouts.
- Keep reading the logo, menu links (`settings.navigation`), header button and footer text from
  Site settings, so people can edit them without code. Don't hard-code links.

## Speed, accessibility and SEO

- Targets: Performance 90 to 100, Accessibility, Best Practices and SEO 100, on mobile and
  desktop. Follow `docs/performance.md` for images (`src/lib/images.ts`), attributes, headings
  and media. A change that drops a score is not done. If brand colours fail contrast, flag it.
- Links prefetch on hover. Any link that changes something when opened (an `/api/` route) gets
  `data-astro-prefetch="false"`.
- **Fonts:** every font file from a design or a person (TTF, OTF) goes through `npm run fonts`
  (originals in `fonts-original/`, output WOFF2 and WOFF in `src/assets/fonts/`). Never add a
  TTF or OTF to `src/` or `public/`, and never a Google Fonts `<link>`: use Astro's Fonts API.
- **Iframes:** videos and maps load on click (thumbnail first); every iframe gets `title`,
  `loading="lazy"` and an `aspect-ratio` box. See `docs/performance.md`.

## Motion

- **Strict: never hide the first screen.** Nothing a visitor sees before scrolling starts at
  `opacity: 0`, `visibility: hidden`, `display: none` or `scale(0)`: it delays LCP and can drop the
  Performance score by 10 or more points. When a person asks for it, explain the cost and offer
  the alternatives in `docs/motion.md`; build it only if they still want it, and log it as their call.
- Animate `transform` and `opacity` only (height on click, like an FAQ, is fine). Respect reduce
  motion. Load a library only in the component that uses it. No animation in the Studio preview.
- No fixed animation tool: pick the lightest option that fits the design from `docs/motion.md`
  (CSS, scroll-driven CSS, a small reveal script, Motion, GSAP, Lottie). Swiper for sliders and
  Lenis for smooth scroll only when the design has those elements.

## Caching

- Page caching is **off**. Every page renders on each visit. Don't turn caching on unless the
  person asks; when they do, follow `docs/caching.md` (check the speed first, then the steps).

## Content (Sanity MCP)

Content work goes through the Sanity MCP server (`https://mcp.sanity.io`), not by editing files.

- **Write drafts only. A person publishes.** Never call publish, unpublish, discard or delete
  tools unless the person asks for that exact action in this conversation.
- Never change the schema through MCP (`deploy_schema`, `schema_*`). Schema changes are code:
  edit `sanity/schemaTypes/`, then `npm run schema:deploy`.
- MCP skips custom validation rules. Check required fields yourself: page `title` and `slug`,
  image `alt`, link `label`.
- Section items need a unique `_key`. Links use `type` of `page`, `post` or `url`.
- The homepage is the page with slug `home`. Site settings is the single `settings` document.
- Redirects: `from` starts with `/` and has no slash at the end; `to` is a path or a full URL.
- Never write `customCode` fields. Custom code runs on the live site, so a person adds it.
- `seo.schemaMarkup` must be valid JSON, without the `<script>` tag. Blogs get Article
  schema from code, so don't add it to posts.

## Never

- Commit `.env` or print a token. Secrets are in `.env` locally and in Vercel settings.
- Push, deploy or run `npm run seed` against a client's dataset without the person's say-so.
  `seed` replaces documents that share an ID.
