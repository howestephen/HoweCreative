---
status: active
author: stephen+claude
level: ALL
updated: 2026-12-24
generated_by: claude
generated_at: 2026-11-11T21:30Z
generated_from: conversation
---

# ROADMAP

- Keep active, blocked, deferred and upcoming work on the roadmap.
- Keep milestone detail in `specs/milestones/`.

## Status Legend

| Status | Meaning |
|---|---|
| `planned` | Work queued |
| `in_progress` | Work started |
| `blocked` | Work awaits a named prerequisite |
| `done` | Work verified |
| `deferred` | Work held by owner decision |
| `retired` | Work closed without completion by owner decision |

- Record deferred work with the owner, date and return trigger.
- Cite the dated owner decision when retiring or dropping an item.
- Keep deferred work live until its return trigger is met or the owner retires it.
- Retain each open task and its dependencies when refreshing the roadmap.
- Archive completed or retired items with their evidence.

## Project Summary

- Goal: make Stephen's value legible to a hiring manager or client in seconds, leading with outcomes, career evidence and systems thinking rather than theme; support Creative Technologist, AI Designer and Design Engineer applications; offer an ATS-readable, printable CV that any visitor can save as a PDF; keep the work visually distinctive through a restrained editorial system that leads with the showreel.
- Current level: see ONBOARDING.md.
- Active domains: none.
- Current phase: 3.1, maintain the live editorial site. The redesign shipped to `main` on 19 July 2026 (85dd2c7) and the case-study chapters on 1 December 2026; work goes to `main` as maintenance.
- Completed work: [docs/changelog.md](docs/changelog.md).

## Stephen

- [S] Set a Deployment Retention Policy in the Vercel project settings
  (Settings, Security) so old deployments are deleted automatically: each push
  adds about 1 GB. Superseded deployments were removed by hand on 1 December
  2026 (only the live one remains).
- [S] Optional: move the howecreative.co.uk DNS from IONOS to Cloudflare so
  the showreels (and later the heavy films) serve from a media subdomain
  instead of the rate-limited r2.dev address.
- [S] Print the CV from an iPhone and confirm it is two pages.
- [S] Say when the Dribbble profile is updated, so its link returns to
  Contact (hidden 1 December 2026).
- [S] Enable Dependabot alerts on the repository (still off on 1 December).
- [S] Optional: set DMARC to `quarantine` at IONOS; confirm hCaptcha is on
  in Web3Forms.
