---
status: active
author: stephen+claude
updated: 2026-12-24
paths:
  - "src/app/**"
  - "api/**"
  - "public/**"
  - "index.html"
  - "scripts/build-thumbs.mjs"
---

# Howe Creative: copy, contact details and media

## Copy

- Use no en-dashes in site copy, UI strings or the CV; use a plain hyphen "-" instead (15 November 2026).
- Never describe Solana Diary (or similar work) as "autonomous" or as "an AI system". It was an automated media pipeline with human Telegram approval, built *with* AI tools. Grok was an optional, button-triggered assist (19 July 2026).
- Never invent or aggregate metrics without attribution. Every stat must name the job or project it came from, for example "30 games shipped at Switch Studios" (19 July 2026).
- Claim no audience or follower numbers for Solana Diary; the reason is in `CLAUDE.local.md` (19 July 2026).
- Career facts repeat across the JSON, homepage and CV copy: review repeated dates, titles and metrics together (ARCHITECTURE.md).

## Contact details

- Keep Stephen's email address and phone number out of page copy, metadata and structured data; contact goes through the form. The `/cv` page is the one deliberate exception, for email only (19 July 2026).

## Images and films

- Move an asset the site no longer uses to `assets-archive/` (git-ignored, on Stephen's machine) for reuse in future redesigns. All project screenshots live in this repository (15 November 2026).
- Stephen's sorted Portfolio Assets folders are the source; other drives only supply supporting assets, and only final designs Stephen made are shown (17 November 2026).
- Keep Inferior Earth Productions work off the site and reel, a contractual restriction (17 November 2026).
- Earlier Work is the full archive and keeps earnest older pieces (17 November 2026).
- Keep films on the site, not on YouTube (20 November 2026), served from R2 with none under `public/`; the upload command is in ARCHITECTURE.md, External integrations (1 December 2026).
- Keep every file under `public/` at 5 MB or less.
- Run `node scripts/build-thumbs.mjs` after adding or replacing an image.
- Confirm every media path in `src/app/data/site-content.json` exists, under `public/` for an image or in R2 for a film.
