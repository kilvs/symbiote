# AI agents and bots

Two kinds of work, two doors in.

## 1. Code: sections, styles, pages (GitHub)

Agents change the code the way a developer does: they clone the repo, edit, open a pull request.
`AGENTS.md` holds the rules every agent reads first. Codex, Cursor and most other agents read it
on their own; Claude Code reads it through `CLAUDE.md`. Keep it short and current, because
agents follow it literally.

## 2. Content: pages, posts, copy (Sanity MCP)

Sanity runs an official MCP server at `https://mcp.sanity.io`. Through it an agent can read
content (GROQ queries), create and edit documents, upload images, and see the content model.

- Edits always land as **drafts**. Nothing goes live until someone presses Publish.
- The agent sees the schema only after `npm run schema:deploy`.
- Custom validation rules don't run over MCP, so a person checks drafts before publishing.

### Which assistants can connect

| Assistant | How | Checked |
|---|---|---|
| Claude (claude.ai, desktop) | Settings > Connectors > add custom connector `https://mcp.sanity.io` | 13th Dec 2026 |
| Claude Code | `claude mcp add Sanity -t http https://mcp.sanity.io` | 13th Dec 2026 |
| Grok (xAI API) | Remote MCP tools in the Responses API: `server_url`, `authorization`, `allowed_tools` | 13th Dec 2026, docs.grok.com |
| Grok app | Not confirmed | |
| ChatGPT | Developer mode, custom connector | 13th Dec 2026 |

Grok's remote MCP has no "ask before each action" setting. Limit it with `allowed_tools` and the
token's role.

### Giving a bot safe access

1. **A robot token, not a person's login.** sanity.io/manage > API > Tokens. One per bot, with
   an expiry. Revoke what isn't used.
2. **The Contributor role** writes drafts but can't publish. It needs the **Growth** plan; Free
   only has Admin and Viewer. On Free, a bot can only read (Viewer) or do everything (Admin).
3. **Allow only the tools it needs.** Leave out publish, unpublish, delete, schema and dataset
   tools.
4. **A person reviews and publishes** in the Studio. Review Changes shows exactly what the bot
   did, and every change can be reverted.

## Extras for later

- **AI Assist** (Growth): editors run saved instructions on a field inside the Studio, such as
  "write alt text" or "translate".
- **Agent Actions** (experimental): generate, transform and translate content from code.
- **Sanity agent toolkit** (`github.com/sanity-io/agent-toolkit`): official skills that teach
  agents Sanity best practice.
