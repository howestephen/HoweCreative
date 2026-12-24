---
status: dormant
author: stephen+claude
activates: when project handles PII, authenticated users, sensitive data, or public API surface
level: L1 (affected security surface), L2 (basics), L4 (full)
updated: 2026-11-17
generated_by: claude/technical-documentation-specialist
generated_at: 2026-10-30T13:57Z
generated_from: conversation
---

# SECURITY  -  Internal Security Posture

## How to update

- Record the actual security controls under their matching headings.
- Index dated audits and threat models with links to their existing folders.

This is the internal security doc. The OSS responsible-disclosure `SECURITY.md` at repo root is a different file.

## Purpose (sketch)

Defines the project's security posture: identity, secrets, data protection, runtime hardening.

## Sections to populate when activated

- **Identity and access (IAM):** auth model, RBAC/ABAC, service-to-service auth, least privilege
- **Secrets and keys:** storage, rotation, scoping, leakage prevention
- **Data at rest and in transit:** encryption, TLS, field-level encryption, backup protection
- **Runtime hardening:** rate limiting, input sanitisation beyond typing, SSRF/injection protection, sandboxing
- **Threat model:** documented in `security/threat-models/`
- **Audit log index:** inventory of audits in `security/audits/`

## When to flesh out

From the first affected feature, test auth and data-access rules, keep secrets out of code, and rate limit sign-in and payment routes where present. Populate the basics at L2. At L4 activation, run the Level Transition Playbook and populate each section above with the project's real controls. Keep each section ≤ 1 page.
