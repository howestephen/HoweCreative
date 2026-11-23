---
status: active
author: stephen+claude
level: L1+
updated: 2026-11-23
generated_by: claude/technical-documentation-specialist
generated_at: 2026-10-30T13:59Z
generated_from: conversation
---

# DESIGN  -  Product Design and Visual System

Product design is a first-class dimension. This file defines the design POV, visual primitives, interaction principles, and content voice for the project.

At L1, this is bullet-mode and short. It expands through L2 to L3 as the project matures.

## L1  -  Build (bullet-mode)

### Design foundation (before UI)

Before any product screen, choose the libraries suited to the project, layer
by layer (see Library layers; shadcn/ui is one option, not a mandate) and a
visual direction taken from the brand. Build a basic design system and a
rendered reference page from them. Stephen signs off that reference before
product screens are built; later screens reuse it. Revisit it at each
lifecycle level change.

Copy and visual rules for the system:

- Use the shortest visible copy that helps someone act, understand a state or
  recover.
- Clear icons and visual cues by default; keep labels where clarity or
  accessibility needs them.
- Longer explanations go in expandable help or accessible tooltips. Critical
  instructions stay visible.

### Library layers

A design system has many layers, and one library rarely covers them all. Early
in the foundation, decide each layer that the product needs. Record the choice
in the project's DESIGN.md: the pick, one or two differentiated alternatives,
and the reason it solves the job quickest. When Stephen asks "what are we going
to use?", answer with a recommendation per layer, not a menu.

Layers to consider: UI primitives and components, styling and variants, icons,
toasts, drawers and sheets, command menu, forms and inputs, motion and
animation, charts, tables and virtualised lists, drag and drop, state, code
highlighting, theming.

Starting list: the `pick-ui-library` skill (manual: /pick-ui-library), or the
table below if the skill is absent. Check `package.json` first and keep what is
installed unless it fails the job. Say so when a layer is outside the list.
Products run on Cloudflare, not necessarily Next.js: Next-only picks are
flagged.

Motion and animation are a layer in their own right, decided at the
foundation, not added late. For that layer use the motion skills: `animate`,
`emil-design-eng`, `review-animations` and `animation-performance`. Plain CSS
transitions suffice for simple hover and fade; a library is for springs,
layout, exit and gesture animation.

The rendered reference page shows the chosen layers working together,
including their motion, and Stephen signs it off with the rest of the
reference.

Curated picks, after Emil Kowalski's pick-ui-library (MIT,
github.com/emilkowalski/skills):

| Layer | Pick | For |
| --- | --- | --- |
| Primitives | base-ui | Unstyled accessible dialogs, popovers, menus, selects |
| Command menu | cmdk | Cmd+K palettes |
| Toasts | Sonner | Toasts and notifications |
| Drawers, sheets | Vaul | Drawers and bottom sheets |
| OTP input | input-otp | Verification code fields |
| Control panels | Leva | Tweakable GUIs and debug panels |
| Motion | motion (Framer Motion) | Springs, layout, enter and exit, gestures |
| Numbers | NumberFlow | Animated counters, prices, stats |
| Animated text | torph | Text transitions |
| 3D globe | Cobe | Globes |
| OG images | Satori | HTML/CSS to SVG; Vercel-origin, check it on Cloudflare |
| Code highlighting | shiki | Syntax highlighting |
| Charts, live | Liveline | Streaming charts that scroll with time |
| Charts, general | recharts | Static and interactive charts |
| Drag and drop | dnd kit | Sortable lists, boards |
| Virtual lists, tables | Virtuoso | Long lists and large tables |
| State | zustand | Shared client state |
| Class strings | clsx | Conditional class names |
| Variants | cva | Typed variants for Tailwind components |
| Theming | next-themes | Dark mode without flash; Next-only, use a plain script or CSS variables elsewhere |

Not in the list, so choose per project and record why: icons, forms and
validation, data tables beyond virtualisation, dates, rich text.

### Design POV

- Who is this for: (one sentence  -  the primary user)
- What promise does the experience make: (one sentence  -  tone + core offer)
- What the experience is NOT: (one sentence  -  what to avoid)

### Visual primitives

- Colour tokens: (list 5 to 9 named tokens, hex values)
- Typography: (display, body, mono  -  font families + size scale)
- Spacing scale: (e.g. 4, 8, 12, 16, 24, 32, 48, 64)
- Radius: (e.g. 4, 8, 16  -  use one consistently per component type)
- Elevation: (1 to 3 shadow levels max at L1)

### States we always handle

Every screen or component must handle:

- loading
- empty
- error
- success

No state = no ship.

### Interaction principles

- (3 to 5 bullet rules for how the product feels  -  e.g. "feedback within 100ms", "destructive actions always confirmable", "keyboard-navigable from day one")

### Content / voice

- (2 to 3 bullet rules for writing  -  e.g. "second person", "no jargon", "sentence case")

### This project's layers (20 November 2026, chosen with `pick-ui-library`)

