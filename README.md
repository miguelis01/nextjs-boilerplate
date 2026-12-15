# nextjs-boilerplate

A boilerplate for future projects: Next.js (App Router), React and TypeScript, with ESLint, Prettier, a pre-commit hook, GitHub Actions and agent skills already set up.

## Starting a new project

1. On GitHub, click **Use this template** → **Create a new repository**.
2. Clone it and run `npm install`. This also installs the pre-commit hook.
3. Rename the project in `package.json`, replace the first line of `AGENTS.md` and rewrite this README.

## Setup outside the repository

The template copies files only. [SETUP.md](SETUP.md) lists what to configure on GitHub and Vercel for each new repository.

## What's included

| Path                                  | What it does                                                               |
| ------------------------------------- | -------------------------------------------------------------------------- |
| `eslint.config.mjs`, `.prettierrc`    | ESLint (`eslint-config-next`) and Prettier                                 |
| `.husky/pre-commit`                   | Runs lint-staged: ESLint and Prettier on staged files                      |
| `.github/workflows/lint.yml`          | ESLint and `prettier --check` on pull requests                             |
| `.github/workflows/build.yml`         | `next build` (with type check) and Vitest tests on pull requests           |
| `.github/workflows/claude-review.yml` | Claude reviews pull requests against `AGENTS.md`                           |
| `.github/dependabot.yml`              | Weekly npm and GitHub Actions updates; holds TypeScript below 7            |
| `SETUP.md`                            | Checklist of the setup outside the repository (in Portuguese)              |
| `AGENTS.md`, `CLAUDE.md`              | Instructions for coding agents                                             |
| `.agents/skills`, `.claude/skills`    | Agent skills (`vercel-react-best-practices`), locked in `skills-lock.json` |
| `.claude/launch.json`                 | Dev server launch config for Claude Code                                   |
