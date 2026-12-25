---
status: active
author: stephen+claude
level: L1+
updated: 2026-12-24
---

# ARCHITECTURE

## How to update

- Record the implemented components and boundaries in the matching sections.
- Use one row per component and one statement per boundary or data flow.
- Link approved departures to DECISIONS.md without repeating engineering defaults.

- Read this document before structural, security or data-flow changes from L1.
- Update it in the same commit as an architectural change.

## System shape

A static Vite + React single-page site served from Vercel. Content comes from
`src/app/data/site-content.json` through named imports and a typed project
adapter. The only server code is the
optional contact functions in `api/`. The browser talks to Web3Forms for
contact delivery, either directly or through `api/contact.ts`. The detail is
under Current Repo below.

## Components

| Component | Runs where | Talks to | Notes |
|---|---|---|---|
| Single-page site (`src/app/`) | Browser, built to `dist` | Web3Forms, hCaptcha | Homepage in `src/app/concept/`, CV in `src/app/pages/CV.tsx` |
| `api/contact.ts` | Vercel serverless function | Web3Forms | Server delivery mode; paid-plan fallback |
| `api/contact-key.ts` | Vercel serverless function | none | Returns the public form identifier to builds without the key |
| `scripts/build-thumbs.mjs` | Local, before commit | `public/` images | Writes responsive copies and `image-variants.json` |

## Pages and search

The build writes five HTML files (`src/app/prerender.tsx`, run by the
`prerender` plugin in `vite.config.ts`); `vercel.json` maps addresses to them.

| File | Serves | Contents |
|---|---|---|
| `index.html` | `/` and `/?study=<slug>` | Home page, rendered |
| `archive.html` | `/archive` | Archive, rendered, own title and description |
| `cv.html` | `/cv` | Own title and description; the text is drawn in the browser so the email address stays out of the file |
| `shell.html` | `/reel`, `/reel/<slug>` | Empty page for the browser to fill |
| `404.html` | any other address, with a 404 status | Empty page for the browser to fill |

`src/main.tsx` takes over the rendered markup when it matches the address and
draws the page from scratch otherwise.

Search policy (10 December 2026): only the home page is for search, because it
says who Stephen is and what he does. The CV (it carries an email address), the
archive and case studies are reached from the site or by direct link only.

- `/cv`, `/archive` and `/?study=<slug>` send `X-Robots-Tag: noindex`, and the
  page adds the same robots tag. Files under `/case-studies/` and
  `/earlier-work/` send it too, which keeps project images out of image search.
- None of these are blocked in `robots.txt`: a crawler has to fetch the page to
  see the noindex.
- The home page's canonical address is a `Link` header, not a tag, because
  studies share its HTML file. `www` redirects permanently to the bare domain.
- `#work` carries `data-nosnippet`, so card text is not quoted in results.

## Trust boundaries

- The contact form is the only untrusted input. In client mode the browser sends it straight to Web3Forms behind hCaptcha.
- In server mode `api/contact.ts` rate-limits by address, rejects malformed or over-long fields and drops honeypot submissions before calling Web3Forms.
- `WEB3FORMS_SERVER_ACCESS_KEY` stays on the server; `EMAIL_ACCESS_KEY` is a public form identifier.

## Data flows

No database. Site copy, project facts, media references and CV content live
in `src/app/data/site-content.json`. The build uses that document for the
homepage's static metadata. Generated image sizes live in
`src/app/data/image-variants.json`. Neither file is written at runtime.

## External integrations

- Web3Forms: contact delivery. Auth is the `EMAIL_ACCESS_KEY` environment
  variable (public form identifier, client mode) or
  `WEB3FORMS_SERVER_ACCESS_KEY` (server mode, with provider IP allowlisting).
  If delivery fails the form reports the error and sends nothing.
- hCaptcha: Web3Forms' shared free-plan site key; the form will not send until
  solved.
- Vercel: hosting and the serverless functions; only `main` builds.
- Cloudflare R2: bucket `howe-creative-media` holds every film, keyed by
  the path it would have under `public/` (`case-studies/`, `earlier-work/`,
  `masthead/`, and `reels/` for the unlisted `/reel/<slug>` pages). Content
  keeps site paths; `mediaUrl` in `src/app/lib/media-url.ts` turns them into
  the bucket's public r2.dev address, which the CSP's `media-src` allows.
  Posters and captions stay in the deployment. A new or replaced film is
  uploaded with `cf r2 buckets objects upload <key> --bucket-name
  howe-creative-media --file <file> --content-type video/mp4`; the local
  copies are in `assets-archive/r2-media/` (git-ignored).
  Cloudflare rates r2.dev for non-production use (rate-limited, uncached);
  a media subdomain needs the domain's DNS on Cloudflare (it is at IONOS).

