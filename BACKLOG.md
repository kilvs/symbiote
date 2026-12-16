# Backlog

Newest first. Move items to the decision log in `CLAUDE.md` when done.

## Open

Next up (before the first client build):
- [ ] Forms: Eugene talks it through with a client first (Formspree, Resend or a Vercel function), plus a Form section.

Per project, not on the template:
- [ ] Repo secrets `VERCEL_AUTOMATION_BYPASS_SECRET` and `SANITY_BACKUP_TOKEN`; accept the Vercel GitHub app's updated permissions once per account.
- [ ] A fixed staging domain on the `staging` branch (Vercel > Settings > Domains).
- [ ] Uptime monitor (UptimeRobot or Better Stack) once live.
- [ ] Turn on page caching when a site's speed check says so (`docs/caching.md`).

Later or maybe:
- [ ] A px version of the starter for clients who work in px, after the rem trial.
- [ ] Scheduled publishing on the Free plan (a "publish at" field and a scheduled job); publish notifications.
- [ ] Full multi-language (translations and /fr/ style URLs). Site language is done.
- [ ] A Video/Embed section that loads on click (thumbnail first), if a design needs it.
- [ ] Pull request checks in GitHub Actions: check, build, Lighthouse with score floors.
- [ ] Blur-up image placeholders from Sanity's stored preview.
- [ ] CDN caching for published pages, to cut Sanity requests on busy sites.
- [ ] Confirm drag-to-reorder by hand in the Visual tab (the menu's Move works).
- [ ] Upgrade to Sanity Studio 7 once Sanity's Astro examples move to it.
- [ ] Sanity agent toolkit skills: read, adapt into the shared skills folder.
- [ ] `llms.txt` route for AI search engines (idea from Verso).
- [ ] `@sanity/code-input` for highlighted code fields, if plain text boxes feel rough.
- [ ] Run `npm run setup` once on a Windows PC to confirm the new runner (`scripts/run.mjs`).

## Done

- [x] 16th Dec 2026: review cleanups and edge cases. Goo edge IDs unique per section; `PageBuilder.astro` tidied; one `h3` rule; scaffold thumbnail in the theme colours; dates follow Site settings > Language; read-only workflow permissions; Windows setup refuses `%` and `"` and checks npx first; a trailing-slash URL with a redirect rule takes one hop; Exit preview link encoded; redirects match encoded paths; Studio path read from `sanity/env.ts` in the middleware.
- [x] 16th Dec 2026: post card titles 24px on `/blog`, matching the homepage cards.
- [x] 16th Dec 2026: review fixes. First blog card image loads first; card titles step to h2 without a section heading, hidden h1 on pages without a Hero; draft cookie expires after 8 hours; open redirect closed; setup scripts run on Windows; logo and favicon uploads resized; one URL per page (no trailing slash, no canonical on noindex pages); bad URLs no longer break a page; `/blog` in the sitemap; 404 description and a Studio warning for the default description; launch step for `PUBLIC_INDEXABLE` in the README.

- [x] 13th Dec 2026: crawlers blocked by default for new builds (pull request #12); the template's own site sets `PUBLIC_INDEXABLE=true` and stays indexable. The owner pushes directly; pull requests are for others.

- [x] 13th Dec 2026: `npm run setup` (new project in one command) and `npm run new:section` (section scaffolder), tried on the first project made from the template.

- [x] 13th Dec 2026: section anchor IDs; GitHub template; Dependabot and security fixes; client access note; `npm run preview` removed; goo blog thumbnails.
- [x] 13th Dec 2026: PageSpeed on the live Vercel URL: 100 across, mobile and desktop. Backlog tidied (duplicates and done items moved).

- [x] 13th Dec 2026: deployed to Vercel (https://symbiote-pearl.vercel.app); speed baseline documented; quality workflow listens for Vercel's `repository_dispatch`.

- [x] 13th Dec 2026: agent team guide (`docs/agent-team.md`).

- [x] 13th Dec 2026: landing page homepage (centred hero, goo helix, goo section edges, speed graphic, disclaimer), Inverted section option, grey for text only, scroll reveal, page transitions, FAQ one-at-a-time, hovers; Visual Editing loader only in preview.

- [x] 13th Dec 2026: accessibility test, link checker, GitHub workflows, Vercel monitoring switches, security headers, content backup, style guide.

- [x] 13th Dec 2026: prefetch on hover.

- [x] 13th Dec 2026: `npm run fonts` (WOFF2 and WOFF, Latin subset) and iframe rules.

- [x] 13th Dec 2026: performance and accessibility pass (image priority, sizes, inlined CSS, skip link, image size warning, `docs/performance.md`).

- [x] 13th Dec 2026: removed header/footer layouts and dropdowns/mega menu (built from each design instead); caching guide.

- [x] 13th Dec 2026: dropdowns, mega menu with featured card, phone menu button.

- [x] 13th Dec 2026: redirects CSV import/export and wildcards; Custom header variant and logo field.

- [x] 13th Dec 2026: Site URL, language, favicon, webclip, redirects, integrations, canonical override.

- [x] 13th Dec 2026: header variants (left, links centered, logo centered) and footer variants (one row, centered).

- [x] 13th Dec 2026: auto slug from title (editable), "Blogs" label.

- [x] 13th Dec 2026: schema markup field (page, post, site-wide), custom code (head and footer), tabs, grouped sidebar.

- [x] 13th Dec 2026: Visual tab tested in Chrome. Fixed the overlay start-up error (Vite pre-bundling) and missed edits (in-place refresh).

- [x] 13th Dec 2026: `docs/SETUP.md`, the run-it-locally manual for Mac and Windows.

- [x] 13th Dec 2026: starter with seven sections, blog, site settings, SEO, sitemap, robots,
      Visual Editing with draft mode, demo content, docs for fields, Webflow mapping and AI agents.
