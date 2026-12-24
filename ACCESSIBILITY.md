---
status: dormant
author: stephen+claude
activates: at the first affected UI; broaden evidence for the applicable market and level
level: L1 (affected UI), L3 (launch obligations), L4 (full)
updated: 2026-12-24
generated_by: claude/technical-documentation-specialist
generated_at: 2026-10-30T13:57Z
generated_from: conversation
---

# ACCESSIBILITY  -  WCAG AA, EAA, and Assistive Tech

## How to update

- Fill the conformance, testing and evidence fields for each affected interface.
- Record each finding with its fix and verification evidence.

## Purpose (sketch)

- Check WCAG 2.2 AA from the first affected UI.
- Test within the [support envelope](./.claude/rules/ui.md#support-envelope): text alone to 200% (1.4.4) and page zoom to 150%.
- Record 1.4.10 reflow at 400% zoom as the envelope's standing departure, not a finding.
- Follow DESIGN.md for design guidance and QUALITY.md for test commands.

## Sections to populate when activated

- **Target conformance level:** WCAG 2.2 AA (default), AAA where feasible
- **Regional legal obligations:**
  - EU: European Accessibility Act (EAA), from June 2025
  - UK: Equality Act 2010, PSBAR for public sector
  - US: ADA (for public accommodations), Section 508 (federal)
- **Testing approach:** automated tooling + manual + screen reader + keyboard-only
- **Assistive tech coverage:** NVDA, VoiceOver, TalkBack (minimum set)
- **Accessibility statement:** published on site, updated with audit findings
- **Remediation SLAs:** how fast issues get fixed, tracked publicly

## When to flesh out

Record evidence for the affected UI from L1. At the L3 launch gate, verify WCAG 2.2 AA on the main journeys. Fill the wider record by L4, or earlier if targeting an EU market or when another market or contract requires it. Verify the applicable duty from a primary source. Accessibility review remains a release gate.