## Deployment topology

- Production is Vercel, built from `main` only (`git.deploymentEnabled` in `vercel.json`); no other branch deploys.
- Films are uploaded to R2 separately from a deployment.

## Departures from ENGINEERING.md

- Departure: hosted on Vercel, not Cloudflare. Decision: [DECISIONS.md](DECISIONS.md#2026-11-15---the-site-stays-on-vercel).

## Current Repo

`HoweCreative` began as a generic Figma export and was refactored into a production portfolio. It is currently:

- a Vite + React single-page portfolio
- deployed to Vercel
- using Web3Forms for contact delivery
- carrying a Vercel serverless contact fallback for paid-plan use

Current runtime boundaries:

- active homepage: `src/app/concept/`
- standalone printable CV: `src/app/pages/CV.tsx`
- typed content adapter: `src/app/data/portfolio.ts`
- primary content model: `src/app/data/site-content.json`
- optional contact API fallback: `api/contact.ts`
- deployment target: Vercel

The CV route is lazy-loaded so its long career-history module does not block the
homepage. The homepage masthead (`Masthead.tsx`) plays a native muted film from R2, in a wide or phone crop chosen by the viewport's shape. `StudyCover` shares the project artwork between the index and image-led study openings. Paired practice images, the archive and study galleries reuse `Lightbox`. The two standalone page galleries share scroll locking and focus restoration through `usePageGallery`.

Case-study images are served responsively. `scripts/build-thumbs.mjs`
writes WebP copies at standard widths into each folder's `thumbs/` and
records every image's size in `src/app/data/image-variants.json`.
`ResponsiveImage`, used through `ImageWithFallback`, offers those copies as a
`srcset` and measures its own box after layout, allowing for `object-fit`,
so retina screens get enough pixels and phones fetch small copies. Re-run the
script after adding or replacing an image.

Contact delivery has two explicit modes:

- `client` (default/free): `EMAIL_ACCESS_KEY` is embedded as Web3Forms' public
  form identifier and the browser submits directly.
  A build without the key fetches it from the main site's
  `api/contact-key.ts`, which reads the same `EMAIL_ACCESS_KEY`. The redesign
  branch relied on this when it ran as its own Vercel project; that project is
  offline since 2 November 2026.
- `server` (paid): the browser calls `api/contact.ts`, which reads only
  `WEB3FORMS_SERVER_ACCESS_KEY` and requires provider IP allowlisting.

The form carries an hCaptcha widget with Web3Forms' shared free-plan site key
(`WEB3FORMS_HCAPTCHA_SITEKEY` in `src/app/concept/contact-request.ts`) and will
not send until it is solved. The token goes to Web3Forms as
`h-captcha-response`; Web3Forms enforces it once hCaptcha is switched on for the
form in its dashboard. The server mode does not forward the token yet.

The home, case study and CV sections of the content document present career
facts for different audiences. Review repeated dates, titles and metrics
together. Case study section IDs determine their chapter placement, so a
heading can be edited independently of its ID.

There is no Solana monitor, Telegram bot, Postgres pipeline, or Railway worker
runtime code in this repo.

## Adjacent Planned System

This repo also holds planning docs and portfolio media for an adjacent service:

- `solana-diary-poster`

That planned service is intended to run separately on Railway and integrate with:

- shared Postgres
- Telegram
- X
- an upstream monitor/render pipeline that already produces dataset payloads and rendered assets

Relevant historical planning docs:

- posting pipeline design (`docs/plans/2026-03-24-posting-pipeline-design.md`, local only)
- posting pipeline implementation (`docs/plans/2026-03-24-posting-pipeline-impl.md`, local only)
- Telegram setup (`docs/telegram-bot-setup.md`, local only)

## Architectural Boundary

The planned poster service should be treated as:

- a separate deployable
- a separate Railway service
- a consumer of shared DB state rather than a direct caller of monitor internals

The Solana publishing pipeline is represented here as portfolio content. Its
Railway, Postgres, Telegram, and X runtime remains a separate deployable and
must not be coupled to the Vercel portfolio.

It should share:

- Postgres
- environment secrets
- internal auth conventions

It should not share:

- runtime imports from this Vite site
- deployment process with the Vercel portfolio app

## Why This Matters

These boundaries keep:

- the public portfolio simple
- the posting pipeline independently deployable
- operational failures isolated between site and worker systems
