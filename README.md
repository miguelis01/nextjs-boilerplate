# nextjs-boilerplate

A boilerplate for future projects: Next.js (App Router), React and TypeScript, with ESLint, Prettier, a pre-commit hook, GitHub Actions and agent skills already set up.

## Starting a new project

1. On GitHub, click **Use this template** → **Create a new repository**.
2. Clone it and run `npm install`. This also installs the pre-commit hook.
3. Rename the project in `package.json`, replace the first line of `AGENTS.md` and rewrite this README.

## GitHub setup for each new repository

The template copies files only. Set these up in every repository created from it:

- **Require CI before merging.** Add a branch ruleset for `main` that requires the `ESLint and Prettier` and `Type check and build` checks. On the Free plan, rulesets are only enforced on public repositories.
- **Claude review.** Install the [Claude GitHub App](https://github.com/apps/claude) on the repository and add an `ANTHROPIC_API_KEY` repository secret. Until then, the review workflow skips itself. It runs on every push to a pull request, and each run uses your API key.
- **Claude on demand.** With the same app and secret, mention `@claude` in a comment on an issue or pull request to have Claude make changes and open a pull request. Only people with write access can trigger it.

## What's included

| Path                                  | What it does                                                               |
| ------------------------------------- | -------------------------------------------------------------------------- |
| `eslint.config.mjs`, `.prettierrc`    | ESLint (`eslint-config-next`) and Prettier                                 |
| `.husky/pre-commit`                   | Runs lint-staged: ESLint and Prettier on staged files                      |
| `.github/workflows/lint.yml`          | ESLint and `prettier --check` on pull requests                             |
| `.github/workflows/build.yml`         | `next build` (with type check) and Vitest tests on pull requests           |
| `.github/workflows/claude-review.yml` | Claude reviews pull requests against `AGENTS.md`                           |
| `.github/workflows/claude.yml`        | Claude answers `@claude` comments and opens pull requests                  |
| `.github/dependabot.yml`              | Weekly npm and GitHub Actions updates; holds TypeScript below 7            |
| `AGENTS.md`, `CLAUDE.md`              | Instructions for coding agents                                             |
| `.agents/skills`, `.claude/skills`    | Agent skills (`vercel-react-best-practices`), locked in `skills-lock.json` |
| `.claude/launch.json`                 | Dev server launch config for Claude Code                                   |
