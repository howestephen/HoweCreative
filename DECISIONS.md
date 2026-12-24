---
status: active
author: stephen+claude
level: ALL
updated: 2026-12-24
---

# DECISIONS

## How to update

- Add confirmed decisions newest first using the entry fields below.
- Record one neutral outcome and one-line rationale per entry.
- Append supersession references without rewriting historical decisions.

- Read applicable current decisions before changing a settled choice.
- Record date, outcome, status, scope, one-line rationale and any full-record link.
- Use `specs/decisions/` for consequential choices, serious alternatives or departures from shared rules.
- Obtain owner approval for departures from shared rules.

## 2026-12-10 - Only the home page is in search

- Outcome: the CV, archive and case studies are kept out of search and the sitemap.
- Status: current
- Scope: search and page routes
- Rationale: the home page says who Stephen is and what the work is; the CV carries an email address.
- Record: [ARCHITECTURE.md](ARCHITECTURE.md#pages-and-search)

## 2026-12-01 - Films are served from Cloudflare R2

- Outcome: every film plays from the `howe-creative-media` bucket; none ships in a deployment.
- Status: current
- Scope: media delivery
- Rationale: each push stored the films again and filled the Vercel deployment storage limit.
- Record: [ARCHITECTURE.md](ARCHITECTURE.md#external-integrations)

## 2026-11-24 - Remotion Player for the homepage masthead

- Outcome: a live composition played in the page, then replaced by a native muted film with portrait and landscape crops.
- Status: superseded by [DESIGN.md, Homepage](DESIGN.md#homepage)
- Scope: homepage masthead
- Rationale: the film gave the accepted opening.
- Record: [D001](specs/decisions/2026-11-24-remotion-masthead.md)

## 2026-11-20 - Films stay on the site, not on YouTube

- Outcome: case-study and archive films play on the site itself.
- Status: current
- Scope: media delivery
- Rationale: owner decision; the record gives no further reason.
- Record: [changelog](docs/changelog-2026-11-content-and-design.md)

## 2026-11-20 - Order of work

- Outcome: case-study branch to main first, then the house retrofit, then the two remaining redesign branches.
- Status: current
- Scope: roadmap
- Rationale: the two redesign branches stay untouched until the owner is satisfied with them.
- Record: [ROADMAP.md](ROADMAP.md#tasks)

## 2026-11-15 - The site stays on Vercel

- Outcome: an owner override of the shared product-platform rule (Cloudflare and Neon).
- Status: current
- Scope: hosting
- Rationale: it is the portfolio, not a product that will move platform.
- Record: [CONVENTIONS.md](CONVENTIONS.md#hosting)
