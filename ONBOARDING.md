---
status: active
author: stephen+claude
project_kind: product
updated: 2026-11-23
---

# ONBOARDING

## Project

- **Current Level:** L2 (public portfolio; no accounts or billing)
- **Active Domains:** none (static portfolio site; no addendum in `domains/` applies)
- Name: `HoweCreative`
- Type: Vite + React single-page portfolio with Vercel serverless contact endpoint
- Origin: initially pulled from a generic Figma export, then progressively refactored into a real production portfolio

## Current State

- `Home.tsx` composes the editorial experience from `src/app/concept/`.
- Site copy lives in `src/app/data/site-content.json`. Pages import their
  sections, and the build reads the same source for search and share metadata.
- `/cv` is a standalone, lazy-loaded, printable route.
- The contact form uses browser-side Web3Forms delivery on the free plan, behind an hCaptcha widget.

## Setup

### Activate the gates (once, after cloning)

```bash
sh scripts/bootstrap.sh   # checks the machine hook kit covers this repo
```

### Install

```bash
npm install
```

The root `.npmrc` sets `legacy-peer-deps=true`, which is required for React 19 compatibility with some packages in the dependency tree.

### Environment variables

The contact form requires an `EMAIL_ACCESS_KEY` to send mail via Web3Forms.

1. Copy the key from the Vercel dashboard: **Project Settings → Environment Variables → `EMAIL_ACCESS_KEY`**
2. Create `.env.local` in the project root:

   ```
   EMAIL_ACCESS_KEY=your_key_here
   ```

3. `.env.local` is gitignored - never commit it.

The default `CONTACT_TRANSPORT=client` flow treats this access key as a public
form identifier. `vite.config.ts` maps `EMAIL_ACCESS_KEY` into the browser
bundle because free-plan submissions must originate client-side. A legacy
`VITE_EMAIL_ACCESS_KEY` value is also accepted.

For paid-plan server submission, set `CONTACT_TRANSPORT=server` and
`WEB3FORMS_SERVER_ACCESS_KEY`, then configure Web3Forms IP allowlisting. Never
use the server-only variable in client mode.

### Dev commands

| Command | What it does |
|---|---|
| `npm run dev` | Vite frontend, including the normal browser-side contact flow |
| `vercel dev` | Full stack, including the paid-plan serverless fallback |
| `npm run build` | Production build (output to `dist/`) |
| `npm run typecheck` | TypeScript strict check (no emit) |
| `npm run lint` | ESLint check across `src/` and `api/` |
| `npm run check` | Typecheck then lint (the commit gate's code check) |
| `npm run ci:pr` | Typecheck, lint, tests and build (CircleCI on pull requests) |
| `npm run ci:main` | Same as `ci:pr` (CircleCI on main) |
| `npm test` | Run Vitest tests |

## Active content areas

Selected work features Quiver, Sapien, Solana Diary, UNCX Video & 3D System, UNCX Rebrand, UNCX Academy, UNCX App Prototyping, Tombland and Switch Studios Blackjack. Noticia Lingo, Badger Club and the UNCX Unified Menu remain available by direct study link. Earlier work has its own archive. The homepage and study presentation rules live in DESIGN.md.

## Notes

- Primary content source: `src/app/data/site-content.json`
- Local media source: `/public/case-studies/*`
- Deployment target: Vercel (`vercel.json` with `dist` output); only `main` builds (`git.deploymentEnabled`)
- Code checks: declared as `code_checks` in `scripts/validate.config.json`; the project keeps its own `tsconfig.json` and `eslint.config.js`; matching the kit's strictness is the first open ROADMAP item
- `docs/plans/` records design history; `ROADMAP.md` is the current queue
- README documents ownership for career facts repeated across JSON, homepage, and CV copy
