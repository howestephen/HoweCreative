---
status: active
author: stephen+claude
updated: 2026-12-24
generated_by: claude
generated_at: 2026-11-11T21:30Z
generated_from: conversation
---

# ROADMAP

## Current Milestone

- [x] Cards: four evidence-backed badges; Sapien emphasises After Effects,
  Solana Diary includes Figma. Hero: italic closing line, 5% tighter spacing.
  Checks passed.

`3.1 Maintain the live editorial site`

Milestone 3.0, the career-focused editorial redesign, shipped to `main` on
19 July 2026 (merge 85dd2c7). Work now goes to `main` as maintenance.
`codex/creative-technologist-portfolio` stays a separate branch for further
work; it is not merged and, since 2 November 2026, not deployed.

Open:

- [ ] **Order of work agreed 20 November 2026.** First finish and sign off
  the layout and asset work on `claude/case-study-chapters` and merge it to
  main, together with anything else that belongs to the main design system
  (for example `fix/video-captions` once proofread). Then retrofit this
  project to the current house kit (its `scripts/selftest_code_quality.py`
  still calls the retired `code_evidence_check.py`). After that only two
  branches stay open, untouched until Stephen is happy with them:
  `codex/creative-technologist-portfolio` (the creative technologist
  redesign with the face animation) and `claude/showreel-redesign` (the 3D
  design, confirmed 21 November 2026). They are dealt with after the
  retrofit.

- [ ] **Next.** Retire the deferrals one by one; when none is left,
  `check-code-quality.mjs` can replace the project's `check` script. First: the `any` in
  `api/contact.test.ts`. Spec: `specs/2026-11-15-zero-lint-and-type-findings.md`
  (about 290 lint findings, 59 type errors, 3 files over 300 lines).
- [ ] **Then.** 100% test coverage, enforced in the gate; not measurable today:
  `specs/2026-11-15-test-coverage-to-100.md`.
- [ ] **After that.** Testing, security and quality programme:
  `specs/2026-11-15-testing-security-quality-programme.md`.
- Redesign: waits for Stephen's decision on a direction; handoff (`handoffs/2026-11-11-cv-two-pages-and-redesign.md`, local only).
- Captions for the 11 narrated videos (A1 below) wait for Stephen's proofread
  on `fix/video-captions`.
- Decide on the 15 images the September image review marked CUT.
- Send a test message through the production contact form.
- [x] **Unlisted showreel pages (1 December 2026).** The four standalone
  reels play at `/reel/<slug>`, unlinked and noindex, full quality from R2
  (ARCHITECTURE.md, External integrations); `/reel` lists them with copy links.
  Duration labels match the player’s whole-second display: master 1:16,
  Creative Technologist 1:01, Motion and 3D 1:15, short 0:31. Verified
  against all four published R2 files; all ten reel-page tests pass.
- Print preview `/cv` in Safari.
- [x] At 320px the hCaptcha widget (a fixed 302px) made the page scroll
  sideways. It now fits; checked on the live site, 10 December 2026.
- [x] **Search, accessibility and speed pass (10 December 2026).** Only
  the home page is in search, its title and description led by name, role and
  place; CV, archive and studies are out (ARCHITECTURE.md, Pages and search). The home page and archive are rendered at build time, `www`
  redirects to the bare domain and unknown addresses return 404. Form fields
  have stronger borders and placeholders, and archive headings are in order.
  Same-server mobile test: main content in 2.7 s, from 3.9 s. Still open for
  accessibility: the video captions above.

## Asset pass from Portfolio Assets - 20 November 2026

Source: the sorted Portfolio Assets folder, reviewed from its contact sheets.

- [x] New studies: Sapien (a UNCX partner), Tombland (music videos from
  licensed stock footage) and Switch Studios Blackjack (released films, led
  by a silent six-up of different scenes).
- [x] UNCX rebrand: the launch film is removed (kept in
  `assets-archive/replaced-2026-11-20-asset-pass/`); eight films and twelve
  marketing stills added; copy states who did what in each stage.
- [x] Academy: ten more films. Video and 3D System: the WAGMI Games lock
  announcement, the 67-film sheet, six renders and a twelve-loop wall.
  Unified Menu: the phone view.
