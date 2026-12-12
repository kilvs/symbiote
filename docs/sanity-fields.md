# Sanity fields, for Webflow people

Checked 13th Dec 2026 against sanity.io/docs/studio/schema-types, sanity.io/pricing and
sanity.io/docs/content-lake/technical-limits.

## Field types

| Webflow field | Sanity type | Notes |
|---|---|---|
| Plain text (single line) | `string` | Add `options.list` to make it a dropdown or radio buttons |
| Plain text (multi-line) | `text` | Set `rows` for the box height |
| Rich text | `block` inside an `array` (Portable Text) | Stored as JSON, not HTML. You choose which headings, marks and embeds editors get (`sanity/schemaTypes/objects/richText.ts`) |
| Image | `image` | Hotspot and crop built in. Add fields such as alt text (`imageWithAlt.ts`) |
| Multi-image | `array` of `image` | Drag to reorder |
| Video link | `url` | Or the Mux plugin for hosted video |
| Link | `url`, or a custom `link` object | Ours lets editors pick a page, a post or a URL (`link.ts`) |
| Email | `email` | |
| Phone | `string` with a regex rule | No phone type |
| Number | `number` | min, max, integer, precision rules |
| Date / Date time | `date` / `datetime` | |
| Switch | `boolean` | |
| Color | none built in | `@sanity/color-input` plugin. Usually better as an option list (light / dark) so editors can't go off-brand |
| Option | `string` with `options.list` | |
| File | `file` | PDFs and downloads |
| Reference | `reference` | Points at another document |
| Multi-reference | `array` of `reference` | |
| (no match) | `slug` | URL part, generated from the title |
| (no match) | `object` | A reusable group of fields, like our `seo` and `link` |
| (no match) | `array` of objects | Repeating content inside one item, such as FAQ questions or cards. Webflow needs a separate collection for this |
| (no match) | `geopoint` | Map coordinates |
| (no match) | cross-dataset and global references | Point at content in another dataset or project |

## What every field can do

- **Validation:** required, min and max, regex, or your own rule, as an error or a warning.
- **Initial value:** a default, fixed or worked out (today's date).
- **Hidden and read-only:** show a field only when another field has a value (our link shows the
  page picker only when "Page" is chosen).
- **Groups:** tabs inside a document, like our "Content", "Settings", "SEO" and "Custom code".
- **Fieldsets:** collapsible boxes of fields.
- **Description:** help text under the field label.

## Limits worth knowing

| | Free | Growth ($15 per seat a month) |
|---|---|---|
| Editor seats | 20 | 50 |
| Roles | Admin, Viewer | Admin, Viewer, Editor, Developer, Contributor |
| Documents | 10k | 25k (more as an add-on) |
| Datasets | 2, public only | 2, private or public |
| CDN requests a month | 1M | 1M, then $1 per 250k |
| API requests a month | 250k | 250k, then $1 per 25k |
| Bandwidth / assets | 100GB / 100GB | 100GB / 100GB, then paid |
| Change history | 3 days | 90 days |
| Scheduled publishing | No | Yes ("Scheduled drafts") |

- Viewers are free on every plan and don't use a seat.
- "Public dataset" means published content can be read by anyone who knows the project ID.
  Drafts stay private. That's fine for a marketing site.
- This starter makes about two CDN requests per page view, so the Free plan covers roughly
  500k page views a month.
- Content Releases (publish many changes together) is Enterprise only.
- Max document size 32MB. Free allows 2,000 unique field paths per dataset, which only matters
  for big multi-language sites.

## What Sanity doesn't do that Webflow does

- **No designer, classes or interactions.** Design lives in code. Editors pick from options the
  developer gives them.
- **No hosting.** The site runs on Vercel. The Studio can run on the site at `/admin` (as here)
  or on Sanity's free hosting.
- **No forms.** Use a form service or a small Vercel function.
- **No built-in SEO panel.** We built one (`seo.ts`), with fallbacks in Site settings.
- **No code field with highlighting** unless you add the `@sanity/code-input` plugin. Schema markup
  and custom code use plain text boxes; schema markup is checked as valid JSON.
- **Hiding a field by role is a screen rule, not security.** Custom code is hidden from
  non-admins in the Studio, but the API still accepts it from anyone with write access. On the
  Free plan every editor is an Administrator anyway (Free has only Administrator and Viewer).
- **No built-in localization.** Plugins add it, per document or per field.
- **No redirects panel.** Add it in code or as a Sanity document later (see `BACKLOG.md`).
