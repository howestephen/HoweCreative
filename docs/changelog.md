---
status: active
author: stephen+claude
level: ALL
updated: 2026-12-24
---

# Changelog

Completed work, newest first. Entries before 24 December 2026 moved here from ROADMAP.md as they were written.

- November 2026 content and design work: [content and design](changelog-2026-11-content-and-design.md).
- Redesign launch, house kit and work to October 2026: [July to October](changelog-2026-07-to-10.md).

## How to update

- Record verified completed changes newest first in the table below.
- Use one row per change with its date, outcome and commit or release reference.
- Describe what changed and why it matters in one short statement.
- Keep planned and unfinished work in ROADMAP.md.
- Keep decisions and their rationale in DECISIONS.md.
- Preserve previous entries when appending new work.
- Archive older entries intact when the file approaches its word limit.
- Retain the project's existing change history during import or retrofit.

## Completed changes

| Date | Change | Commit or release |
|---|---|---|
| 2026-12-24 | Rule documents moved to the shorter shared template; the completed record moved here from ROADMAP.md | `chore/shorter-template` |

## Design pass stages, recorded 24 December 2026

- [ ] Design pass, one stage at a time with Stephen's review after each.
  Not closed: the design approval, copy review and merge of 1 December 2026
  are on record, but no owner review of the accessibility stage is, so the
  task stays on [ROADMAP.md](../ROADMAP.md#deferred), held until Stephen asks
  for design work (owner, 25 December 2026).
  The stages as recorded:
  interaction polish is ready for review on the preview. Native archive rows
  expand and collapse smoothly, study dialogs ease in and out, and the home,
  archive and CV have entrances and button feedback. Archive timing follows
  row height. Full-screen studies and galleries animate in, with chapter
  numbers and selected text revealing on scroll. The CV actions fit at
  320 px. The accessibility audit and Stephen's full copy review follow.
  On phones, tapping to open an archive row scrolls its title below the
  fixed header. Reduce Motion aligns the title immediately.
  Phone scroll reveals start further into view and hold visible movement
  through a quick flick.
  The phone homepage now opens with a three-line title reveal, followed
  by its work action and drawing.
  The homepage title now fades and rises on desktop and phones. Study
  headings and text fade and move further onto the screen, and reverse as
  the study scroll reverses.
  The preview copy pass covers the case studies and archive. Independent
  editorial review checked ownership, what shipped and which archive assets
  are shown.
  Site copy is now collected in `src/app/data/site-content.json` for review
  and editing. The migration preserves the text shown in the preview.
  Removed unused draft profile copy and obsolete project and archive fields.
  The earlier work archive follows the selected projects. How I work introduces
  the process examples on a separate linen ground. Career history and Education follow the process examples.
  The lower homepage now shows working materials and outcomes from Quiver,
  Solana Diary and UNCX App Prototyping. Each process image opens for inspection.
  Nine studies appear in Selected work. The three unlisted studies retain
  their copy, media and direct links for existing CVs.
  The masthead coordinates headline, drawing and action entrances.
  Controls follow the shared action hierarchy across the homepage, studies,
  archive and CV. Study chapters share the restrained card radius.
  Process images retain their own aspect ratios in layouts suited to each
  example. Section headings and study fact labels carry red accents, with burgundy tool badges following the result chapter, before supporting media.
  Closed: the design was approved and merged to main on 1 December 2026 after
  the full copy review, and the accessibility pass followed on 10 December.

## December 2026

- [x] Package security updates, 24 December 2026: `npm audit` clean.
- [x] Repairs, 25 December 2026: `scripts/selftest_code_quality.py` replaced
  with the current kit copy (the old one called a retired commit gate);
  README.md and ARCHITECTURE.md describe the masthead film, not the retired
  Remotion and Canvas versions.

- [x] CV palette and education bullets unified (December 2026). Checks passed: typecheck, lint, 191 tests, build, two-page A4 export.

- [x] Cards: four evidence-backed badges; Sapien emphasises After Effects,
  Solana Diary includes Figma. Hero: italic closing line, 5% tighter spacing.
  Checks passed.

- [x] **Unlisted showreel pages (1 December 2026).** The four standalone
  reels play at `/reel/<slug>`, unlinked and noindex, full quality from R2
  (ARCHITECTURE.md, External integrations); `/reel` lists them with copy links.
  Duration labels match the player’s whole-second display: master 1:16,
  Creative Technologist 1:01, Motion and 3D 1:15, short 0:31. Verified
  against all four published R2 files; all ten reel-page tests pass.
- [x] At 320px the hCaptcha widget (a fixed 302px) made the page scroll
  sideways. It now fits; checked on the live site, 10 December 2026.
- [x] **Search, accessibility and speed pass (10 December 2026).** Only
  the home page is in search, its title and description led by name, role and
  place; CV, archive and studies are out (ARCHITECTURE.md, Pages and search). The home page and archive are rendered at build time, `www`
  redirects to the bare domain and unknown addresses return 404. Form fields
  have stronger borders and placeholders, and archive headings are in order.
  Same-server mobile test: main content in 2.7 s, from 3.9 s. Still open for
  accessibility: the video captions above.

## Owner list, closed by 1 December 2026

Checked against the live site and the repository on 1 December 2026. The
content questions from 20 to 22 November (asset pass, archive shortlist, UNCX
film periods, X-Trending, bento graphics, university films, captions,
node-cubes graphic, Mide source) are settled and closed; the site went live
after the full copy review. Switch Studios stills keep their standing rule in
the local rules file. The publication-scan secret is already gone (no Actions
secrets remain). Agents check the Vercel Git settings themselves.

- [x] Approve a Cloudflare R2 allowance (expected inside the free tier) so the
  heavy films move off Vercel, which stops the storage warnings for good.
  Approved 1 December 2026: £5 ceiling, 24 hours; about 0.7 GB, inside the
  free tier.
- [x] Approve a publication-scan exception for `vercel.json` (the scan read
  header names as secrets). Approved and added 1 December 2026.
- [x] In Google Search Console, request indexing of the home page, so the
  December search changes are picked up sooner. Done 10 December 2026.

Closed 1 December 2026:

- [x] Review the 20 November asset pass on the preview and say what to
  change, including the marketing stills chosen for the rebrand study.
- [x] Supply the UNCX marketing graphic that uses the node-cubes transfer
  render (May 2024) with text: Portfolio Assets holds only the bare renders,
  and no Marketing, announcement or film file matches (searched 21 November).
- [x] Supply the Mide film's source file (it is not in Portfolio Assets) so
  its ending can be trimmed and it can go on the site.
- [x] Confirm the periods shown on the earlier UNCX films.
- [x] Say whether to add the shortlisted UNCX archive pieces (22 November):
  six announcements (Multichain, Arbitrum grant, Camelot, Unicrypt coming to
  Solana, green Cheesus, EEA) and six films (FC Nõmme, IOTA product update,
  AVAX validator, Update loading teaser, Token2049 2024, lockers-v2 banner).
- [x] X-Trending archive entry (added 21 November, from the Dribbble stills
  in the local reference-stills folder and two films):
  confirm its year and which identity came first, X-Trending or xTrend. Its
  full source folder is only on the Alexandria drive
  (`UNCX 2026 Archive Final/Assets/_Sub Brands/xTrend/`); copy it into
  Portfolio Assets if uncropped brand pages are wanted.
- [x] Paused, to return to: choose bento-era marketing graphics for the
  main rebrand case study. Candidates are the 2024-dated files in
  `Other/UNCX/Marketing/` (Hello Labs product banners, announcements, article
  banners, launch, lock posts, project spotlights); they belong to the full
  rebrand, not the archive (21 November).
- [x] Include the draft English captions for One Man's Work, Another Man's
  Play in the copy review before publication.
- [x] Decide whether Portsmouth Power News (8 minutes) goes on the site
  whole, as an excerpt or not at all.
- [x] Rule on the Switch Studios stills, piece by piece, before any is shown.
  A standing rule, kept in the local rules file, not a task (1 December 2026).
- [x] Delete the old publication-scan token secret under Actions in the GitHub
  repository settings (the hosted publication scan no longer exists).
  Already done: no Actions secrets remain (checked 1 December 2026).
- [x] Approve the Argos account and GitHub App access when the programme reaches
  visual checks.
  Retired until the programme reaches visual checks; raise it then (1 December 2026).
- [x] Check the Vercel dashboard for Git settings, deploy hooks and CLI routes
  and list them in this entry.
  Agents check this through the Vercel CLI; not an owner task (1 December 2026).
- [x] Approve the kit alignment into `main`; the same alignment is committed
  locally, unpushed, on `codex/creative-technologist-portfolio`.
  Folded into the parked-branches decision above (1 December 2026).

## November 2026 maintenance

- [x] Website positioning, 10 November 2026 (`codex/creative-positioning`):
  homepage and search descriptions lead with creative briefs, concepts and
  prototypes. Systems and automation support that work. Badger Club and
  Noticia Lingo are labelled personal projects in development in cards and
  studies; the UNCX app claim distinguishes 10+ concepts from 3-4 shipped
  apps, matching the CV. Delivered UNCX videos remain separate from the
  unfinished automation successor. Design, project order and CV unchanged.
  Rebrand ownership credits the outside studio; the video metric names UNCX.
  Verified: 157 tests, typecheck, lint and production build pass; independent
  audit and re-audit complete. Browser visual review not run. Merged to main
  on 11 November 2026 at Stephen's request.

- [x] Vercel storage, 2 November 2026: the team hit its 10 GB deployment
  storage limit. Each deployment carries about 415 MB of case-study media, and
  every old one was kept. The redesign's site is taken offline (all its
  deployments removed, project disconnected from Git), main keeps only its live
  deployment (both checked with `vercel list`), and main's `vercel.json` no
  longer routes any path to the redesign's project; a test keeps rewrites
  local.