- [x] Archive: earlier UNCX stages with period labels, StreAMM logos,
  Kaleio, Mide, A Walk To Stoke Park and three early films. The Chalet
  Chardons film now ends before its closing contact card, which showed two
  personal email addresses.
- [x] Films compressed for slow connections: the 58 new films re-encoded
  from their originals at each film's own frame rate (motion graphics at
  1080p, live action at 720p, capped bitrates, 96 kbps audio), 385 MB in
  place of 651 MB. No film loads before play (`preload="none"`); posters are
  served from the small WebP copies through `posterUrl`.
- [x] Poster audit: all 82 film posters reviewed; 64 replaced with settled
  title shots or, where a film has no title, a strong still.
- The films stay on the site, not on YouTube (owner decision, 20 November
  2026). Since 1 December 2026 they play from R2, not the deployment.
- [x] Layout, 20 November 2026: every study opens on a full-width 16:9
  header (film or key image), captioned by a Role, Client, Year and Status
  row and its tags; then the summary in the headline face, the seven
  sections as blocks (set-up, outcome and reflection full width, the outcome
  inverted; the working detail in pairs), then a pannable Images row and
  Films row of one height. Tiles are 16:9 and show landscape and square
  images whole. Archive rows put the words on top and the films and stills
  beneath in one grid of three. Sapien, Tombland and Switch Studios cards are
  now logo cards like the rest (old cards in `assets-archive/`). The home grid is twelve equal cards in four rows of
  three: Quiver is no longer a wide card, and the "This Site: An Agentic
  Build System" study is removed (card image kept in `assets-archive/`).
- [x] Study page on libraries, 20 November 2026: the overlay is a base-ui
  Dialog, the image and film rows are Embla carousels, and the blocks are
  cva variants (DESIGN.md, "This project's layers"). Section blocks keep
  their borders with the text centred both ways; list points are split by
  short red rules. Copy trimmed to about two thirds on every study.
- [x] Case study chapters (merged to main on 1 December 2026 after design
  approval and the full copy review; branch retired): each study opens on
  a headline beside its summary, then The brief, The approach and The result
  as blocks with the study's chosen images inside, then the remaining images
  and the films. Study cards recoloured to the brand black (originals in
  `assets-archive/`). Merge, then retire the branch.
  Added on the branch, 21 and 22 November 2026, waiting for the same
  sign-off:
  - Archive page: opens straight on the earlier work (the repeated current
    studies and profile are gone), with Open all / Close all. Each entry has
    one paragraph (summary and credit together). Media fill the row width:
    single films full width, mixed sets split into films beside stills,
    level rows or masonry, whichever wastes least (`fillSpan`,
    `columnWaste`, `rowSizes` in `src/app/pages/Archive.tsx`, tested).
  - UNCX archive regrouped into two eras: early Unicrypt and UNCX (2021 to
    2023) and the first rebrand (2023 to 2024). The wrong token image and
    the Goerli duplicate with the wrong font are removed. X-Trending is its
    own entry (two films, six uncropped stills). Kaleio is dated 2024, noted
    as rejected by the client.
  - Quiver: eleven more stills from the PC's Quiver folder (matched empty
    and arrow plates, banner hall, launch rules, archer shots), set in the
    brief, approach and result chapters. Nothing from the ident-recreation
    folder is used. The mist test is removed; the archer and impact test
    clips play at 2.5 times speed (4 s and 2 s), as the finished films do.
    Retired files are in `assets-archive/retired-2026-11-20-layout/quiver/`.
  Handed to Codex for review feedback, sign-off and merge:
  `handoffs/2026-11-22-case-study-chapters.md` (local only).
- [ ] Design pass, one stage at a time with Stephen's review after each:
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
- [x] Book Your Wellness: four films added (animated logo, search bar
  animation, booking walkthrough, host registration), all with test
  accounts only. The full sign-up recording and the accommodation set-up
  recording stay out. A Walk To Stoke Park now ends before its credits card.
  The current archive selection shows the animated logo, one booking
  walkthrough and the sign-up design still.
