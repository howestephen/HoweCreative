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

Hiring managers, studio leads and clients should be able to see a finished
piece, understand Stephen's contribution, then explore how he made it. The
homepage presents work in that order. Each study pairs decisions with their
visual outcomes. Earlier work has its own historical archive, reached after
the selected projects. The CV supports a separate reading and printing task.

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
| Shape | Use the 10 px panel token for cards and chapter surfaces. Use the 5 px control token for buttons, fields and smaller media. A study banner and its facts share one outer silhouette. Full-screen viewers meet the screen edge squarely. |

The site header, main sections, study title bar, lead media and supporting galleries use the shared page frame with a maximum content width of 1,104 px and 24 px gutters. Study prose and chapter panels have a separate maximum width of 960 px.

## Actions

| Style | Use | Examples |
| --- | --- | --- |
| `action-primary` | Solid red for the leading action in a task | See selected work, send an enquiry, print the CV |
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
- Tag chip (`tagChip`)  -  burgundy text on a pale rose ground for a tool or skill, following the result chapter and before the supporting films and stills
- Inside the work  -  every image the chapters do not show, in columns at its own shape
- Film row (`ScrollStrip`)  -  an Embla carousel of films at one height, with arrows and a position bar

Brand black: dark grounds (cards, banners, image wells, the result block) use
the foreground colour `#191714`, not a separate near-black.

The homepage capabilities section pairs source material with the resulting film,
published post or Figma prototype. A practice selector shows one example at a
time. Film plates sit beside the edit, publishing assets share a row at their
native proportions, and Figma boards stack at phone widths. Skills and tools
expand beneath the examples.

The masthead drawing uses a square canvas beside the introduction, with a compact signature beside the actions on phones. The first three projects have full cards on phones and the remaining six use illustrated rows. The first project spans the tablet grid. A ruled archive link closes the collection. The process selector and explanation sit together beside the examples on desktop and above them at smaller widths.

Career history pairs a dated list of roles with a smaller education column on desktop. The career span sits under the heading and production figures appear beside the employer. Qualification titles and institutions are visible, with details available on expansion. On phones the employment list comes first. On phones the enquiry form follows the invitation, with CV and social links below. Study chapter numbers and titles share a line below desktop widths and use a 200 px side column above.

### Motion and interaction

- Archive rows travel at one CSS pixel per millisecond, using each row's
  measured content height. Bulk changes are immediate. Closing a row
  pauses its films. Opening an individual row on a phone scrolls its title
  just below the fixed header, with instant alignment under reduced motion.
- Full-screen studies slide and fade in, with reading width kept inside the
  panel. Gallery images expand into the full-screen viewer. Focus returns to
  the originating card or thumbnail on close.
- The masthead lines start 0, 55 and 105 ms after first paint with 11 px of travel.
  The introduction and actions follow at 125 and 135 ms with 8 and 5 px
  of travel. Each settles over 650 ms. The availability marker stays still.
- Section titles, project captions, career rows and the contact introduction
  enter when they reach 73% of the viewport. Each keeps its reading position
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
