# Running the starter: the manual

Step by step, for a fresh Mac or Windows PC. Do sections 1 to 4 once per computer. Section 5 is
every day.

## 1. Install the tools (once per computer)

| Tool | Get it | Check it works |
|---|---|---|
| Node.js 22.12 or later (LTS) | nodejs.org > Download | `node -v` |
| Git | git-scm.com (Windows); Macs have it | `git -v` |
| GitHub CLI (optional, easier login) | cli.github.com | `gh auth login`, pick the account that owns the site's repo |
| A code editor | VS Code or Cursor | |

On Windows use **PowerShell** or the VS Code terminal for the commands below.

## 2. Get the code (once per computer)

For a new site, click **Use this template** on the Symbiote GitHub page first, so the site gets
its own repo. Then clone that repo (your account and repo name in place of the placeholders):

```bash
git clone https://github.com/your-account/your-site.git
cd your-site
npm install
```

`npm install` downloads everything into `node_modules/`. That folder is never in GitHub, so
every computer runs it once (and again after someone adds a package).

## 3. Make your `.env` file (once per computer)

The code on GitHub has every file except one: **`.env`**, which holds the secret key. You make
it yourself on each computer, from the template `.env.example`.

```bash
# Mac
cp .env.example .env
# Windows (PowerShell)
copy .env.example .env
```

Open `.env` in your editor. It has one line to fill in:

```dotenv
SANITY_API_READ_TOKEN="paste-the-token-here"
```

**Where the token comes from:**

1. Go to **sanity.io/manage** and log in with the account that owns the Sanity project.
2. Open the project (the Symbiote demo, or the client's project).
3. Click **API** at the top, then **Tokens**, then **Add API token**.
4. Name it after the computer (for example "Preview, office PC"), set permissions to
   **Viewer**, and save.
5. Copy the token straight away. **Sanity shows it once only.** Paste it into `.env`, inside
   the quotes, and save the file.

One token per computer is fine and makes it easy to revoke one machine later. If you'd rather
use one token everywhere, keep it in your password manager.

Without a token the site still runs. Only the Studio's Visual tab can't show drafts.

**Never commit `.env` or paste the token into chat, docs or Slack.** `.gitignore` already
keeps it out of Git.

## 4. Log in to the Sanity CLI (once per computer)

```bash
npx sanity login
```

Your browser opens. Pick the same login as sanity.io/manage. This is only for the
helper commands (`typegen`, `seed`, `schema:deploy`). Running the site doesn't need it.

**Only for a new Sanity project:** the site's address must be on the project's allow list,
or the Studio shows a CORS error. Run this once per project, not per computer:

```bash
npx sanity cors add http://localhost:4321 --credentials
```

## 5. Run it (every day)

```bash
npm run dev
```

Open:

- **http://localhost:4321**: the website.
- **http://localhost:4321/admin**: the Studio. Log in with your Sanity account the first time.
  - **Visual**: the page with click-to-edit. Start here.
  - **Content**: pages, blog posts and Site settings as forms.
  - **Vision**: try GROQ queries (for developers).

Stop the server with `Ctrl + C`.

## Which file do I open to...

| To change | Open |
|---|---|
| Colours, fonts, spacing | `src/styles/global.css` (top of the file) |
| How a section looks | `src/components/sections/<Name>.astro` |
| A section's fields in the Studio | `sanity/schemaTypes/sections/<name>.ts` |
| What data a page loads | `src/lib/queries.ts` |
| Header, footer | `src/components/Header.astro`, `Footer.astro` |
| `<head>`, SEO tags | `src/layouts/Layout.astro` |
| The Studio sidebar | `sanity/structure.ts` |
| Which Sanity project the site uses | `sanity/env.ts` |
| Secret key | `.env` (your computer only) |

## Branches: staging and production

Every repo made from this starter has two long-lived branches:

| Branch | Vercel | What it is |
|---|---|---|
| `main` | Production, the client's domain | Only what's approved. Never commit here directly. |
| `staging` | A fixed staging URL (Vercel > Settings > Domains > assign a domain to the `staging` branch) | Where work lands first and gets checked. |

Day to day:

```bash
git switch staging
git pull
# ...make changes, check on localhost...
git add -A && git commit -m "Add the quote section"
git push                      # Vercel builds the staging site
```

When staging looks right, open a pull request from `staging` into `main` on GitHub and merge
it. Vercel then updates production.

**Content works differently.** Both sites read the same Sanity content. Sanity's own "staging"
for content is the draft: editors change things, check them in the Visual tab, then press
Publish. So branches stage **code** (new sections, styling) and drafts stage **content**. A
separate staging dataset is possible, but its content drifts away from the live site's, so we
don't use one.

## When something goes wrong

| You see | Fix |
|---|---|
| `Set SANITY_API_READ_TOKEN to preview drafts` | `.env` is missing or the token line is empty. Section 3. |
| Studio says "CORS origin not allowed" | `npx sanity cors add http://localhost:4321 --credentials` (on the live site: the same with its address) |
| Lighthouse scores 50 to 60 on localhost | You tested `npm run dev`. Test the live URL or a Vercel preview URL instead. |
| Visual tab: "Invalid secret" | The token was revoked or belongs to another project. Make a new one. |
| `Port 4321 is in use` | Another `npm run dev` is still running. Close it, or use the new port Astro prints. |
| Errors after pulling new code | Run `npm install` again. |
| A type error after changing a schema | `npm run typegen`, then `npm run check`. |