- [x] One Man's Work, Another Man's Play: the full 12 min 30 s university
  documentary is part of Early films in Earlier work. The source's squeezed
  1440×1080 image is restored to 1920×1080 square-pixel 16:9 at 25 fps,
  with original framing and credits. English captions are in draft for
  review. One shared line describes Stephen Howe's work across directing,
  audio and editing on all three university films.
- The new films have not been watched through on the site.

- [x] Branch preview: responsive masthead drawing, mobile work list, process examples, career and contact alignment, and wider tablet study chapters. The study header and media use the homepage width. Career history pairs attributed role notes with expandable qualifications.

- [x] Homepage hiring journey on the private branch. The redrawable print leads into a portrait introduction, nine evidence-led covers and three illustrated methods. Skills appear alongside the work. The CV leads with creative production and the enquiry reflects the same role focus. Original covers are held in the local media archive. The live release still awaits the copy review.

- [x] Simplified the private preview to a headline and redrawable print, nine curated studies in one sequence, and a short account of the working approach across briefs. Project-specific film techniques are covered in the case studies.

- [x] Whole-page design pass on the private branch, 23 November 2026. The
  homepage follows one system (DESIGN.md, Homepage): a masthead with the
  headline, introduction, two actions and the drawing window; nine equal
  study cards; three practices with working material; one dated list for
  career and education. Films rest as posters with a play button across the
  studies and archive, study tags are one line, lone archive films and
  full-length page captures are capped. The three practice descriptions are
  draft wording for the owner's copy review. Checked at 1365, 820, 393 and
  320 px; 182 tests, typecheck and lint pass.
- [x] Showreel in the masthead, 24 November 2026, since replaced: a silent
  25-second cut took over from the generative drawing (component in history at
  e8ab710). Study text, the archive title and the on-screen CV follow the
  homepage system.
- [x] Live masthead composition, 24 November 2026, since replaced: a Remotion
  composition played in the page (decision D001,
  `specs/decisions/2026-11-24-remotion-masthead.md`).

- [x] Choreographed masthead for the private branch, 24 November 2026.
  The Remotion sequence grows a pair of UNCX films into a 49-film wall
  and transitions to a Quiver shot sequence. The headline moves line by
  line on the same clock, the phone shows smaller groups in succession,
  and reduced motion holds a still. Owner preview and copy review precede
  the main merge.

- [x] Integrate the full-screen reel preview and the existing brand red
  on the case-study chapters branch. The homepage header sits over the reel
  and returns to paper below it. The masthead rail links directly to
  Selected work, with the heading brought closer to the transition.
  Uses separate landscape and portrait website cuts. Awaiting owner review.

- [x] Recut the homepage reel from source for desktop and phone. Launch
  films and lock announcements share one travelling wall. The Solana Diary
  sequence assembles approval, code and publishing outputs, then a short
  Figma beat shows interactive product work. Reviewed revisions mix Academy,
  launch and lock films in one steady pan that carries through the transition.
  Source-sized imagery and separate layouts for Solana Diary and Figma
  improve readability. The poster matches the opening frame and the closing
  frame stays on screen. Owner review remains open.

- [x] Integrate the source-paced website film and its responsive credits. The
  landscape and portrait cuts share a 33.48-second edit. A moving camera
  connects the mixed-format UNCX films. Solana Diary pairs editorial review
  with published graphics, and a single Figma canvas shows the prototype
  connections. Reading motion now follows the actual page and study
  scrollports in both directions, with independent artwork and caption movement.

- [x] Private masthead edit, 24 November 2026. Both screen formats show the
  Quiver impact, a Solana Diary edition taking shape, working Figma boards,
  the travelling UNCX film wall and the animated model library. Both return
  to their opening picture for replay. The previous edit is archived locally.

- [x] Recut the Quiver release and return. Frame 49 anchors the opening and eight-second hold. Diary, Figma and the UNCX film wall have independent desktop and phone framing.

- [x] Give each portfolio card and each ruled list entry a single scroll entrance. Use the standard outlined controls for earlier work and earlier roles.

- [x] Recut both masthead films around the kneeling Quiver take and timber impact. Show the original Solana Diary tables and editorial covers, the connected Launchpad board and a composition of freestanding UNCX models.

