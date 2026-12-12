@AGENTS.md

# Symbiote (Astro + Sanity Starter Kit): project notes

Eugene's base for Astro + Sanity sites, for client builds and general use. GitHub, Sanity and
Vercel are on the owner's accounts. First real builds: client sites. This repo is public: its files
and commit messages never name clients or accounts.

## RESUME HERE

- 13th Dec 2026: Sanity project "Astro Sanity Starter" (`ng5mkpei`). Demo content seeded (named Symbiote since 13th Dec), schema deployed, preview token "Preview,
  Eugene Mac" in `.env`. Visual tab tested in Chrome: preview, click-to-edit, live typing, section
  menu, Move and the thumbnail Add menu all work. Drag by mouse not confirmed yet.
- On GitHub (private) https://github.com/kilvs/symbiote (renamed from `astro-sanity-starter` 13th Dec 2026; the old URL redirects), `main` and `staging` kept
  equal (13th Dec 2026). The first commit was reworded and force-pushed the same day. Includes
  schema markup, custom code, tabs, grouped sidebar, auto slugs, "Blogs", logo, phone menu, and
  site settings (Site URL, language, favicon, redirects with CSV, integrations, canonical).
  Header variants, dropdowns and mega menu were built, then removed the same day (header and footer
  come from each design). Caching off; see `docs/caching.md`.
  QA passed at 1440, 768 and 390 on the first push; later changes were checked in the browser.
