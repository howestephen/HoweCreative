---
status: dormant
author: stephen+claude
activates: at L2  -  when the project has staging/prod separation, non-trivial deploys, or needs feature-flag discipline
level: L2
updated: 2026-12-24
generated_by: claude/technical-documentation-specialist
generated_at: 2026-10-30T13:57Z
generated_from: conversation
---

# RELEASE  -  Environments, Deployment, and Rollout

- Record the project's deployment, rollout and rollback procedures.

## 0. Environments

| Environment | Purpose | URL | Data source | Who can deploy |
|---|---|---|---|---|
| local | dev iteration |  -  | dev seed | anyone |
| (staging) | pre-prod validation | (url) | (source) | (who) |
| (prod) | live | (url) | prod | (who) |

- Anonymise production data before copying it to non-production.
- Never test destructive operations against prod.
- Before a live operation with multiple possible targets, confirm the active account, project and environment match the authorised target.

## 1. Branching and deployment flow

- Trunk-based / GitFlow / other: (pick one)
- Follow [CLAUDE.md](./CLAUDE.md#git) for branch and live-release approvals.
- Release branches used: yes / no
- Tags used for releases: yes / no

Deployment triggers:

- staging  -  (auto on merge to main / on tag / on manual trigger)
- prod  -  (manual / approved auto / after X time in staging)

## 2. Required checks before merge

- Follow [QUALITY.md](./QUALITY.md#7-quality-gates) for shared and project-specific merge and release checks.

## 3. Feature flags

- Provider:
- Naming convention:
- Max age before cleanup:
- Ownership: (who cleans stale flags)

## 4. Rollout strategy

- Record the rollout plan for risky changes.

- Blue/green / canary / percentage rollout / feature flag
- Health check window:
- Rollback criteria:
- Automatic rollback triggers:

## 5. Rollback procedure

- Document the rollback procedure step by step.
- From the first live release, test rollback at least once per quarter.

1. (command or action)
2. (command or action)
3. (verify)

- Time budget for rollback decision: (e.g. 5 min from alert)

## 6. Release notes / changelog

- Changelog format: Keep a Changelog / custom
- Versioning: SemVer / CalVer
- Where published: (file / release page / email)

## 7. Pre-release checklist

- Complete this checklist when a release is imminent.

- [ ] migration dry-run
- [ ] rollback tested
- [ ] monitoring in place
- [ ] incident contact named, with on-call cover only where INCIDENT_RESPONSE.md records one
- [ ] customer-facing changelog drafted
- [ ] roadmap and relevant specs updated

## 8. Change triggers

- Update this file when environments, branching, rollback or SLO breaches change the release procedure.
- Add one table row for each environment.
- Record actual deploy triggers, rollout decisions and rollback steps in their respective sections.