- [x] Stagger all nine Selected work cards within their responsive rows. The entrance completes when scrolling stops, and keyboard focus settles each card immediately.

- [x] Develop the masthead film's Quiver loop, Diary sheet, prototype pans, film wall and 32 UNCX models. The masthead handoff lists the cuts.
- [x] Feature the Sapien launch film above its case study and place the promo in Films.
- [x] Retune the responsive work grid so each project enters as a whole card and the rows settle while reading.
- [x] Choose four project covers specifically for Selected work and give How I work its own dark section of paired working materials.
- [x] Replace Sapien's logo-led Selected work cover with the launch film's animated phone composition.
- [x] Match the fixed navigation to the masthead and How I work backgrounds as both sections pass under it.
- [x] Masthead film reframed for the page, 26 November 2026 (v23). Diary, prototype and landscape 3D scenes sit in the frame's clear area. Checked at 1440, 1920, 2560 and 390 px.
- [x] Seven studies gain chapter images matched to their text, 26 November 2026. Two Quiver stills with faulty bow lines are archived.
- [x] Masthead film, 27 November: opens on the held breath, the Diary sheet assembles outward and runs past every edge, the prototype notes continue onto the whole wired launchpad prototype, and lock announcements take one wall cell in nine.
- [x] How I work restores the live site's three principles with project examples. Study copy follows the owner's 26 November facts. Switch Studios and Tombland wait for his own rewording.

## Stephen

Checked against the live site and the repository on 1 December 2026. The
content questions from 20 to 22 November (asset pass, archive shortlist, UNCX
film periods, X-Trending, bento graphics, university films, captions,
node-cubes graphic, Mide source) are settled and closed; the site went live
after the full copy review. Switch Studios stills keep their standing rule in
the local rules file. The publication-scan secret is already gone (no Actions
secrets remain). Agents check the Vercel Git settings themselves.

- [S] Set a Deployment Retention Policy in the Vercel project settings
  (Settings, Security) so old deployments are deleted automatically: each push
  adds about 1 GB. Superseded deployments were removed by hand on 1 December
  2026 (only the live one remains).
- [x] Approve a Cloudflare R2 allowance (expected inside the free tier) so the
  heavy films move off Vercel, which stops the storage warnings for good.
  Approved 1 December 2026: £5 ceiling, 24 hours; about 0.7 GB, inside the
  free tier.
- [x] Approve a publication-scan exception for `vercel.json` (the scan read
  header names as secrets). Approved and added 1 December 2026.
- [S] Optional: move the howecreative.co.uk DNS from IONOS to Cloudflare so
  the showreels (and later the heavy films) serve from a media subdomain
  instead of the rate-limited r2.dev address.
- [x] In Google Search Console, request indexing of the home page, so the
  December search changes are picked up sooner. Done 10 December 2026.
- [S] Print the CV from an iPhone and confirm it is two pages.
- [S] Say when the Dribbble profile is updated, so its link returns to
  Contact (hidden 1 December 2026).
- [S] Enable Dependabot alerts on the repository (still off on 1 December).
- [S] Optional: set DMARC to `quarantine` at IONOS; confirm hCaptcha is on
  in Web3Forms.
- [S] Complete the shared allowance record (the kit's COST_CONTROLS.md), then
  connect the project in CircleCI: GitHub App, triggers "Pushes to default
  branch" and "Pushes to open non-draft PRs", auto-cancel on.
- [S] Decide the parked branches: `codex/creative-technologist-portfolio`
  (holds the unpushed kit alignment), `claude/showreel-redesign` (local) and
  `fix/video-captions`: retire, tag or keep each.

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
  in `~/Videos/Grok Showreel (reference)/reference-stills/` and two films):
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

## Archive review (17 November 2026)

The full work archive (four sources, about 68,000 files) was catalogued, contact
sheeted and tagged, then given two independent taste reviews (UNCX era and
earlier work). Outcome, all local and git-ignored under `assets-archive/`:
133 final candidate assets (74 UNCX, 24 UNCX partner brands, 35 earlier work),
website-ready copies in `assets-archive/web-candidates-2026-11/` (WebP at a
2560 px long edge, H.264 at 1920 or 1080 square, no audio), review boards and
four still-based showreel concept cuts. Stills under 2560 px were upscaled
with 4x-UltraSharp; old live-action films were restored conservatively
(deinterlace, bars cropped, Lanczos scaling, mild levels), never with a GAN.

