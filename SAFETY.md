---
status: dormant
author: stephen+claude
activates: when user content, AI output to users, or external abuse surface exists
level: L2 (pre-launch labelling), L3 (live), L4 (full)
updated: 2026-11-19
generated_by: claude/technical-documentation-specialist
generated_at: 2026-10-30T13:57Z
generated_from: conversation
---

# SAFETY  -  Abuse Prevention and Content Safety

## How to update

- Record each abuse surface and its controls in the matching field.
- Link safety incidents to INCIDENT_RESPONSE.md instead of duplicating reports.

## Purpose (sketch)

Defines how the product prevents misuse, protects users from harm, and handles adversarial behaviour.

## Sections to populate when activated

- **Abuse surfaces:** list of actions users can take that could be misused
- **Content safety:** moderation approach, prohibited categories, action ladder (warn / mute / ban)
- **AI output safety:** content constraints on generated output, refusal patterns, unsafe-output detection
- **Rate and behaviour anomaly detection:** signals, thresholds, actions
- **Age gating:** if applicable (COPPA, UK AADC, EU AI Act minors)
- **Reporting mechanisms:** how users report, SLAs for response
- **Trust and safety runbook:** mirrors `INCIDENT_RESPONSE.md` for safety-specific incidents

## When to flesh out

- Verify applicable safety controls, including user-facing AI labels, before entering L3.
- Apply game age-rating requirements from L2 when applicable.
- Complete the remaining safety record at L4.