- On Vercel since 13th Dec 2026 (Eugene's word): project `symbiote` in the owner's
  team, linked to GitHub, deploys on every push to `main`. Live: https://symbiote-pearl.vercel.app
  (Lighthouse 100 across, mobile and desktop). Other vercel.app aliases and branch previews sit
  behind Vercel login. Live Studio works: CORS origin and read token added by Eugene 13th Dec;
  Visual tab and click-to-edit checked on the live site. Quality checks start after each deploy
  (Vercel's repository_dispatch switch) and skip until a project adds the bypass secret; the
  template skips it, real projects set it.
- Public on GitHub since 13th Dec 2026 (MIT), a template: a new repo started from the clean
  commit; the first repo (renamed `symbiote-archive`) was deleted the same day. Vercel re-linked
  to the new repo, repository_dispatch Events switched on so the checks start after each deploy. `main` is protected (pull request only, admins included); `main` and
  `staging` block force pushes and deletion. Push work to `staging`, open a pull request into
  `main`, merge on the person's word.
- Next: a client demo (Monday 14th Dec) from the PC with `docs/SETUP.md`, then the first client build.

## Decision log (newest first)

| Date | Who | Decision |
|---|---|---|
| 13th Dec 2026 | Eugene | Link hover lives in the tokens: `--link-color` and `--link-hover-color` in `global.css` (set per section, so Inverted sections get their own pair). Every text link shifts colour on hover, with no underline effects: the menu's stretching underline, the body-link thickening and the blog card title underline are gone. Links in body text keep a still underline so they don't rely on colour alone. |
| 13th Dec 2026 | Eugene | Blog cards go two across on tablets and three on desktops (from 62rem), like the card grid, so tablet images aren't squeezed. |
| 13th Dec 2026 | Eugene | New public repo: GitHub Support won't remove non-sensitive history, so the first repo became private `symbiote-archive`, then was deleted (old history kept privately by the owner) and a new public `kilvs/symbiote` got the clean commits, template, MIT, Dependabot alerts and security fixes, and branch protection. Vercel project re-linked to it. |
| 13th Dec 2026 | Eugene | Security alerts fixed: all 30 were in packages pulled in by the Vercel adapter, Sanity's CLI, svgo and linkinator; `overrides` in `package.json` force the fixed versions (tar 8, minimatch 11, glob 14, css-what 8, smol-toml, js-yaml, path-to-regexp). `npm audit` 0. Checked: typegen, check, build, Sanity CLI schema extract, Studio Visual tab, a11y test, link check. Removal steps in `AGENTS.md`. |
| 13th Dec 2026 | Eugene | Repo public with a fresh start: client and account names scrubbed from the files, history replaced by one clean commit under the GitHub no-reply email, MIT license (Kilvs). `main` protected: pull request only, admins included; no force pushes or deletion on `main` or `staging`. Old commits remained reachable through closed Dependabot pull requests #1 to #6; Eugene went public anyway and asked to contact GitHub Support to remove them. Work goes to `staging` (or a branch), then a pull request into `main`, merged on the person's word. |
| 13th Dec 2026 | Eugene | Section anchor IDs: an optional Anchor ID on every section (`sanity/schemaTypes/sections/anchor.ts`), a "Section on that page" field on Page links, unique per page; smooth scroll. Demo: "See how it works" jumps to `#features`. Repo made a GitHub template. Dependabot weekly, grouped, majors alone, plus security fixes, with review rules in `AGENTS.md`. Client access note: Editor on Growth, Free has only Administrator and Viewer. `npm run preview` removed. Blog thumbnails redrawn as black and white goo; card images are silent inside the link, alt text used on the post page. Forms wait for a talk with the client first. |
| 13th Dec 2026 | Eugene | Home draft published. The checks and backup secrets are per project, so the template skips them. Claude: the quality workflow now skips with a notice when `VERCEL_AUTOMATION_BYPASS_SECRET` is missing, like the backup; README says what is once per account and what is per project. |
| 13th Dec 2026 | Eugene | Baseline documented: live PageSpeed 100 across, mobile and desktop, in `docs/performance.md` with the warnings that are fine (network tree = the prefetch script; dev-server warnings). README deploy steps rewritten. Claude: the quality workflow never ran because Vercel no longer sends `deployment_status`; it now listens for `repository_dispatch` `vercel.deployment.success` and can be run by hand. |
| 13th Dec 2026 | Eugene | Deployed to Vercel: project `symbiote` on the owner's team, GitHub-linked, production branch `main`, live at https://symbiote-pearl.vercel.app. Checked live: page, `/about`, `/blog`, `/admin`, sitemap, robots, 404, security headers, Brotli compression; Lighthouse 100 for all four, mobile and desktop. |
| 13th Dec 2026 | Eugene | Gates in `docs/agent-team.md` mean the developer decides, not that they act by hand: merging, deploying and publishing are often asked of an agent. One ask covers one action. |
| 13th Dec 2026 | Eugene | Agent team guide (`docs/agent-team.md`, pointer in `AGENTS.md`): roles from quick copy edits and QA to designer, front-end builder, Astro + Sanity engineer, SEO, speed and accessibility, reviewer and records keeper; tiers Light, Strong and Top, model names only as examples; a person steps in only at the gates (approve the plan, merge and deploy, publish, secrets, live switches, sign-off, stuck agents). |
| 13th Dec 2026 | Claude | Visual Editing renders only in preview (`{draftMode && <VisualEditing />}` in `Layout.astro`), so visitors no longer download its loader (two scripts, about 3 KB). Visitors now get one 3 KB script (prefetch). Checked: preview still shows the overlays; production Lighthouse 100 across, mobile and desktop. Lighthouse on `npm run dev` flags the dev toolbar, unminified dev files and no compression: dev only, not the live site. |
| 13th Dec 2026 | Eugene | Grey is for text only, never a background. Claude: `--color-surface` removed; sections are black or Inverted (white, the shared `.is-inverted` class that swaps the tokens, also used by the dark CTA); cards are an edge line, not a fill; footer black; score graphic redrawn on black; button hover inverts instead of turning grey. |
| 13th Dec 2026 | Eugene | Demo hero centred with the helix beneath; sections joined like strands with goo that moves like Venom, fast and realistic: `GooEdge.astro`, a lumpy goo mass with swellings and tendrils that lash out, fuse and snap back (blur plus threshold filter, like the helix; redesigned by the Fable agent after Eugene's feedback), CSS only. Speed graphic redrawn as four score rings fused by goo, text as paths in Inter. Hover: buttons fill with rising liquid (`demo.css`), menu links get a stretching underline, body links thicken. All demo-only pieces sit in `demo.css`, `GooEdge.astro` and `SymbioteGraphic.astro`, removed when a build starts. |
| 13th Dec 2026 | Eugene | Homepage rebuilt as a professional landing page about Symbiote, with the disclaimer "a starting point, not a finished website" (also in the README) and a living, breathing hero graphic. Claude: a Background option (Default or Inverted) on every section; scroll reveal (`Motion.astro`, only below-the-fold sections), CSS page transitions, smooth FAQ; designed `.panel` cards; palette-coloured selection and focus rings; score-rings SVG; hero graphic designed by a Fable 5.2 agent at Eugene's suggestion. |
| 13th Dec 2026 | Eugene | The demo site is named Symbiote too (was Fieldstone): site name, home SEO title "Symbiote \| Astro + Sanity Starter Kit", Organization schema; seed and live content, drafts included. |
| 13th Dec 2026 | Eugene | Name: **Symbiote**, the Astro + Sanity Starter Kit, because it takes the shape of each brand. GitHub repo renamed to `kilvs/symbiote`; package name `symbiote`. The local folder and the Sanity project keep their old names. |
| 13th Dec 2026 | Eugene | The starter's demo theme is dark and neutral (black, white, greys) instead of white and green. Claude: tokens in `global.css`, `color-scheme: dark`, grey placeholder images (seed and live content, drafts included; colour originals in `~/Disposables/astro-sanity-starter-colour-images-13th-Dec`, old assets left unused in Sanity), neutral favicon. Accessibility test passes. |
| 13th Dec 2026 | Eugene | Shareable draft links: Sanity's Visual tab share switch works with the existing preview route (tested logged out; switching it off returns 401). Instructions in `README.md`. Editor guides are written per site by agents at handover (`AGENTS.md`). Skipped for now: cookie banner, blog extras (agents' work per site), Webflow import, Lighthouse in CI. The repo is Eugene's personal template; the team copy will be a fresh clone. |
| 13th Dec 2026 | Eugene | Starter sections stay in every build even when the design doesn't use them: clients may use them later. Restyle to the brand; remove only on request. Staging stays as drafts, no second dataset. |
| 13th Dec 2026 | Eugene | No staging dataset: drafts are enough. Claude: a second dataset wouldn't slow the site; the cost is keeping two copies of content in sync. |
| 13th Dec 2026 | Eugene | Quality, monitoring and security (`docs/quality.md`): `npm run test:a11y` (axe WCAG 2.2 AA plus skip link, one h1, lang; Playwright, desktop and phone) and `npm run check:links` (linkinator), both also on every Vercel deployment (`.github/workflows/quality.yml`); Vercel Speed Insights and Web Analytics as Site settings switches (Analytics only without GA4); security headers in `src/middleware.ts`; nightly content backup (`.github/workflows/backup.yml`, needs `SANITY_BACKUP_TOKEN`); `/styleguide` with a contrast table. Errors: an agent reads Vercel logs, no Sentry. Uptime: an outside service. Eugene checks the security alerts himself. Later: scheduled publishing, publish notifications, px version. |
| 13th Dec 2026 | Eugene | Prefetch on hover, as long as page speed barely changes. Claude: Astro `prefetch` with `prefetchAll` and the hover strategy; the Exit preview link opts out, or hovering it would end preview. Client project names stay out of the starter's files. |
| 13th Dec 2026 | Eugene | Motion rules (`docs/motion.md`, `AGENTS.md`): strict, never hide the first screen (agents explain the LCP cost, offer alternatives, build it only if the person still wants it). Transform and opacity only; FAQ height on click is fine. No fixed animation tool: a menu of options from CSS to GSAP and Lottie, picked per project. Swiper for sliders and Lenis for smooth scroll, only when the design has them. |
| 13th Dec 2026 | Eugene | Styling stays custom CSS with the Client-First feel for client builds. Tailwind for other projects: Eugene decides another day. |
| 13th Dec 2026 | Eugene | Tokens first, new CSS last (`AGENTS.md` code rules and step 1 of "Building from a design"). Claude: repeated text widths became `--width-narrow` (40rem) and `--width-text` (46rem); the CTA paragraph went 36 to 40rem and the centred hero 48 to 46rem, snapped to the tokens. |
| 13th Dec 2026 | Eugene | Every font from a design or a person is converted to WOFF2 and WOFF before use: `npm run fonts` (`scripts/fonts.mjs`, `subset-font`), originals in git-ignored `fonts-original/`, Latin subset by default. Iframe rules in `docs/performance.md` (load on click for video and maps, title, lazy, aspect-ratio). |
| 13th Dec 2026 | Eugene | PageSpeed targets: Performance 90 to 100 (aim 99), Accessibility 100 (brand contrast may limit it), Best Practices 100, SEO 100 (`docs/performance.md`). Claude: main image eager plus `fetchpriority="high"`, others lazy, `srcset`/`sizes` everywhere (`src/lib/images.ts`), preconnect to the Sanity CDN, CSS inlined, skip link, menu `aria-controls`, blog list headings h2, external links new tab plus noopener (`src/lib/links.ts`). Local Lighthouse: 98 to 100 performance, 100 for the rest. |
| 13th Dec 2026 | Eugene | Media proactive. Claude: Sanity already serves AVIF or WebP at the right size (`auto=format`), so no conversion step; the Studio warns on uploads over 2 MB or 3200 px (`sanity/imageCheck.ts`), a warning, not a block. Videos aren't converted by Sanity: compress first or use Mux. |
| 13th Dec 2026 | Eugene | Removed header and footer layouts (incl. Custom) and dropdowns/mega menu: header and footer are built from each design; menu is plain links. Kept the phone menu button, logo, redirects, custom code, integrations, schema markup, blog, FAQ, webclip, language: none cost anything at runtime unless used. Removed files copied to `~/Disposables/astro-sanity-starter-removed-13th-Dec` and in Git history (92b3029). |
| 13th Dec 2026 | Eugene | Page caching stays off; `docs/caching.md` says how to check speed and turn on Vercel ISR (with a preview bypass). Agents don't turn it on unasked. |
| 13th Dec 2026 | Eugene | Before building from Figma, Paper or any design, scan for repeatable sections and elements and write an inventory first ("Building from a design" in `AGENTS.md`, also in the stack playbook). |
| 13th Dec 2026 | Eugene | Mega menu. Claude: the menu takes Link, Dropdown and Mega menu items (columns plus a featured card) in one shared `Nav.astro`; menus open on click (keyboard and touch friendly), one at a time, Escape or outside click closes; phones get a menu button with inline dropdowns, and the header button moves into the open menu. Demo menu: Company dropdown, Resources mega menu. |
| 13th Dec 2026 | Eugene | Header layout gets a "Custom (coded for this site)" choice with a note in the Studio; it renders `src/components/CustomHeader.astro`. Claude: added a Logo field so every variant, custom included, takes logo, links and button from Site settings. |
| 13th Dec 2026 | Eugene | Redirects get CSV import and export, with instructions (`docs/redirects.md`). Claude: import merges by old path instead of replacing (Webflow's import replaces all); `(.*)` wildcards with `$1`, as in Webflow; a rule pointing at itself is ignored. |
| 13th Dec 2026 | Eugene | Commit messages never name clients. The first commit was reworded and force-pushed to `main` and `staging`. |
| 13th Dec 2026 | Eugene | No site search. Forms wait for a discussion first. Scheduled publishing: an idea for a scheduled job or agent, not built. |
| 13th Dec 2026 | Eugene | Site settings added: Site URL (canonical domain), language, favicon, webclip, redirects, integrations (GA4, GTM, Search Console); canonical override per page. Claude: redirects are checked only when a URL has no page, so normal views cost no extra request; integration IDs must match their shape before they reach the page. |
| 13th Dec 2026 | Eugene | Header and footer variants in Site settings > Header & footer: header `left`, `centerLinks`, `centered`; footer `simple`, `centered`. Claude: on phones every header wraps the links under the logo and button. |
| 13th Dec 2026 | Eugene | Slugs fill in from the title and stay editable (`sanity/components/AutoSlugInput.tsx`). Claude: only new documents follow the title, since an existing slug is a live URL; the slug shows on both Content and Settings tabs so it can follow. |
| 13th Dec 2026 | Eugene | Studio label "Blogs", not "Blog posts" (type title "Blog"). The site's /blog pages keep their names. |
| 13th Dec 2026 | Eugene | Studio sidebar grouped into Pages, CMS / Collections and Config. Pages and posts get Content, Settings, SEO and Custom code tabs. |
| 13th Dec 2026 | Eugene | Custom code (head and footer), site-wide and per page. Claude: Admins only in the Studio, skipped in preview so editing never fires analytics, and agents never write it. |
| 13th Dec 2026 | Eugene | Schema markup (JSON-LD) field per page, plus site-wide in Site settings. Claude: blog posts build BlogPosting from their own fields; the demo carries an Organization example. |
| 13th Dec 2026 | Claude | Visual Editing uses `experimental_refreshStrategy="in-place"`: the default full reload missed edits typed while it was reloading. |
| 13th Dec 2026 | Claude | `vite.optimizeDeps.include` list from Sanity's Astro guide: without it the overlays crash in `astro dev` (`compiler-runtime` export error). |
| 13th Dec 2026 | Eugene | Every repo from the starter has `main` (production) and `staging` branches; work reaches `main` by pull request. Content is staged as Sanity drafts, one dataset. |
| 13th Dec 2026 | Eugene | Units: this first trial stays rem; a px version comes later for clients who work in px. |
| 13th Dec 2026 | Eugene | OK to push to GitHub (kilvs) once it runs locally. |
| 13th Dec 2026 | Eugene | Starter on kilvs accounts, local first. Webflow-like editing is the goal. |
| 13th Dec 2026 | Claude | Studio embedded at `/admin` on the site (one repo, one deploy, same-domain preview cookies). |
| 13th Dec 2026 | Claude | Sanity Studio pinned to 6.28; 7.0 came out 8th Dec and Sanity's Astro examples are still on 6. |
| 13th Dec 2026 | Claude | Hand-written schemas, not `@sanity/presets`, so every field is visible to people and agents. |
| 13th Dec 2026 | Claude | Draft mode is a signed cookie (HMAC of the read token), adapted from Sanity's `observatory` example without its CDN caching and variants. |
| 13th Dec 2026 | Claude | Project ID in `sanity/env.ts`, not env vars: it's public and the CLI, Studio and site all read one file. |

References read: `sanity-io/sanity-astro` (apps/movies, apps/observatory), `sanity-template-nextjs-clean`,
`sanity-template-astro-clean`, `@sanity/presets`, `themesdev/verso-astro` (MIT).