- [x] Stephen approved the picks (17 November) and settled authorship:
  Switch Studios promos are public releases, the Hot Biscuit posters are his
  own, Kaleio is his, Noor and another designer's posters are excluded, and
  partner-brand films are left out. A clean 4K UNCX ident replaces the
  watermarked one.
- [x] Stills shipped: the UNCX studies (3D system, rebrand chapters for 2022,
  2024 and 2025, Academy, app concepts, Quiver, Solana Diary) and Earlier Work
  (Kaleio, Switch Studios and an early-years row added; 412, Hot Biscuit,
  Chalet Chardons and Qtac strengthened; Burger Theory trimmed; Book Your
  Wellness cut). Retired images are in `assets-archive/main-retired-2026-11-17/`.
- [x] Films: the UNCX video set (20 films), Academy, Quiver, Kaleio,
  Switch Studios and restored early films. All 101 site films, the masthead
  included, moved to R2 on 1 December 2026 (ARCHITECTURE.md, External
  integrations); none ships under `public/`.
- [x] Partner-brand study (StreAMM 3D logos and logo design, Sapien, xTrend):
  needs project facts from Stephen before copy is written. Resolved as a
  Logo Design entry in Earlier Work (StreAMM, xTrend and Crypto Labz marks,
  rendered from the original design files), 17 November 2026.
- [x] Rollback (17 November 2026): the archive content changes of that day
  were published without Stephen's review; the site content returns to its
  earlier state. Changes are rebuilt from his sorted folders on a branch and
  reach main only after he reviews a preview and approves.
- [x] Correction (17 November 2026): Stephen's sorted Portfolio Assets
  folders are the source; other drives only supply supporting assets, and
  only final designs he made. Kaleio (video only) and Early Years (assets
  not his) wait for their videos; Book Your Wellness returns to its page
  until its videos ship; Logo Design shows final logos and his 3D renders;
  Hot Biscuit shows the posters from his sorted folder.
- [ ] Videos from the sorted folders (UNCX, Quiver, Sapien, Book Your
  Wellness, Chalet Chardons, Tombland, travel blog, Kaleio, university and
  Hot Biscuit films) go on the site once object storage is approved.
- [x] Earlier Work is the full archive and keeps earnest older pieces
  (Stephen, 17 November 2026): Book Your Wellness is back with its logo,
  holding page and a sign-up banner, and the trimmed 412, Hot Biscuit, Qtac
  and Burger Theory pieces are restored. Entries run newest first and the
  heading reads its span from the entries.
- Constraint: Inferior Earth Productions work stays off the site and reel
  (contractual restriction).

## Accessibility and layout refinements (2026-10-13)

A review of live main at 390, 768, 834, 1024, 1280 and 1440 found one WCAG A
failure (no captions on narrated video), four tablet layout faults and eight
small refinements. Brief, measurements and log:
`handoffs/2026-10-13-a11y-and-layout-refinements.md` (local only).

- ✓ 30 October 2026: A2, A3, L1 to L4 and R1 to R8 are merged to main. One
  keyboard focus ring site-wide; no on-screen text below 11px; mono text uses
  two shared styles, `label-mono` and `meta-mono` in `src/styles/theme.css`;
  the hero stats, header, What I do and work grid hold their layout from 640
  to 1279; the study banner takes its image's ratio; the CV controls sit on
  the CV column. `src/app/refinements.test.tsx` covers each item.
- [ ] A1: Whisper transcripts, corrected, for the 11 narrated videos are on
  `fix/video-captions`, waiting for Stephen's proofread. The other 11 videos
  with an audio track carry music only.

## House kit retrofit (13 November 2026)

Branch `chore/retrofit-2026-11-13`, cut from main (0e525fa), kit source commit
a82c9a8; merged to main on 13 November 2026 with Stephen's approval
(4e462b6). The earlier CI-scope and October retrofit notes are in
`_archive/2026-11-13-roadmap-ci-and-october-retrofit.md` (local only).