- [S] Design pass, one stage at a time: review the accessibility stage. The
  design approval, copy review and merge of 1 December 2026 are on record;
  this review is not, so the task stays open. Stages:
  [docs/changelog.md](docs/changelog.md#design-pass-stages-recorded-24-december-2026).
  The independent design review under Tasks does not replace it.
- [S] Complete the shared allowance record (the kit's COST_CONTROLS.md), then
  connect the project in CircleCI: GitHub App, triggers "Pushes to default
  branch" and "Pushes to open non-draft PRs", auto-cancel on.
- [S] Decide the parked branches: `codex/creative-technologist-portfolio`
  (holds the unpushed kit alignment), `claude/showreel-redesign` (local) and
  `fix/video-captions`: retire, tag or keep each.

## Tasks

### Now, in this order

- [ ] **Order of work agreed 20 November 2026.** First finish and sign off the layout and asset work on `claude/case-study-chapters` and merge it to main (done 1 December 2026), together with anything else that belongs to the main design system (for example `fix/video-captions` once proofread). Then retrofit this project to the current house kit: the rule documents moved on 24 December 2026, the tooling is the task below. After that only two branches stay open, untouched until Stephen is happy with them: `codex/creative-technologist-portfolio` (the creative technologist redesign with the face animation) and `claude/showreel-redesign` (the 3D design, confirmed 21 November 2026). They are dealt with after the retrofit.
- [ ] **House kit tooling behind the shared template.** Found 24 December 2026: scripts, checks, CI, package, settings and ignore files still follow the November kit. Work through what `retrofit-check.py --project .` prints. It includes:
  - `scripts/selftest_code_quality.py`, which still calls the retired `code_evidence_check.py`, so its `--evidence` command no longer works; the staged secrets check, coverage, browser, visual and mutation lanes; and `tests/e2e/support/visual.ts`, which DESIGN.md's screenshot set needs.
  - Fitting the testing programme below to the current kit where they differ, and filling in REVIEW.md, METRICS.md, RELEASE.md and COST_CONTROLS.md for L2.
  - `vitest.config.ts` (the 100% coverage gate from L2) and `scripts/assurance-tools.json`, both as at `918e009a`.
  - README.md and ARCHITECTURE.md still describe the old Remotion and Canvas masthead; the page plays a film.
  - The rule documents match the template at admin commit `918e009a`.
  - Verified when `retrofit-check.py` reports no gap, or each remaining one is recorded as not applicable.
- [ ] **Next.** Retire the deferrals one by one; when none is left, `check-code-quality.mjs` can replace the project's `check` script. First: the `any` in `api/contact.test.ts`. Spec: [zero lint and type findings](specs/2026-11-15-zero-lint-and-type-findings.md) (about 290 lint findings, 59 type errors, 3 files over 300 lines).
- [ ] Bring the code to the kit's strict settings and swap the kit's `tsconfig.json`, `eslint.config.mjs` and `check-code-quality.mjs` in: part of the same spec.
- [ ] **Then.** 100% test coverage, enforced in the gate; not measurable today: [coverage spec](specs/2026-11-15-test-coverage-to-100.md).
- [ ] **After that.** Testing, security and quality programme: [programme spec](specs/2026-11-15-testing-security-quality-programme.md).
- [ ] Missing design content the review needs: the "L2 - Launch-ready (consolidation)" section of DESIGN.md, with breakpoints, naming and the usability bar. The approved reference and the tokens are recorded there already. Comes before the first design review.
- [ ] First design review of the main journeys (homepage, a study, the archive, `/cv`) under QUALITY.md, by an agent that did not build them. It sets the record of what has been reviewed; it changes no screen.

### Site and media

- [ ] A1: Whisper transcripts, corrected, for the 11 narrated videos are on `fix/video-captions`, waiting for Stephen's proofread. The other 11 videos with an audio track carry music only. This is the one open accessibility failure (WCAG A).
- [ ] Decide on the 15 images the September image review marked CUT, listed under the case study audit. Stephen's decision.
- [ ] Videos from the sorted folders (UNCX, Quiver, Sapien, Book Your Wellness, Chalet Chardons, Tombland, travel blog, Kaleio, university and Hot Biscuit films) go on the site once object storage is approved. R2 was approved on 1 December 2026 and holds all 101 site films; check which of these folders still has a film to add.
- [ ] Send a test message through the production contact form (redesign launch check 4).
- [ ] Print preview `/cv` in Safari.
- [ ] Watch the films added on 20 November 2026 through on the site.

### Hosting, checks and branches

- [ ] Open from before: CI runtime headroom and hosted acceptance are not recorded; Codex and Cursor wiring and which agent-host events fire are unverified.
- [ ] List the Vercel Git settings, deploy hooks and CLI routes here. Agents check them through the Vercel CLI.
- [ ] Merge main into `fix/video-captions` and `claude/showreel-redesign` (local only) before their next commit; both last took main on 13 November 2026.
- [ ] Carry the 24 December 2026 rule documents to `codex/creative-technologist-portfolio` by hand when work on it resumes. Keep that branch's raised ROADMAP.md word limit: its media and audit history is trimmed only with Stephen's approval.

## Deferred

- [ ] Later, after go-live (Stephen, 1 December 2026): a test that fails when an image under `public/` is added or changed without fresh `thumbs/` copies (`scripts/build-thumbs.mjs`). All 1,550 copies matched on 1 December; nothing enforces it.
- [ ] Redesign: waits for Stephen's decision on a direction; handoff (`handoffs/2026-11-11-cv-two-pages-and-redesign.md`, local only).
- [ ] The redesign branch's CV is not updated (recorded 7 November 2026; its last CV change is of 2 November, and main's CV has moved on). Return when work on `codex/creative-technologist-portfolio` resumes.
- [ ] October 2026 audit packages WP-5, WP-6 and WP-12 belong to the redesign branch, which Stephen keeps separate (owner: Stephen). Plan: `docs/plans/2026-10-03-audit-work-plan.md` (local only). Return when that branch resumes.

## Current Next Step

- Smallest next milestone: house kit tooling, then the lint and type findings.
- Reason to do it next: the order of work above, and the later tasks build on it.
- Expected verification: `retrofit-check.py` and `npm run ci:main:full`.
- Known constraints: rendered output and behaviour do not change.

## How to update

- Add one line per task under the matching group.
- Name the prerequisite on blocked lines.
- Record verified outcomes in [docs/changelog.md](docs/changelog.md) before removing completed work.
- Keep standing rules in their guidance document and link the decision that established them.
- Put temporary progress in the handoff.
- Update the active next step and any owner action in the same change.
