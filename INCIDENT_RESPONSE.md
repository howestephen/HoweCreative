---
status: dormant
author: stephen+claude
activates: when commercial availability is approaching or real incidents could happen
level: L2 (pre-launch checks), L3 (live), L4 (full)
updated: 2026-11-19
generated_by: claude/technical-documentation-specialist
generated_at: 2026-10-30T13:57Z
generated_from: conversation
---

# INCIDENT_RESPONSE  -  Detection, Playbooks, Breach Handling

## How to update

- Keep current response procedures in the matching playbook fields.
- Add one dated incident entry with a link to its preserved post-mortem.

## Purpose (sketch)

Defines how the project detects, responds to, communicates, and learns from incidents.

## Sections to populate when activated

- **Severity ladder:** SEV1 to SEV4 definitions
- **Detection sources:** alerts, monitoring, user reports
- **On-call expectations:** (if solo, state "no on-call" explicitly)
- **Playbooks:**
  - service down
  - data breach
  - credential compromise
  - third-party provider outage
  - AI provider outage / rate-limit
- **Communication templates:** status page, customer email, regulator notification (if applicable)
- **Breach notification timeframes:** per regulation (GDPR 72h, etc.)
- **Post-mortem template:** blameless, lessons, follow-ups
- **Incident log:** index of past incidents (link to `security/_archive/` post-mortems)

## When to flesh out

- Verify error monitoring, uptime alerts and the incident contact before entering L3.
- Start with playbooks for the three to five most plausible incidents.
- Complete the remaining incident guidance at L4.
