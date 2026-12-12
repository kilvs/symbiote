# Redirects

Send old URLs to new ones, like Webflow's 301 redirects. They live in the Studio:
**Site settings > Redirects**.

## How they work

- A redirect is used only when the old URL has **no page**. If a page still exists at that URL,
  the page wins. To redirect a live page, unpublish it or change its slug first.
- **Permanent (301)** is the usual choice: Google moves the old page's ranking to the new one.
  Turn it off for **temporary (302)**, for example a page that is only away for a while.
- Old paths start with `/` and have no slash at the end: `/old-about`, not `/old-about/`.
  Visitors who add the slash still get redirected.
- The new address is a path (`/about`) or a full URL (`https://example.com/`).
- Changes apply as soon as Site settings is published. No redeploy.

## Wildcards

`(.*)` matches anything, and `$1` in the new address is what it matched.

| Old | New | Result |
|---|---|---|
| `/news/(.*)` | `/blog/$1` | `/news/opening-day` goes to `/blog/opening-day` |
| `/2022/(.*)` | `/blog` | everything under `/2022/` goes to the blog |

Exact rules are checked first, then wildcards from top to bottom. A rule that points back at
itself is ignored, so it can't loop.

## Import a CSV

1. Make a CSV with a header row and these columns:

   ```csv
   source,target,status
   /old-about,/about,301
   /news/(.*),/blog/$1,302
   ```

   `status` is optional (empty means 301). A Webflow redirect file (`source,target`) works as is.
   The old address can also be a full URL (`https://old-site.com/services/`): only the path is kept.
2. **Site settings > Redirects > Import CSV**, pick the file.
3. A message says how many were added, updated and skipped. Skipped rows have an old path that
   doesn't start with `/`, or a new address that isn't a path or URL.
4. Check the list, then **Publish**.

Import **adds to** the list. A row whose old path is already there updates that redirect;
nothing is removed. (Webflow's import replaces every existing redirect.) To start over, delete
the items in the list before importing.

## Export a CSV

**Site settings > Redirects > Export CSV** downloads `redirects.csv` in the same format, so it
can be edited in a spreadsheet and imported again, or kept as a backup.

## Moving a site from Webflow

1. Copy Webflow's redirects (Site settings > Publishing > 301 redirects) into a
   `source,target` CSV.
2. Add a row for every old page whose URL changes in the new build.
3. Import, publish, then open a few old URLs to check them.

## For developers and agents

- Code: `src/lib/redirects.ts` (matching), `sanity/components/RedirectsInput.tsx` (import and export).
- Agents can add redirects through the Sanity MCP as a draft of `settings`. Each item needs a
  `_key`, `_type: "redirect"`, `from`, `to` and `permanent`.
