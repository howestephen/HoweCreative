---
status: dormant
author: stephen+claude
activates: when L2 consolidation begins or formal review is needed
level: L2
updated: 2026-12-24
generated_by: claude/technical-documentation-specialist
generated_at: 2026-10-30T13:57Z
generated_from: conversation
---

# REVIEW

## 0. Purpose

- Record formal review scope, evidence, findings and outcome here.

## 1. When To Maintain This File

- Activate at L2 or when a formal review applies.
- Populate the record for the review being conducted.
- Keep the project review route current when contributors, risks, AI judgments or release criteria require it.

## 2. Review Types

- Use only review types required by CLAUDE.md's risk tier or the active lifecycle level.
- Use GOVERNANCE.md §9.4 for specification review.

### Screen Design Review

- Use QUALITY.md's [design review](./QUALITY.md#new-or-redesigned-screens-from-l1-design-review) for screens; record the milestone and launch runs here.

### Design Review

- Review major changes to architecture, data models, system boundaries or long-lived workflows before implementation.

### Implementation Review

- Review applicable behaviour, refactor, migration or infrastructure changes before merge.

### AI Behaviour Review

- Review product outputs when automated checks need human judgment.

### Security Or Trust Review

- Review changes to access boundaries, secrets, sign-in, payments, destructive actions and external capabilities.

### Privacy Review

- Review changes to data classification, retention, consent or processing scope.
- Require the applicable privacy review from L3.

### Compliance Review

- Review changed obligations, markets and audit evidence.
- Require the applicable compliance review from L3.

### Safety Review

- Review changes to abuse surfaces, user-facing AI output, moderation or age gating.
- Require the applicable safety review from L3.

### Release Review

- Review meaningful user-visible changes, risky backend changes and irreversible data operations before shipment.

## 3. Review Status Language

- Record one status: `not_needed`, `pending`, `approved`, `changes_required` or `blocked`.
- Record the outcome in the review record.
- Set `approved` only after known defects in the reviewed work are fixed and required evidence passes.

## 4. Review Record Template

### Review: Name

- Status:
- Type and trigger:
- Date:
- Scope and questions:
- Reviewer or approver:
- Related milestone, quality areas, evals or trust boundaries:
- Material and evidence inspected:
- Findings and fixes:
- Approval blockers:
- Other-owner findings:
- Decision:

## 5. Review Checklist

- Confirm the change meets the roadmap or plan scope.
- Verify that the implementation solves the stated problem.
- Check that the validation matches risk.
- Check documents for changed behaviour or architecture.
- Identify any unresolved finding and its owner.
- Verify migrations are reversible or safely staged when relevant.
- Check affected sign-in, privacy, permissions and integration boundaries.
- Check applicable eval and human-review evidence.
- Verify applicable rollout, monitoring and rollback plans.

## 6. Where Findings Belong

- Record code-specific defects in the code review.
- Record standing acceptance criteria in [QUALITY.md](./QUALITY.md).
- Record product AI grading and canonical cases in [EVALS.md](./EVALS.md).
- Record milestone progress in [ROADMAP.md](./ROADMAP.md).
- Record integration trust boundaries in [ARCHITECTURE.md](./ARCHITECTURE.md).
- Link lasting decisions from [DECISIONS.md](./DECISIONS.md).
- Record the formal review decision here.

## 7. Merge And Release Rules

- Use the applicable checks in [QUALITY.md](./QUALITY.md#7-quality-gates).
- Keep substantial work out of merge while a required review is blocked or changes are required.
- Record release review triggers under the existing risk-based review policy.

| Example change | Applicable review evidence |
|---|---|
| Risky migration | Release review |
| Sign-in, billing or destructive action | Trust-boundary review |
| Major prompt, model or product AI workflow change | Evals and output review |

## 8. Review Triggers

- Update the project review route when approvals, repeated failures, applicable obligations or new high-trust integrations change review needs.
- Add a dated Review block for each formal review.
- Append later findings, evidence and decisions to that review's record.

## 9. Reporting Expectations

- State whether the applicable review was completed, skipped or remains open.
- State the review decision.
- Summarise findings, fixes and open approval blockers.
