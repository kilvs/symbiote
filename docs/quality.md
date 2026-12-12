# Quality checks, monitoring and security

None of this adds anything to the pages visitors download, except the two optional Vercel tools
(about 1 KB each, loaded after the page).

## Checks you run

| Command | What it does |
|---|---|
| `npm run check` | Type check (Astro and TypeScript) |
| `npm run build` | Production build |
| `npm run test:a11y` | Accessibility test: every page in the sitemap, the style guide and the 404 page, at desktop and phone size. Uses axe (the engine behind Lighthouse's accessibility score) for WCAG 2.2 AA, and checks one `h1`, the `lang` attribute and the **skip link** (first thing Tab reaches, visible when focused, jumps to `#main`). |
| `npm run check:links` | Broken link check: follows every link on the site and checks each page, image and outside link |

The last two check `http://localhost:4321` (run `npm run dev` first), or any address:
`BASE_URL=https://staging.example.com npm run test:a11y`. The first time on a computer, they use
the Chrome that's already installed.

A failing accessibility check names the rule, how many elements break it and the first one,
for example `color-contrast: Elements must meet minimum color contrast ratio thresholds (3x)`.
When it's the brand colours, flag it to the person instead of changing the brand.

## Checks that run on their own (GitHub Actions)

`.github/workflows/quality.yml` runs the accessibility test and the link check after every
Vercel deployment (pull request previews and production), against that deployment. Results show
on the pull request. It uses GitHub Actions minutes (about 3 a run), not AI tokens. Vercel starts
it with a `repository_dispatch` event (`vercel.deployment.success`); you can also run it by hand
from the Actions tab with any URL. Needs:
- The Vercel project connected to the GitHub repo, with **repository_dispatch Events** switched
  on (Vercel > project > Settings > Git). It is off by default, and without it Vercel never starts
  the checks.
- The repo secret `VERCEL_AUTOMATION_BYPASS_SECRET`: Vercel's own deployment URLs sit behind
  Vercel login by default, so the checks need it to get in. Make it in Vercel > Settings >
  Deployment Protection > Protection Bypass for Automation, then add it in GitHub > repo >
  Settings > Secrets and variables > Actions. Without it the automatic runs skip with a notice
  instead of failing, so a fresh clone stays green until you add it.
- Once per GitHub account, not per project: accept the Vercel GitHub app's updated permissions
  (GitHub > Settings > Applications > Installed GitHub Apps > Vercel), or Vercel never starts it.

## Monitoring (when the site is live)

- **Vercel Speed Insights:** real visitors' speed scores. Turn it on in the Vercel project
  (Speed Insights tab), then tick **Site settings > Integrations > Vercel Speed Insights**.
- **Vercel Web Analytics:** visitor counts without cookies, for sites without GA4. Turn it on in
  the Vercel project (Analytics tab), then tick the box in the same place. The Studio warns if
  GA4 or Tag Manager is already set.
  - Turn the Vercel side on first: if the box is ticked but Vercel's side is off, the page logs
    an error and loses Best Practices points.
- **Errors:** the site sends almost no JavaScript, so errors happen on the server, and Vercel logs
  them (Vercel > Logs). An AI agent with the Vercel MCP can read those logs on a schedule, report
  new errors and suggest fixes. No error tracking script needed.
- **Uptime:** a free outside service (UptimeRobot or Better Stack) requests the homepage every
  few minutes and emails or messages when it fails. It doesn't touch the site's speed: one tiny
  request every few minutes. Set it up in their dashboard; nothing in this repo.

## Security

- **Security headers** are set in `src/middleware.ts` on every page, the Studio included. They
  tell browsers to use HTTPS only, not to guess file types, to share less of the address with
  other sites, and not to let other websites frame this site (the Studio's Visual tab still can,
  being the same site). They live in the code, so they work on any host, and deploy with it.
- **Content backup:** `.github/workflows/backup.yml` exports the Sanity content every night and
  keeps each export for 30 days (GitHub > Actions > Content backup > a run > Artifacts). It runs
  on GitHub's machines, using about 1 minute a night. Images aren't included: they stay in
  Sanity. To turn it on, add the repo secret `SANITY_BACKUP_TOKEN` (a Viewer token from
  sanity.io/manage > the project > API > Tokens). To restore:
  `npx sanity dataset import content-YYYY-MM-DD.tar.gz production --replace`.
- **Dependency alerts:** GitHub's Dependabot alerts, in the repo's Settings > Code security.

## Style guide

`/styleguide` shows every token and shared class, read straight from `global.css`, plus a
contrast check of the main colour pairs. It's hidden from Google (`noindex`, not in the sitemap)
and only runs when someone opens it. Lighthouse marks its SEO down for the `noindex`: expected.
