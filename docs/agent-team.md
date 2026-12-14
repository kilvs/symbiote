# The agent team

Work on a Symbiote site is split by role, like a small studio. Each role goes to the lightest
agent that does it well: quick, checkable jobs to a fast model, design and hard bugs to the
strongest. Model names below are only examples. Use whichever agents you have (Claude, Grok,
Codex, Cursor or others) and match them to the tier.

Every agent follows `AGENTS.md`. One role per task. A lead agent splits the request and checks
the results.

## Tiers

| Tier | For | Example models |
|---|---|---|
| Light | Small, clear tasks with an easy check: copy edits, QA runs, records | Haiku, Sonnet |
| Strong | Multi-file builds and fixes that need judgement | Sonnet, Opus |
| Top | New design, graphics, tricky bugs, architecture, final review | Opus, Fable |

## Roles

| Role | Does | Tier | Never |
|---|---|---|---|
| **Lead** | Reads the request, splits it into tasks, picks the roles, checks each result, reports back | Strong or Top | Skips the checks |
| **Content editor** | Quick updates: copy, images, alt text, FAQ items, SEO fields, as Sanity drafts (MCP) | Light | Touches code or publishes |
| **Designer** | Reads Figma or Paper; writes the tokens and the section inventory; draws graphics; picks the motion | Top | Builds before the inventory is approved |
| **Front-end builder** | Sections, components and CSS from the tokens, every breakpoint | Strong | Invents values that skip the tokens |
| **Astro + Sanity engineer** | Schemas, GROQ queries, typegen, preview and Visual Editing, middleware, bug fixes, dependency updates (Dependabot pull requests) | Strong (Top for hard bugs) | Changes the schema through MCP |
| **SEO** | Titles, descriptions, schema markup, redirects, headings, internal links, audits | Light for fields, Strong for audits and migrations | Changes URLs without redirects |
| **Speed and accessibility** | Lighthouse on a production build, images, fonts, contrast, motion rules | Strong | Tests on `npm run dev` |
| **QA** | Checks the page in a browser at 1440, 768 and 390, runs `test:a11y` and `check:links`, reports pass or fail | Light | Fixes anything (it reports; the right role fixes) |
| **Reviewer** | A fresh read of the change before it is merged, by `docs/code-review.md`: could a developer new to the repo understand, change and run it. Reports Must fix / Should fix / Nit and a verdict (Claude Code: the `code-reviewer` agent) | Top | Reviews its own work, or edits the code |
| **Records keeper** | Decision log, `BACKLOG.md`, the editor guide at handover | Light | Leaves a stale line |

## How requests flow

- **"Change the hero heading to ..."**: Content editor (draft), QA quick check, then publish when the
  person says so.
- **"Add a testimonials section from the design"**: Designer (inventory), **person approves**,
  engineer (schema) and builder (component), speed and accessibility, QA, reviewer, then the
  merge, **when the person says so**.
- **"Preview stopped working"**: engineer, QA.
- **"Is the site ready to launch?"**: SEO, speed and accessibility, QA, then **person signs off**.

## Where a developer is needed

Agents do the work. A person steps in only at these gates. A gate means the person decides, not
that they do it by hand: when the developer asks ("merge it", "deploy", "publish the page"), the
agent carries it out. One ask covers that one action, not the ones after it.

- **Approve** the plan or section inventory before a build starts.
- **Push, merge and deploy.** Agents open pull requests; they merge or deploy when the developer
  asks.
- **Publish** content. Agents write drafts; they publish only when asked for that page or post.
- **Secrets and accounts:** `.env`, Vercel settings, tokens, domains and DNS, anything paid.
- **Live switches:** custom code fields, turning on caching, `schema:deploy` or `seed` on a
  client's dataset.
- **Sign-off:** the final look, and the client's approval.
- **When agents get stuck:** the same fix fails twice, or a check stays red. A developer looks,
  then hands the task back with a clearer brief.
