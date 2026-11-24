---
status: active
author: stephen+claude
level: L1+
updated: 2026-11-23
generated_by: claude/technical-documentation-specialist
generated_at: 2026-10-30T13:59Z
generated_from: conversation
---

# Portfolio design system

The page serves studio leads commissioning creative work, hiring managers evaluating a multidisciplinary role and clients deciding who can take a brief through production. The opening introduces the designer and gives visitors a direct route to his portfolio. Selected work gives each visitor a fast route to a relevant deliverable. How I work explains the choices that carry across briefs. Career history establishes responsibility and continuity, and Contact offers a direct enquiry. A visitor ready to act early can reach work, contact or the printable CV from the opening.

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
| Shape | Use the 10 px panel token for continuous reading surfaces. Selected work captions sit directly on the page under their images. Use the 5 px control token for buttons, fields and smaller media. A study banner and its facts share one outer silhouette. Full-screen viewers meet the screen edge squarely. |

The site header, main sections, study title bar, lead media and supporting galleries use the shared page frame with a maximum content width of 1,104 px and 24 px gutters. Study prose and chapter panels use the same frame, so a study lines up with the page it opened from. The archive title follows the homepage section titles. The CV shows on screen as a white sheet on the site's paper, with its two controls in a row above it; print output is unchanged.

## Actions

| Style | Use | Examples |
| --- | --- | --- |
| `action-primary` | Solid red for the leading action in a task | Get in touch, send an enquiry, print the CV |
| `action-secondary` | Ink outline for a supporting action | View CV, close a study or gallery |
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
| Motion | CSS handles entrances and archive disclosure. Motion for React ties chapter content to scroll progress in the study viewport. |
| Icons | Lucide supplies navigation, disclosure and media controls. |

### Component inventory

- Study opening  -  the study headline in Fraunces with closing words in red, followed by a summary up to 65 characters wide per line
- Chapter (`StudyChapters`)  -  The brief, The approach, The result: a bordered block with a red number and title, the sections, and a row of the study's chosen images at their own shapes; the result is the dark block
- Fact cell (`factCell`)  -  the role leads the caption. Year and status fit their values, with client on its own row on the narrowest phones.
- Tags (`tag-line`)  -  the study's tools and skills as one burgundy line, following the result chapter and before the supporting films and stills
- Inside the work  -  every image the chapters do not show, in columns at its own shape
- Film row (`ScrollStrip`)  -  an Embla carousel of films at one height, with arrows and a position bar

Brand black: dark grounds (cards, banners, image wells, the result block) use
the foreground colour `#191714`, not a separate near-black.

### Homepage

Homepage layout rules live in `src/styles/home.css`. Every section uses the
same parts: a split-colour title, an optional lede (`section-lede`), then one
grid or one ruled list. Lists of disciplines, tools and study tags share the
`tag-line` style: burgundy text separated by slashes, never filled chips.

- Masthead: the headline, one sentence that gives the role, the practice
  and availability, and the work arriving on the page. The work is a live
  Remotion composition (`concept/masthead`, decision D001), not a film: five
  slots of prints with no frame or ground of their own, so the page's paper
  shows between them. Each print lands over the last one; two slots hold
  moving clips and three hold stills, and every slot's prints add up to one
  22 second cycle, so the loop has no seam. From 768 px the prints wrap a
  clear area at the top left where the headline sits; below that they follow
  the headline in three full-width rows. It rests off screen, has one small
  pause control and holds a settled frame under reduced motion. No label
  above the headline, no buttons and no portrait: the CV and Contact are in
  the header, and the portrait sits with the invitation in Contact. Tile
  media live in `public/masthead`; clips are cut from the showreel project.
- Selected work: one card for every study, three columns on desktop, two on
  tablets with the first study across both, one on phones. A card is a 16:9
  cover of the work, title, one line and its disciplines. The earlier work
  archive follows as a ruled row.
- How I work: three practices, each a 4:3 crop of working material that opens
  full size, a title, two sentences and its tools. Project-specific technique
  belongs in the case studies.
- Career history: one dated, ruled list at full width. Education follows in
  the same list form, with details visible.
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
- The page has one opening sequence. The three headline lines fade and rise
  18 px at 0, 90 and 180 ms, the summary at 300 ms and the composition
  fades in from 380 ms. Each settles over 760 to 900 ms.
  The availability dot has no looping animation.
- Section titles, project captions, career rows and the contact introduction
  enter when they reach 73% of the viewport. Body copy retains its resting contrast while waiting to enter. Each item keeps its reading position
  after settling. Study text follows scrolling in either direction as its top
  crosses from 70% to 40% of the study viewport. The printed CV stays static.
- Reduced motion gives immediate disclosure, dialog and section navigation.
  Card artwork and arrow movement on hover require a fine pointer.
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
