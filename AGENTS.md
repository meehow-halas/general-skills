# AGENTS.md

## Product

`general-skills` is a collection of general-purpose skills for AI agents (Claude Code, Cursor, Codex, OpenCode) plus a zero-dependency installer. Skills: `learnit`, `mapit`, `parkit`. The npm package is `general-skills`. The binary is `general-skills` (`bin/install.mjs`).

Behaviour of each skill is defined by `skills/<name>/SKILL.md`. Acceptance criteria live in `docs/<name>-acceptance-criteria.md`; they win over chat history. `docs/backlog/` holds parked ideas (`/_parkit`), not tickets: do not implement them "while here". `docs/learnit-references.md` is the research basis for `learnit`, not a source of norms.

## Layout

- `skills/<name>/` is the shipped skill: `SKILL.md` (required), optional `README.md`, support files, `evals/evals.json`.
- `bin/install.mjs` copies or symlinks `skills/<name>/` into global skill dirs of the supported harnesses. Skill names in `skills/` have no prefix; install adds one (default `_`) and renders it in the installed `SKILL.md`. Write files in `skills/`; do not invent a parallel tree.
- `README.md` is short: skill summaries, install, options. Per-skill docs go in `guide/<name>.md`.
- `docs/` is internal (criteria, references, backlog). `guide/` is user-facing.

## Language

- Everything in the repo is **English**: `README.md`, `guide/`, `docs/`, `AGENTS.md`, skills (`SKILL.md` and shipped files), changelogs, evals, code, commit messages. File names: English, kebab-case.
- Skills are **language-agnostic**: they talk to the user in the user's language and understand intent in any language. Do not hardcode Polish (or any single language) triggers or phrasings in skills.
- Structure the skills read or write (headings, field names, table columns, status values, frontmatter keys) is fixed English in every language; only free-text content follows the conversation language.

## Tests

Write tests that would fail if the promised behaviour broke, not tests that restate the code.

- Assert what a caller can observe: exit status, output, files, symlinks, backups. Do not assert that the source matches the implementation you just wrote.
- Vary every input the contract claims to read (harness, prefix, mode, skill list). A fixture must not equal a plausible hardcoded default.
- Name the invariant, then break it in your head. If a plausible bug would still pass, the test is incomplete.
- Exercise the real command; stub only external boundaries. Installer tests use a temp `HOME`, never the real one.
- Skill behaviour is checked with `skills/<name>/evals/evals.json` and the acceptance criteria, using a fresh agent. Report actual results; never claim a pass without running.

## Versioning

- Version: SemVer in `package.json` (`version`). It drives `update`: the installer skips a skill already at the current version.
- Shipped paths: `skills/` and `bin/` (see `package.json` `files`). Release branch: `main`. Integration branch: `dev`.
- Every change in a shipped path bumps `version` in the same change. Changes outside shipped paths (docs, `guide/`, `README.md`) need no bump.
- **Patch** (fix, wording; no new or removed behaviour or config key): bump without asking.
- **Minor** (new behaviour or config key, backward compatible) and **major** (removed or changed behaviour or config key, breaking install or config): propose the level and wait for approval.
- One bump per unreleased set of changes. If `CHANGELOG.md` already has an untagged entry for the current version, extend that entry instead of bumping. If a new change needs a higher level than that bump, raise the number in that entry and in `package.json`, with approval for that level. Do not add a second entry.
- Each bump adds or extends the matching entry in `CHANGELOG.md` (Keep a Changelog: Added / Changed / Fixed / Removed). Package entries go at the top; skill entries go in the skill's own section under "Skill history". A shipped change without a changelog line is not done.
- A PR into `main` releases a version: after merge, tag the merge commit `v<version>` with the current `package.json` version. Do not tag PRs into `dev`.
- Fetch tags from `origin` before checking whether a version is tagged.

## Safety

- Never write to harness dirs (`~/.claude/`, `~/.cursor/`, ...) while developing; use `--dry-run` or a temp `HOME`.
- Skills must not write secrets or personal data into files they create.
- Do not commit unless the user asks. Do not touch `.env` files.