- Rules: CLAUDE.md keeps its local rules and adds the canonical autonomy lines;
  CONVENTIONS.md is the kit's current text; ONBOARDING.md declares L2.
  Deliverables and `code_checks` are declared in `scripts/validate.config.json`.
- Code tooling: `check`, `ci:pr` and `ci:main` scripts, the kit's
  `.circleci/config.yml` unchanged, `selftest_code_quality.py` and the evidence
  gate. `.github/workflows/ci.yml` (the old GitHub Actions copy of the same
  checks) and `scripts/selftest_site_checks.py` (the old pre-push suite) are
  replaced by them and removed. Until CircleCI is connected, pull requests have no hosted
  check; the commit gate's evidence is the only automatic one.
- Vercel: `vercel.json` holds `git.deploymentEnabled`
  `{"**": false, "main": true}`; `.vercel/` is the project link only. Hosted
  acceptance, dashboard, CLI and deploy-hook routes are not inventoried.
- [ ] Bring the code to the kit's strict settings and swap the kit's
  `tsconfig.json`, `eslint.config.mjs` and `check-code-quality.mjs` in: the
  first open item.
- [x] Heavy media (rule 5a, no file over 5 MB under `public/`): every MP4
  moved to R2 on 1 December 2026; local copies kept in
  `assets-archive/r2-media/` for re-upload.
- [ ] Open from before: CI runtime headroom and hosted acceptance are not
  recorded; Codex and Cursor wiring and which agent-host events fire are
  unverified.
- Merged with main on 13 November 2026: `claude/showreel-redesign` (local
  only) and `fix/video-captions`. `claude/brief-machine` was deleted on
  16 November at Stephen's request. Not
  merged: `codex/creative-technologist-portfolio`, a separate site (40
  conflicts); it waits for Stephen's redesign decision.

## Kit alignment (15 November 2026, MacBook Pro)

Source kit commit: `83681f9b`.

On `main`, then carried by hand onto `codex/creative-technologist-portfolio`
(separate lines; main is not merged into it). All kit documents, machinery
and `.claude/settings.json` are current, CLAUDE.md and CONVENTIONS.md carry
the kit's text with the project's own rules kept under headed sections.

- Still to merge main for this: `fix/video-captions` and
  `claude/showreel-redesign` (local only).

## Goal

- Make Stephen’s value legible to a hiring manager or client in seconds.
- Lead with outcomes, career evidence, and systems thinking rather than theme.
- Support Creative Technologist, AI Designer, and Design Engineer applications.
- Provide an ATS-readable, printable CV that any visitor can save as a PDF.
- Keep the work visually distinctive through a restrained editorial system
  that leads with the showreel.

## Completed in the editorial redesign

- ✓ Employer-focused positioning and light-first editorial art direction.
- ✓ Outcome-first index for nine case studies.
- ✓ Solana Diary and agentic portfolio case studies.
- ✓ Full 2005-present career history.
- ✓ Standalone `/cv` route with print / save-as-PDF control.
- ✓ Contact form replacing the public email address.
- ✓ SEO, social metadata, favicon, and structured person data.
- ✓ Browser-compatible Web3Forms free-plan submission.
- ✓ Lazy-load the standalone CV route.

## Redesign launch checks

1. ✓ Responsive and accessibility QA of the editorial homepage (a11y audit
   clean; no overflow at 375/768/1280; reduced-motion honoured site-wide via
   `MotionConfig`; work rows keyboard-operable with `aria-expanded`).
2. ✓ `/cv` print contract verified in code (`@page` margins, `.no-print`
   controls, forced white background; lazy chunk + fallback confirmed).
   Remaining: a manual print preview in Chromium and Safari before merge.
3. ✓ Career claims, dates, and metrics reviewed for consistency across
   the homepage, case studies and CV sections of `src/app/data/site-content.json`.
4. Test the production contact flow on the next Vercel deploy (the build now
   embeds `EMAIL_ACCESS_KEY`, already present in all Vercel environments;
   requires an SSO-authenticated visit to a preview, or production after merge).
