---
status: active
author: stephen+claude
level: ALL
updated: 2026-12-24
---

# Changelog - November 2026 content and design

Moved from ROADMAP.md on 24 December 2026 as written. An "awaiting review" or "remains open" note here was settled when the work merged to main on 1 December 2026.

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
- [x] Earlier Work is the full archive and keeps earnest older pieces
  (Stephen, 17 November 2026): Book Your Wellness is back with its logo,
  holding page and a sign-up banner, and the trimmed 412, Hot Biscuit, Qtac
  and Burger Theory pieces are restored. Entries run newest first and the
  heading reads its span from the entries.
- Constraint: Inferior Earth Productions work stays off the site and reel
  (contractual restriction).
