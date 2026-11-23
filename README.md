---
status: active
author: stephen+claude
updated: 2026-11-23
---

# Howe Creative - Portfolio v2.0

Stephen Howe’s portfolio for AI art direction, creative prototyping and multidisciplinary design roles and commissions. The site pairs finished work with evidence of the production decisions behind it.

## Stack

- React 19 and TypeScript
- Vite 6 and Tailwind CSS 4
- React Router 7
- Motion for interface animation
- Canvas 2D for the seeded plotter mark
- Web3Forms contact delivery
- Vercel deployment and serverless fallback

## Active experience

- `Masthead` and `ProfileIntroduction` pair a playable client film and interactive drawing with a short portrait introduction and CV link. The caption opens the featured case study.
- `WorkIndex` shows nine selected studies with individual covers and discipline credits. The discipline filter narrows the collection at `/?discipline=<id>`. Each study opens at `/?study=<slug>`. Three unlisted studies remain accessible by direct link.
- `Capabilities` presents three working methods using a frame-by-frame film inspector and two pairs of inspectable production materials.
- `Experience` groups roles with their outcomes and qualifications.
- `ContactFoot` - contact form and conversion links
- `/cv` - standalone printable CV, loaded as a separate route chunk

`src/app/pages/Home.tsx` composes the editorial design from `src/app/concept/`.

## Setup

```bash
npm install
cp .env.example .env.local
npm run build
```

The site is previewed through the house preview controller, which serves the
built `dist` with `vite preview` on port 5175 and reports the Tailscale link to
share in `status` (see CLAUDE.md). Rebuild to see changes.

Set the existing Web3Forms form identifier:

```bash
EMAIL_ACCESS_KEY=your_web3forms_access_key
```

The default `CONTACT_TRANSPORT=client` flow maps `EMAIL_ACCESS_KEY` into the browser build because Web3Forms’ free plan requires client-side submission and treats access keys as public form identifiers. `VITE_EMAIL_ACCESS_KEY` is also accepted for backwards compatibility.

Paid-plan server submission is explicitly separate: set `CONTACT_TRANSPORT=server` and `WEB3FORMS_SERVER_ACCESS_KEY`, then configure Web3Forms server-IP allowlisting. The private server key is never embedded in the client.

## Commands

```bash
npm run dev
npm test
npm run typecheck
npm run lint
npm run build
```

Run all four verification commands before deployment. Use `vercel dev` only when testing the serverless fallback.

## Content and structure

Edit `src/app/data/site-content.json` to update the site copy. It contains the
homepage, case studies, archive, CV, contact form and metadata. Each case
study's `shortDescription` is also its homepage card summary. Section IDs
control chapter placement and can stay fixed when headings change.

```text
api/                         Vercel contact fallback and rate limiting
public/                      Fonts, social assets, case-study media
src/app/concept/             Active editorial homepage
src/app/components/          Shared components (layout, error boundary, images)
src/app/data/portfolio.ts    Typed content adapter
src/app/data/site-content.json Single source for editable site copy
src/app/pages/               Home, archive and standalone CV
src/app/routes.ts            Route composition and code splitting
docs/plans/                  Historical and current planning records
```

## Deployment

- Vercel must provide `EMAIL_ACCESS_KEY` at build time for the free Web3Forms flow.
- Confirm every media path in `src/app/data/site-content.json` exists under `public/`.
- Run tests, typecheck, lint, and production build before merging or deploying.