| Layer | Pick | Why | Alternative |
| --- | --- | --- | --- |
| Dialogs | `@base-ui/react` Dialog | Tested focus trap, scroll lock, Escape and outside-press for the study overlay | Radix Dialog |
| Carousels | `embla-carousel-react` (off the curated list, which has none) | Drag, swipe and arrows for the study's image and film rows, unstyled | Keen Slider |
| Variants | `class-variance-authority` + `clsx` | One typed definition per block type (`src/app/concept/study-styles.ts`) | Plain Tailwind strings |
| Motion | `motion` and CSS | Motion reveals content in view. CSS handles entrances and archive travel, with Base UI managing the study exit. | CSS only |
| Icons | `lucide-react` | Already installed | none |

The homepage uses 18 px corners for cards and artwork, 10 px for controls
and fields. Warm paper holds the page together. The project grid and process
examples share an ivory ground; linen groups the working materials and closes
the page at Contact. Red identifies the headline accent, primary actions and
interaction feedback. Career and qualification dates use red to mark the
chronology. The Full archive link sits beside Selected work, and the project
grid leads directly into the visual examples under How I work. The study interiors
keep their chapter structure and dark Outcome block.

### Component inventory

- Study opening  -  the study's headline in Fraunces, closing words in red, beside its summary behind a red rule
- Chapter (`StudyChapters`)  -  The brief, The approach, The result: a bordered block with a red number and title, the sections, and a row of the study's chosen images at their own shapes; the result is the dark block
- Fact cell (`factCell`)  -  Role (spare width), Client (medium), Year and Status (fixed narrow) under the header
- Tag chip (`tagChip`)  -  a red-tinted chip for a tool or skill
- Inside the work  -  every image the chapters do not show, in columns at its own shape
- Film row (`ScrollStrip`)  -  an Embla carousel of films at one height, with arrows and a position bar

Brand black: dark grounds (cards, banners, image wells, the result block) use
the foreground colour `#191714`, not a separate near-black.

The homepage capabilities section pairs source material with the resulting film,
published post or Figma prototype. A practice selector shows one example at a
time. Film plates sit beside the edit, publishing assets share a row at their
native proportions, and Figma boards stack at phone widths. Skills and tools
expand beneath the examples.

### Motion and interaction

- Archive rows travel at one CSS pixel per millisecond, using each row's
  measured content height. Bulk changes are immediate. Closing a row
  pauses its films. Opening an individual row on a phone scrolls its title
  just below the fixed header, with instant alignment under reduced motion.
- Full-screen studies slide and fade in, with reading width kept inside the
  panel. Gallery images expand into the full-screen viewer. Focus returns to
  the originating card or thumbnail on close.
- The three homepage headline lines have overlapping entrances on phones and
  desktops. Home section titles ease in as the heading crosses
  73% of the viewport height. Text moves within a stationary heading; the
  grid, card titles and reading copy hold position. A home title stays fully
  visible after its entrance. Study text follows scroll in both directions between
  30% and 60% inside the study viewport. The printed CV heading stays static.
- Reduced motion gives immediate disclosure, dialog and section navigation.
  Card artwork and arrow movement on hover require a fine pointer.
- On phone widths, the study slides up 44 px over 360 ms. Browsers without
  stylable disclosure content use the panel opening animation.

---

## L2  -  Launch-ready (consolidation)

Expand the L1 sections into prose where concepts have stabilised. Add examples. Formalise the component inventory with props and variants.

Add:

- **Layout patterns:** grid system, container widths, breakpoints
- **Naming conventions:** component, variant, prop names
- **Design-to-code handoff:** how Figma/design files map to components

### Quality and accessibility (L2)

Add:

- **Usability bar:** concrete criteria (e.g. task completion ≥ 80% in unmoderated test)
- **Accessibility basics (WCAG A):**
  - colour contrast ratios
  - keyboard operability
  - form label requirements
  - focus indicators
  - alt text requirements
- **Animation rules:** reduced-motion preference, duration limits, easing defaults
- **Error-state design library:** consistent shape across the product

### Hardening (L2)

Add:

- **Input design for destructive actions:** confirmations, undo, multi-step where risk warrants
- **Authentication + permission UX:** clarity of access states, tenant-switching, role boundaries visible
- **PII input design:** privacy notices at point of collection, minimum-necessary by default

## L3  -  Live

Add:

- **Consent UX:** cookie banners, consent granularity, preference centre
- **Subject access / deletion flows:** findable, usable, within legal timeframes
- **Data classification surfacing:** users see what's sensitive, what's shared

Detailed accessibility obligations move to `ACCESSIBILITY.md` (WCAG AA / EAA) at L4.

`DESIGN.md` keeps:

- Brand guidelines (final)
- Component library (complete, versioned)
- Design system governance (who owns changes, how they roll out)

## Revision log

- YYYY-MM-DD  -  initial POV + primitives (L1)
- YYYY-MM-DD  -  added component inventory entries
- YYYY-MM-DD  -  L2 consolidation pass: prose added for layout + naming
