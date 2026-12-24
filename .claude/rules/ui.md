---
status: active
author: stephen+claude
updated: 2026-12-24
paths:
  - "**/*.{tsx,jsx,css,html}"
  - "**/{messages,locales,i18n}/**"
  - "**/.browserslistrc"
---

# UI rules

- Read DESIGN.md and ACCESSIBILITY.md before the first change to a surface.
- Run the grid snap check on every layout, spacing or alignment change. [Procedure](../../QUALITY.md#every-layout-spacing-or-alignment-change-grid-snap-check)
- Run dedicated user-facing copy checks for punctuation and brand rules on shipped copy and data, including escapes.
- Keep shareable state in the URL.
- Use React Hook Form and Zod for forms.
- Use TanStack Query for server state.
- Use TanStack Table for tables.
- Store dates as UTC ISO strings and format them with `Intl`.

## Design review

- From L1, have a separate agent review new and redesigned screens once per piece of work, when finished and before Stephen sees them. [Design review](https://github.com/howestephen/_projects-admin/blob/main/templates/ai-product-base/QUALITY.md#new-or-redesigned-screens-from-l1-design-review)
- Review unchanged screens only in the one full review before L3.

## Support envelope

- Build, test and fix only for the house support envelope: Chrome, Safari and iOS Safari released in the last 3 years; screens from 360 px phones to 1920 px desktops; page zoom to 150% and text alone to 200%.
- Write browserslist with the browser first: `Chrome > 0 and last 3 years`, `Safari > 0 and last 3 years`, `iOS > 0 and last 3 years`.
- Treat Edge and Firefox as best-effort and untested, with no Firefox Playwright project.
- Run browser tests in Playwright Chromium and WebKit, desktop and mobile.
- Keep WCAG 2.2 AA except 1.4.10 reflow at 400% zoom, which is out of scope.
- Raise nothing outside the envelope as a defect.

## Skills by task

| Task | Skill |
|---|---|
| Coordinated motion | `choreograph` |
| Drag, swipe or sheets | `gestures` |
| Naming an effect | `animation-vocabulary` |
| Read-only motion surveys | `find-animation-opportunities`, `improve-animations` |
| Approved motion removal | `remove-animations` |
| Worst-case states behind a dev toggle | `break-ui` |
| Mobile web fixes | `mobile-native` |
| Choosing a UI package | `pick-ui-library` |
| Design review of built screens, by a separate agent | `impeccable-review` |
| Turn design corrections into neutral DESIGN.md rules | User-invoked `learn-taste` |