5. ✓ Bundle composition reviewed: 162 kB gzip main chunk, icons split, CV in
   its own lazy chunk, three.js absent from the editorial build.
6. ✓ Deprecated components removed, 3 October 2026: 15 unmounted legacy
   components, three helpers and their three tests, then the three.js and
   React Three Fiber packages only they used. The built JavaScript is
   unchanged apart from file hashes; the CSS drops only their unused utilities.
7. ✓ Merged to `main` on 19 July 2026 (85dd2c7).

## Production Maintenance

- [x] Package security updates, 24 December 2026: `npm audit` clean.

- [ ] Later, after go-live (Stephen, 1 December 2026): a test that fails when an image under `public/` is added or changed without fresh `thumbs/` copies (`scripts/build-thumbs.mjs`). All 1,550 copies matched on 1 December; nothing enforces it.

- [x] CV palette and education bullets unified (December 2026). Checks passed: typecheck, lint, 191 tests, build, two-page A4 export.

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
- ✓ UNCX Rebrand and Academy study banners, 7 October 2026: the card and
  full-width study header share an image, but browsers could keep an older
  full-size copy while fetching new thumbnails. Both image URLs now carry a
  content-hash version, including every responsive WebP candidate, so the
  current Rebrand marks and Academy corner logo appear consistently.
- [x] Fix the findings of the October 2026 full audit of both sites: 39
  findings (3 P1, 12 P2, 24 P3) in
  the audit findings (`docs/reviews/2026-10-03-full-audit.md`, local only), packaged as
  WP-1 to WP-14 in the audit work plan (`docs/plans/2026-10-03-audit-work-plan.md`, local only).
  Done for main, including the enforced CSP and HSTS headers in `vercel.json`.
  Deferred: WP-5, WP-6 and WP-12 belong to the redesign branch, which Stephen
  keeps separate (owner: Stephen). Decision 5 (no captions) was reversed on
  13 October; see A1.
- ✓ Figma source exports, 6 October 2026: 18 App Prototyping, Unified Menu
  and Solana Diary gallery images, which were canvas screenshots at mostly 0.2
  to 0.9 pixels per canvas pixel, are re-exported from Figma at their original
  framing, up to 4096px wide as WebP q85, with regenerated retina variants.
  `nft-minting-wireframes` showed the vesting flows and is now
  `vesting-flow-wireframes`. Added: the Blueprint desktop concept, the NFT
  minter trait preview and the Solana Diary layout approaches. Tests now check
  every gallery image and variant exists and that originals stay within 4096px
  wide and 1 MB. Every Figma page and frame is archived in the git-ignored
  `assets-archive/UNCX Archive/screenshots/`; replaced originals are in
  `assets-archive/replaced-by-figma-exports-2026-10-06/`.
- ✓ Study layout, 6 October 2026: on desktop the text column sets the study's
  height. Videos sit at its foot, each at its own shape, level with the end of
  the text; the gallery fills the space above as a stacked grid and only scrolls
  sideways when even small tiles would not fit. Phones keep the swipe strips.
- ✓ Media pass, 6 October 2026: nine UNCX films were H.265, which only plays
  where the device decodes it; they are re-encoded to H.264 (VMAF 97.4 to
  98.9; 268 MB to 120 MB), with a test that rejects H.265 and late indexes.
  Rebrand: the old Unicrypt banner is gone and the card shows the Unicrypt mark
  becoming the UNCX mark, both in the cut-out style; brand
  colours, YouTube cover and launch banner added. Academy: its card carries the
  UNCX corner mark, and five live-site captures sit beside their Figma designs
  in place of fifteen Figma-only page shots; three explainer films added. Video
  and 3D System: eight 3D renders (2x upscaled with UltraSharp) and three launch
  films added. Replaced files are in
  `assets-archive/replaced-2026-10-06-media-pass/`.
- ✓ Rebrand website sections, 6 October 2026: recaptured whole from
  uncx.network at 2x, since the earlier crops were fixed slices that cut
  through sections. The agency's concept directions are removed, since not
  all were used. Replaced files are in
  `assets-archive/replaced-2026-10-06-section-recrops/`.
- ✓ Quiver, 6 October 2026: the study features the advanced film with the
  phone; the edits without the phone follow as secondary films.
