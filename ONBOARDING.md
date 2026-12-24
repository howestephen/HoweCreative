---
status: active
project_kind: product
author: stephen+claude
level: ALL
updated: 2026-12-24
generated_by: claude/technical-documentation-specialist
generated_at: 2026-10-30T13:57Z
generated_from: conversation
---

# ONBOARDING

## Project at a glance

- **Current Level:** L2 (public portfolio; no accounts or billing)
- **Repository visibility:** public
- Howe Creative is Stephen Howe's portfolio for creative technologist, AI designer and design engineer roles and for commissions. It shows a hiring manager or client in seconds what the work is worth, through outcomes, career evidence and systems thinking.
- Scope: a Vite and React site with a homepage, case studies, an archive of earlier work, a printable `/cv` and a contact form. No accounts, database, billing or runtime AI, so EVALS.md stays dormant.
- **Active Domains:** none (static portfolio site; no addendum in `domains/` applies)
- **Target Markets:** none declared; the site is written in British English.
- Stage: live from `main` on Vercel; work is maintenance.
- Read [ARCHITECTURE.md](./ARCHITECTURE.md) for components, boundaries, data flows, the content source and the delivery modes of the contact form.
- Read [DECISIONS.md](./DECISIONS.md) and its linked records for the reasons behind consequential choices.

## Get running

- Run `sh scripts/bootstrap.sh` after cloning to check the shared machine hooks.
- Follow bootstrap's installation instructions if the shared kit is missing.
- Use the project's setup, run and validation commands in this section.
- Establish access to an integration through its service CLI before using it.
- Use the stack's documented secret storage; follow the [Worker secret rules](./.claude/rules/hosting.md#workers) where applicable, and keep tokens out of chat and Git.
- Configure a Qlty token only when uploading coverage.
- Record applicable hosted allowances in [COST_CONTROLS.md](./COST_CONTROLS.md) before using metered services.
- Record service setup that requires the owner under owner actions in [ROADMAP.md](./ROADMAP.md).

- Run `npm install`; the root `.npmrc` sets `legacy-peer-deps=true`, which some packages need with React 19.
- Copy `EMAIL_ACCESS_KEY` from the Vercel dashboard (Project Settings, Environment Variables) into a git-ignored `.env.local` in the project root as `EMAIL_ACCESS_KEY=your_key_here`; the contact form sends through Web3Forms with it. Never commit that file.
- The default `CONTACT_TRANSPORT=client` flow treats that key as a public form identifier: `vite.config.ts` maps it into the browser bundle, because the free plan submits from the browser. A legacy `VITE_EMAIL_ACCESS_KEY` value is also accepted.
- For paid-plan server submission, set `CONTACT_TRANSPORT=server` and `WEB3FORMS_SERVER_ACCESS_KEY`, then configure Web3Forms IP allowlisting. Never use the server-only variable in client mode.
- Preview through the shared controller; the steps are in [CONVENTIONS.md](./CONVENTIONS.md#working-and-checking).

| Command | What it does |
|---|---|
| `npm run dev` | Vite frontend, including the normal browser-side contact flow |
| `vercel dev` | Full stack, including the paid-plan serverless fallback |
| `npm run build` | Production build (output to `dist/`) |
| `npm run typecheck` | TypeScript strict check (no emit) |
| `npm run lint` | ESLint check across `src/` and `api/` |
| `npm run check` | Typecheck then lint (the commit gate's code check) |
| `npm test` | Run Vitest tests |
| `npm run ci:pr` | The checks the branch's changes need; the whole suite when it cannot narrow them |
| `npm run ci:main:full` | Typecheck, lint, tests and build |

## Where things are

- Site copy: `src/app/data/site-content.json`. Pages import their sections, and the build reads the same source for search and share metadata.
- Homepage: `src/app/pages/Home.tsx` composes it from `src/app/concept/`. `/cv` is a standalone, lazy-loaded, printable route.
- Images: `public/case-studies/` and `public/earlier-work/`; films are in R2 ([ARCHITECTURE.md](./ARCHITECTURE.md#external-integrations)).
- Code checks: `code_checks` in `scripts/validate.config.json`. The project keeps its own `tsconfig.json` and `eslint.config.js`; matching the kit's strictness is an open [ROADMAP.md](./ROADMAP.md) task.
- Deployment: Vercel (`vercel.json` with `dist` output); only `main` builds (`git.deploymentEnabled`).
- Design history: `docs/plans/` (local only). [ROADMAP.md](./ROADMAP.md) is the current queue and [docs/changelog.md](./docs/changelog.md) the completed work.
- README.md documents ownership for career facts repeated across JSON, homepage and CV copy.
- Selected work features Quiver, Sapien, Solana Diary, UNCX Video & 3D System, UNCX Rebrand, UNCX Academy, UNCX App Prototyping, Tombland and Switch Studios Blackjack. Noticia Lingo, Badger Club and the UNCX Unified Menu remain available by direct study link. Earlier work has its own archive. The homepage and study presentation rules live in DESIGN.md.

## Contribute

- Update this guide when project facts, entry points or setup commands change.
- Keep architectural detail and decision history in their owning documents.
