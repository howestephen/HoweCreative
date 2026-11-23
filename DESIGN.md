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

The page serves studio leads commissioning creative work, hiring managers evaluating a multidisciplinary role and clients deciding who can take a brief through production. A visitor can watch a finished client film in the opening, then meet the designer in the portrait introduction. Selected work gives each visitor a fast route to a relevant deliverable. How I work shows a decision in enough detail to judge Stephen's contribution. Career history establishes responsibility and continuity, and Contact offers a direct enquiry. A visitor ready to act early can reach work, contact or the printable CV from the opening.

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

The site header, main sections, study title bar, lead media and supporting galleries use the shared page frame with a maximum content width of 1,104 px and 24 px gutters. Study prose and chapter panels have a separate maximum width of 960 px.

## Actions

| Style | Use | Examples |
| --- | --- | --- |
| `action-primary` | Solid red for the leading action in a task | Send an enquiry, print the CV |
| `action-secondary` | Ink outline for a supporting action | Close a study or gallery |
| `action-link` | Unboxed red text for a route or list action | Selected work and the featured study in the masthead, View CV below it, Contact in the header, show earlier roles, earlier work archive, open all archive entries |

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

The opening pairs a playable Quiver launch film with a redrawable print on a white mount. The level 16:9 frame and tilted square drawing distinguish the commissioned film from the personal experiment. On phones the film follows the headline and the print shares the next row with availability. The film credit links straight to its case study. The portrait and CV follow below.

Selected work opens with three equal covers, followed by six compact illustrated entries. Each names its disciplines beside the artwork. The discipline selector gives a film, brand or prototyping brief its own shorter collection of full cards. The selection is shareable and survives a trip into a study. The earlier work archive follows the collection.

How I work uses an ivory reading surface on linen. A two-second Quiver impact test has a frame slider with a strip drawn from the clip. The reader can scrub the impact or play all 48 frames at production speed. The creative tooling and prototyping examples each show two original artefacts which open for close inspection. The CV carries the fuller inventory of tools.

Career history pairs a dated list of roles with a smaller education column on desktop. The career span sits under the heading and production figures appear beside the employer. Qualification titles and institutions are visible, with details available on expansion. On phones the employment list comes first. On phones the enquiry form follows the invitation, with CV and social links below. Study chapter numbers and titles share a line below desktop widths and use a 200 px side column above.

### Motion and interaction

- Archive rows travel at one CSS pixel per millisecond, using each row's
  measured content height. Bulk changes are immediate. Closing a row
  pauses its films. Opening an individual row on a phone scrolls its title
  just below the fixed header, with instant alignment under reduced motion.
- Full-screen studies slide and fade in, with reading width kept inside the
  panel. Gallery images expand into the full-screen viewer. Focus returns to
  the originating card or thumbnail on close.
- The two masthead text groups rise 11 px at 0 and 55 ms. The accent phrase fades in at 100 ms.
  The drawing mount and work action follow at 80 and 135 ms. Each settles over
  650 ms. The availability dot has no looping animation.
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