- ✓ Audit fixes, 3 October 2026: `/work/<slug>` links from the CVs redirect
  to the study, crawlers are kept off `/particle-redesign` by `robots.txt`, and
  the two white logotypes are replaced by grounded and black-text versions.
  The contact form shows an hCaptcha widget and sends its token to Web3Forms.
- ✓ Audit fixes, 5 October 2026 (WP-2): Back closes an open gallery with its
  study, Back to the archive keeps the scroll position, and nine study videos
  have posters.
- ✓ Audit fixes, 5 October 2026 (WP-4): header, contact and footer links and
  the lightbox arrows reach 44px on phones, CV labels and eyebrows are larger,
  and the open-to-roles dot stops pulsing under reduced motion.
- ✓ Audit fixes, 5 October 2026 (WP-13): the empty captions tracks are
  removed from main's study videos; no film has captions.
- ✓ Audit fixes, 5 October 2026 (WP-11): closing the image gallery returns focus
  to its thumbnail, contact success and error are announced, form fields keep a
  focus outline, the study overlay no longer adds a second banner, gallery
  scrollers are focusable and labelled, the CV controls sit in a nav landmark,
  Escape works from a video's native controls, and a skip link starts the page.
- ✓ Audit fixes, 5 October 2026 (WP-7): `robots.txt` names a new `sitemap.xml`
  (home, archive, CV and each study; no redesign URLs), a `usePageMeta` hook
  gives the archive, CV and each open study their own title, description,
  canonical and Open Graph tags, `trailingSlash` is off, and an Apple touch
  icon, PNG favicon and web manifest are linked. Since 10 December 2026 the
  sitemap lists only the home page (ARCHITECTURE.md, Pages and search).
- ✓ Audit fixes, 5 October 2026 (WP-9): the contact form and API reject malformed or over-long input with a clear message, and a hung send times out after 15 seconds.
- ✓ Audit fixes, 5 October 2026 (WP-8): Fraunces, Instrument Sans and IBM Plex Mono
  are bundled from Fontsource packages instead of Google Fonts, with the body and
  headline faces preloaded; no third-party request remains.
- ✓ Retina image pass, 30 September 2026: cards, study images and gallery
  thumbnails are served through `ResponsiveImage` from generated WebP sizes,
  so every one meets retina resolution; 26 originals shrunk by the 2400px cap
  are restored. Six repeated Quiver stills leave the gallery, the test videos
  get distinct posters, and gallery thumbnails now open the image clicked.
- [x] Done: Badger Club and Noticia Lingo were recaptured at 2x on 30 September
  (commit 555c853), and the UNCX website sections and Academy pages on
  6 October. Original item: Recapture the screenshots taken at 1x at 2x: Badger Club and Noticia
  Lingo (1920px), the UNCX website sections and Academy pages (1440px). They
  are the images still below retina resolution when shown large.
- [ ] Decide on the 15 images the September image review marked CUT, listed
  under the case study audit. Stephen's decision.
- ✓ Added Google Search Console HTML ownership verification to the canonical
  production homepage.
- ✓ Quiver and the work card grid, September 2026: the Quiver launch film is
  the featured first study, and Selected work is a card grid (three wide on
  desktop, compact cards on phones) whose studies open in an overlay. The open
  study is kept in the URL (`/?study=quiver`) so it can be shared directly. Close and
  Escape always return to the grid; Back does too when the study was opened
  from it.

## Acceptance Criteria

- A first-time visitor can answer who Stephen is, what he does, what proves it,
  and how to contact him from the opening viewport.
- Case studies expose meaningful detail with keyboard and touch input.
- The page remains understandable with animation disabled.
- `/cv` is readable on screen and exports cleanly without site chrome.
- Contact submission succeeds in production and fails with a useful message.
- Tests, typecheck, lint, and production build pass.
- No redesign-specific regressions remain at common phone, tablet, and desktop
  widths before merge.

## Adjacent System Boundary

The Solana publishing pipeline is represented here as portfolio content. Its
Railway, Postgres, Telegram, and X runtime remains a separate deployable and
must not be coupled to the Vercel portfolio.
