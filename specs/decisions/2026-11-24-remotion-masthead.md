---
status: superseded
superseded_by: DESIGN.md#homepage
author: stephen+claude
DECISION_ID: D001
DATE: 2026-11-24
level: L2
updated: 2026-11-24
---

# Decision: Remotion Player for the homepage masthead

The full-screen reel replaces the live Remotion experiment on the redesign
branch. The accepted opening uses a native muted video element with separate
portrait and landscape crops, theme colours, and regular HTML text over it.

## Context

The masthead showed the short showreel as a film in a rounded box. A baked
film brings its own background, its own frame shape and its own compression,
so it reads as a separate object on the page and needs one render per screen
shape. The owner asked for the work to sit on the page itself and chose
Remotion for it on 24 November 2026.

## Options considered

- **Option A - a baked film per screen shape (the Python reel build)**
  - Pros: one decoder, no new dependency.
  - Cons: fixed background and frame, soft on high-density screens, a new
    render for every layout change, no interaction.
- **Option B - a film with a transparent background**
  - Pros: no visible frame.
  - Cons: Remotion's documentation describes browser support as poor and
    recommends an opaque fallback, which restores the frame.
- **Option C - a live composition with `@remotion/player`**
  - Pros: the composition is page elements on the page's own ground, sharp at
    any density, one composition with a layout per screen shape, and the same
    code can be rendered to a film later.
  - Cons: two new packages; each moving tile is its own decoder, so only a
    few clips may play at once.

## Decision

Option C: the masthead is a Remotion composition played by `@remotion/player`.

## Rationale

It is the only option that removes the frame without a fallback, and it keeps
the site and any future reel on one source.

## Dependency record

- Packages: `remotion` and `@remotion/player`, the same exact version, loaded
  only by the masthead in its own lazy chunk.
- Licence: the Remotion licence (not MIT). Free for individuals and for
  companies of three or fewer people; a company licence is needed above that
  (remotion.dev/docs/license, read 24 November 2026).
- Risk: a source-available licence could change terms for later versions; the
  pinned version keeps its terms. The composition plays once, with at most
  one clip decoding. The 49 UNCX tiles share one image atlas. It pauses off
  screen and holds a still under reduced motion. React listens to the player
  clock to choreograph the semantic HTML headline and summary. The atlas
  uses one clean frame per source segment from the public short reel’s
  `bd_short` edit decision list, in the same order as the reel.
- Exit: the composition is plain React and CSS transforms driven by a frame
  number, so it can move to a small timeline hook if the dependency has to go.
