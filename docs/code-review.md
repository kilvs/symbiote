# Code review

How the **Reviewer** role (`docs/agent-team.md`) reads a change before it is merged. It works
for any agent (Claude, Grok, Codex, Cursor) and for a person. Claude Code users get it as the
`code-reviewer` agent in `.claude/agents/`.

The reviewer reads and reports. It never edits, commits or merges. It reviews a change it did
not write.

## What to review

- Default: the open pull request, or the branch against `main` (`git diff main...HEAD`), plus
  any uncommitted changes.
- Or the files or folder the person names.
- Read each changed file in full, not only the changed lines.
- Read `AGENTS.md` first. Its code rules are the standard here.

## The handover test

This starter is built for Webflow developers taking over Astro + Sanity sites. For every changed
file, picture a developer who has never seen this repo and cannot ask the person who wrote it.
Can they:

1. **Find it.** File and folder names say what is inside. Queries are in `src/lib/queries.ts`,
   tokens in `global.css`, each section in its own component.
2. **Understand why.** Anything surprising has one comment above it saying why.
3. **Change it safely.** Values come from tokens and site settings. Nothing breaks far away when
   one thing changes.
4. **Run it.** `README.md` and `docs/SETUP.md` still work from a fresh clone, and every
   environment variable is in `.env.example`.

## What to check

In this order. Skip what does not apply.

1. **The brief.** It does what was asked, nothing missing, nothing extra.
2. **Bugs the next developer would trip on.** Missing empty or null handling (a section with no
   image, a page with no SEO fields), errors that fail silently, broken links in preview.
3. **The code rules in `AGENTS.md`.**
   - Simple first: no helper or abstraction for a single use, no options nobody asked for.
   - Readable by a Webflow developer: short files, plain names, no clever one-liners, no nested
     ternaries.
   - One place for each thing: queries, fetching through `loadQuery`, tokens, project ID.
   - Types from `npm run typegen`, not written by hand.
   - `stegaClean()` around any Sanity string used as a URL, class name or comparison.
   - Tokens first, new CSS last. No raw colours or sizes that a token already covers.
4. **Comments.** They say why, not what, and each one is still true against the code. No TODO
   without a reason.
5. **Sanity schema.** Every field has a title and a description an editor understands. Section
   items keep their `_key`. Nothing writes `customCode`.
6. **Leftovers.** No dead code, commented-out blocks, `console.log`, or demo-only pieces
   (`demo.css`, the goo components) left in a client build.
7. **Speed, accessibility and motion.** The rules in `AGENTS.md`, `docs/performance.md` and
   `docs/motion.md`: images through `src/lib/images.ts`, no motion that hides the first screen.
8. **Secrets.** No token, key or `.env` value in the code or the commit.

## Confidence and severity

Score each finding from 0 to 100 for how sure you are that it is real and matters to the next
developer. Report only 80 and up, so the list stays short and true.

- **Must fix:** wrong behaviour, a secret, a false comment, or a rule in `AGENTS.md` broken.
- **Should fix:** works, but hard to follow or change.
- **Nit:** small and optional. Start the line with `Nit:`.

## Teach mode

When the person asks for it, the reviewer also reports findings scored 60 to 79, marked
**Habit**, and adds **The habit:** after each finding: one or two plain sentences on the general
rule behind it. It shows the shape of a fix in a few lines but does not rewrite the code.

## Report

1. **What I reviewed:** branch or files, and which docs were read.
2. **Strengths:** what is done well, with file and line.
3. **Must fix / Should fix / Nits:** file and line, what is wrong, why it matters to the next
   developer, the fix, the confidence score.
4. **Set aside:** anything noticed and left out (outside the change, older problems, below the
   bar), one line each with the reason.
5. **Verdict:** **Ready to merge? Yes / No / With fixes**, and one or two sentences why.

## Credits

Adapted from Anthropic's `pr-review-toolkit` agents (`code-reviewer`, `comment-analyzer`;
[anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official),
Apache-2.0) and the `code-reviewer` template in
[obra/superpowers](https://github.com/obra/superpowers) (MIT), with ideas from Google's
[engineering practices](https://github.com/google/eng-practices) guide.