- [x] CV aligned across main and the redesign branch, 2 November 2026: month
  dates, the full list of earlier roles, a Selected Projects section and grouped
  skills covering local AI, testing, CI and data. Main's print CV fills two A4
  pages; the contact boxes size to their text.
- [x] CV fills two A4 pages, ordered for the target roles, 11 November 2026
  (`fix/cv-layout`). Two earlier attempts fitted two pages by removing things:
  7 November condensed the wording, and the first 11 November fix forced a
  page break that left 29mm and 55mm blank. The cause was order, not length:
  the earlier-roles block cannot split and sat on the page boundary. Now page
  one is summary, Selected Projects and Skills (the evidence for the creative
  technologist title); page two is Experience, Education and Languages. The
  full wording from before 7 November is back. Measured from a Chrome A4 PDF,
  both pages looked at: about 12mm spare at the foot of each. `@page` is A4;
  a browser that ignores it and prints US Letter would run to a third page.
  Safari's print is not checked.
- [x] CV projects and earlier roles, 7 November 2026 (`fix/cv-projects`):
  Earlier Experience is a titled entry with a dated two-column list instead of
  a grey run-on paragraph. Selected Projects is Quiver, Solana Diary and the
  AI development framework (hooks, templates, audit agents, CI), taken from
  the case studies and `_projects-admin`; the two UNCX bullets they repeated
  are removed. Dev-workflow "gates" wording now names the hooks. The skills
  list keeps Supabase, row-level security, OAuth, Sentry, Playwright and
  Next.js; the Badger Club and Noticia Lingo studies evidence them, though no
  CV project line now does. Not yet previewed or printed: Tailscale was
  stopped, so the preview controller was unreachable, and the two-page print
  length above is unconfirmed. The redesign branch's CV is not updated.
- [x] CV summary, 2 November 2026: the UNCX tenure line read "the last four
  years"; it now reads five years, matching November 2021 to November 2026. The homepage UNCX stat now
  stops at that end date and reads 5 yrs; the CV role dates read 2021 - 2026.
