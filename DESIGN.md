---
status: active
author: stephen+claude
level: L1+
updated: 2026-12-24
generated_by: claude/technical-documentation-specialist
generated_at: 2026-10-30T13:59Z
generated_from: conversation
---

# Portfolio design system

The page serves studio leads commissioning creative work, hiring managers evaluating a multidisciplinary role and clients deciding who can take a brief through production. The opening introduces the designer and gives visitors a direct route to his portfolio. Selected work gives each visitor a fast route to a relevant deliverable. How I work explains the choices that carry across briefs. Career history establishes responsibility and continuity, and Contact offers a direct enquiry. A visitor ready to act early can reach work, contact or the printable CV from the opening.

## L1  -  Build (bullet-mode)

### Design foundation (before UI)

- Select libraries for the layers the interface needs.
- Derive the visual direction from the brand.
- Design for the [support envelope](./.claude/rules/ui.md#support-envelope): 360 px phones to 1920 px desktops, page zoom to 150% and text alone to 200%.
- Size text in rem or em so it follows the reader's text size.

### Screenshot set

- Every UI change and every UI review produces the same four full-page shots of each affected screen: phone 390x844, tablet 768x1024, desktop 1440x900, and phone with text at 200%.
- The visual lane takes them through `compareScreenshot` in `tests/e2e/support/visual.ts`; nothing else defines the set.
- The agent that built a screen never signs it off; follow the [design review](QUALITY.md#new-or-redesigned-screens-from-l1-design-review).
- Build a basic design system and rendered reference page before product screens.
- Include the chosen layers and their motion in the reference page.
- Get Stephen's approval for the reference before building product screens; the design review treats it as settled.
- Approved reference: the live homepage, an open study, the archive and `/cv` (design approved and merged to `main`, 1 December 2026).
- Reuse the approved reference for later screens.
- Name the reference or pattern each proposal is based on, and open it first.
- Show a change to a shared element on every screen that uses it.
- Revisit the foundation at each lifecycle level change.
- Use the shortest copy that helps a user act, understand a state or recover.
- Use clear icons and visual cues by default.
- Keep labels when they improve clarity or accessibility.
- Put longer explanations in expandable help or accessible tooltips.
- Keep critical instructions visible.

- Choose a library for a new layer from the [shared list](https://github.com/howestephen/_projects-admin/blob/main/templates/ai-product-base/DESIGN.md#library-layers); the layers in use are under Library layers below.

### States we always handle

- Handle loading, empty, error and success states before shipping a screen or component.

## Visual language

The working tokens and action styles live in `src/styles/theme.css`. Motion
timing lives in `src/styles/motion.css`. Keep site wording in
`src/app/data/site-content.json`.

| Element | Rule |
| --- | --- |
| Type | Fraunces for titles and editorial figures, Instrument Sans for reading and actions, IBM Plex Mono for short labels and dates. |
| Surfaces | Warm paper for the introduction, career history and study canvas. Ivory for selected work and reading panels. Linen gives process and contact their own bands. Dark ink anchors the result chapter. |
| Accent | The brand red marks the headline phrase, disciplines on project cards, chapter numbers and career years. Resting arrows and disclosure icons indicate an action on touchscreens. Main homepage section headings accent one word. Study fact labels use red with ink values, and qualification dates use muted ink. |
| Rhythm | The main sections use 72 to 112 px of responsive padding per edge. Keep a 24 px gutter between project cards and separate study chapters with 28 to 40 px. Hairline rules mark the work collection and separate list entries. |
| Shape | Use the 10 px panel token for continuous reading surfaces. Each Selected work study is one bordered card: the cover, then the title, summary and discipline chips inside the same border. Never set the caption loose on the page. Use the 5 px control token for buttons, fields and smaller media. A study banner and its facts share one outer silhouette. Full-screen viewers meet the screen edge squarely. |

The site header, main sections, study title bar, lead media and supporting galleries use the shared page frame with a maximum content width of 1,104 px and 24 px gutters. Study prose and chapter panels use the same frame, so a study lines up with the page it opened from. The archive title follows the homepage section titles. The CV shows on screen as a white sheet on the site's paper, with its two controls in a row above it; print output is unchanged.

The CV uses brand ink for headings, softened ink for body text and muted ink for dates and supporting details. Experience and education share red square bullets; contact borders use the shared border token. The white print sheet is retained.

## Actions

| Style | Use | Examples |
| --- | --- | --- |
| `action-primary` | Solid red for the leading action in a task | Get in touch, send an enquiry, print the CV |
| `action-secondary` | Ink outline with a red icon and a red border on hover, for a supporting action | View CV, close a study or gallery |
| `action-link` | Unboxed red text for a route or list action | Contact in the header, show earlier roles, earlier work archive, open all archive entries |

Keep ordinary section navigation plain. Give action controls a 44 px minimum
target and retain the two-pixel keyboard focus ring. Keep primary actions
available during entrance motion. Contact fields have visible labels and the
form announces success and failure. Social profiles sit together in Contact.

## Library layers

| Layer | Implementation |
| --- | --- |
| Layout and type | React, Tailwind CSS and local Fontsource fonts. |
| Dialogs | Base UI manages the study dialog's focus trap, scroll lock and exit. The image viewer restores focus to its thumbnail. |
| Carousels | Embla handles dragging and navigation in study media strips. |
| Variants | Class Variance Authority defines study facts and tags in `src/app/concept/study-styles.ts`. |
| Motion | CSS handles entrances and archive disclosure. A shared scroll listener measures stationary elements in the page or study dialog and drives CSS transforms on their children. |
| Icons | Lucide supplies navigation, disclosure and media controls. |

### Component inventory

- Study opening  -  the study headline in Fraunces with closing words in red, followed by a summary up to 65 characters wide per line
- Chapter (`StudyChapters`)  -  The brief, The approach, The result: a bordered block with a red number and title, the sections, and a row of the study's chosen images at their own shapes; the result is the dark block and reuses the approach chapter's closing row: outcome and reflection in the page's body type beside one landscape image in equal columns; its number stays in the brand red and its labels use softened paper; on phones the writing comes first and the image follows
- Fact cell (`factCell`)  -  the role leads the caption. Year and status fit their values, with client on its own row on the narrowest phones.
- Tags (`tagChip`)  -  the study's tools and skills as chips in the brand red on a red tint, following the result chapter and before the supporting films and stills
- Inside the work  -  every image the chapters do not show: on a grid when they share one shape, so rows line up, otherwise in columns at each image's own shape
- Film row (`ScrollStrip`)  -  an Embla carousel of films at one height, with arrows and a position bar

Brand black: dark grounds (cards, banners, image wells, the result block) use
the foreground colour `#191714`, not a separate near-black.

### Homepage

The hero’s final “creative work” line uses the italic Fraunces face and
brand red to distinguish it from the upright lines above. Its top margin is
-0.05 line heights for optical balance with the second line.

Homepage layout rules live in `src/styles/home.css`. Every section uses the
same parts: a split-colour title, an optional lede (`section-lede`), then one
grid or one ruled list. Homepage cards show four relevant tools or skills
in a two-column grid using the same `tagChip` styling as the case-study
badges. Choose additions from the documented project work; prioritise the
main production tools over minor experiments. The case study retains its
fuller tools and skills list. Never replace these chips with plain text.
The site has one red, the accent; no second red is used for text, on dark
grounds included. There, small labels use softened paper and links use paper
text with a red underline, as Contact does in the header.
The fixed navigation is the same on every surface: links in the header's
text colour, underlined on hover, with Contact carrying a red underline.
Only ink and paper swap over the masthead and How I work. Below 768 px each
link is at least 44 px wide.
The colour switches as the bottom edge of the navigation crosses each section.

- The masthead film runs for 48.6 seconds in separately framed landscape
  and portrait editions, delivered at 60 fps. Quiver's footage is interpolated
  to 30 fps. It opens on the archer holding the breath; the whole breath leaves
  before the release. The door shot begins at 3.04 seconds, with the arrow travelling
  right to left into an iron-bound door above the headline.
  Solana Diary pulls back at a steady rate across a sheet that runs past
  every edge of the picture in both editions. Cards turn on their own vertical axes at an even interval (six in landscape, four on a phone), all in the part of the picture the page leaves clear.
  The prototype scene pans steadily across the
  supplied prototype artwork, then continues across the wired launchpad
  prototype and its component sheet, side by side on one light canvas with
  no gutter, at one constant speed and with no dissolve. The whole board
  is shown zoomed out and crosses the part of the picture the page leaves
  clear. The 3D library holds 28 freestanding models; the out-list is
  recorded above `MODELS` in the render project.
  The UNCX film wall travels left as it widens. Its clear phone area leads
  with UNCX product launches and Academy work. Lock announcements take one
  cell in nine. The wall uses 30 fps sources.
  Each camera is reprojected on every delivery frame at its established pace
  through the dissolves.
  The phone model field continues past the clear area's edges and the models
  retain their original 30 fps animation.
  Two Tombland music videos and Dancing Robot are cut from their 30 fps
  originals and lead back into the archer's exhale. Archer source frame 30
  anchors the opening poster and the eight-second hold between loops.
  One muted HTML credit names the project on screen, level with the controls.
  The landscape hero uses a fixed left-side gradient from top to bottom
  throughout the reel, a soft shade behind the headline and a short
  shade under the rail. The right of the frame stays clear from the header
  to the rail. Every scene spans the part of the picture the page leaves
  clear, edge to edge, and continues under the shade; nothing is boxed
  inside it with empty ground around it.
  The headline uses upright Fraunces in sentence case. Brand red
  marks “creative work”, rail icons and playback progress. The
  project credit shares the headline's left edge. Controls stay at the
  right of the rail. Selected work follows on ivory.
- Selected work: one card for every study, three columns on desktop, two on
  tablets with the first study across both, one on phones. A card is a 16:9
  cover of the work, title, one line and its disciplines. The earlier work
  archive follows as an outlined navigation button. Grid artwork can be
  composed separately from the case study's opening media.
- How I work returns to the dark ground between Selected work and Career
  history. Each ruled row pairs a short account of a production decision
  with two labelled pieces of working material. The image buttons open
  the originals in the gallery and the project link opens its study.
  On phones, the working images sit between the explanation and the link.
- Career history: one dated, ruled list at full width, each row a job title
  with the company beneath it. Education follows in the same form.
- Contact: the form follows the invitation on phones, with CV and social links
  below.

Films (`Film`) rest as their poster with one play button. The browser's
controls appear once a film has started. An archive entry with a single film
keeps it at 728 px, and full-length page captures show their first 480 px.
Study chapter numbers and titles share a line below desktop widths and use a
200 px side column above.

### Motion and interaction

- Archive rows travel at one CSS pixel per millisecond, using each row's
  measured content height. Bulk changes are immediate. Closing a row
  pauses its films. Opening an individual row on a phone scrolls its title
  just below the fixed header, with instant alignment under reduced motion.
- Full-screen studies slide and fade in, with reading width kept inside the
  panel. Gallery images expand into the full-screen viewer. Focus returns to
  the originating card or thumbnail on close.
- The muted masthead holds the archer for eight seconds between plays.
  One control pauses either the film or its scheduled replay. Off-screen and
  background playback suspend. Reduced motion and Save-Data show the poster
  and allow a visitor to play the film once.
- Section titles and supporting copy follow scroll progress between 88%
  and 58% of the viewport, so each is settled in the lower half. On the homepage they travel up to 16 px and
  10 px respectively. Study titles, details and standalone images keep
  their chapter treatments. Each archive row reveals its rule, text and
  control together and reverses on upward scroll.
- Selected work cards rise 40 px at their final size. Each row starts
  when its top reaches 75% of the viewport. The 600 ms entrances overlap,
  with successive desktop columns starting 100 ms apart. A phone card
  enters individually. A fast jump into the reading area settles the
  visible cards immediately. A card rearms below the viewport.
- Practice rows rise 18 px over 480 ms. A career or education row
  moves as one unit over 420 ms, including its divider. Keyboard focus,
  reduced motion and print present the content in its reading position.
- Reduced motion gives immediate disclosure, dialog and section navigation.
  The project arrow responds to hover on fine pointers.
- On phone widths, the study slides up 44 px over 360 ms. Browsers without
  stylable disclosure content use the panel opening animation.

## Maintaining the system

Use the homepage, an open study, the archive and the CV as working references.
Compare them together at desktop and phone widths, including a touch-only
view, keyboard focus and reduced motion. Verify the CV actions disappear in
print. For a new component family, review a rendered reference with the owner
before extending it to other screens. Revisit the libraries and reference at
each project level change. Project accessibility and release checks live in
QUALITY.md and GOVERNANCE.md.

## How to update

- Add project design facts under the matching section as named tokens, guidance bullets or component entries.
- Append a dated entry for each material design system change.

## Revision log

- 2026-12-24  -  shared foundation, screenshot set and states added from the house template; no design change.
