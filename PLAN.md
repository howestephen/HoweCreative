---
status: dormant
author: stephen+claude
activates: only when 3+ milestones form a cross-cutting programme needing unified design
level: L1+
updated: 2026-12-24
---

# PLAN  -  Programme Spec

- Use PLAN.md for programmes of at least three milestones requiring unified design.
- Keep individual milestone detail in `specs/milestones/`.
- Use programme scope for cross-cutting concerns such as payments, multi-tenancy or internationalisation.

## Programme

- Name:
- Owner:
- Date:
- Constituent milestone specs (links to `specs/milestones/`):
  - `specs/milestones/YYYY-MM-DD-p{phase}-m{nn}-{name}.md`
- Status:

## Codex Execution Setup

- Fill only the fields that affect this programme.

- Recommended Codex surface:
- Relevant skills:
- Relevant MCP servers:
- Sandbox / approval expectation:
- Special constraints:

## Objective

- State the outcome of the programme.

## Current Problem

- State the problem the programme must address.

## Proposed Approach

- data flow
- key modules
- migration impact
- testing impact
- expected repo areas affected

## Non-Goals

- Record deliberate exclusions and their rationale.

- Non-goal:
- Why excluded:

## Milestones

### Milestone 1

- Outcome:
- Implementation notes:
- Validation:

### Milestone 2

- Outcome:
- Implementation notes:
- Validation:

## Risks

- Risk:
- Why it matters:
- Mitigation:

## Dependencies

- Dependency:
- Why needed:
- Owner or source:

## Validation Checklist

- [ ] project-specific lint or static checks
- [ ] type or compile validation if relevant
- [ ] unit tests if relevant
- [ ] integration tests if relevant
- [ ] e2e or workflow tests if relevant
- [ ] build or packaging validation if relevant
- [ ] docs updated
- [ ] roadmap updated

## Verification Artifacts

- Identify the evidence needed to verify the programme outcome.

- Artifact:
- Where to inspect it:
- Why it proves progress:

## Definition Of Done

- Apply CLAUDE.md "Defects and completion" and the programme's acceptance checks.
- Leave implementation merged or ready for its required merge approval.
- Record remaining operational risks after resolving known defects.

## Post-Completion Note

- Update the linked roadmap item.
- Append the verified outcome to this plan.
- Preserve the original plan when archiving under GOVERNANCE.md §4.

## How to update

- List the programme's scope and design under the matching headings before implementation.
- Link each dated milestone specification under Programme.
- Record new decisions in the relevant decision record.
- Append dated outcomes and evidence under Post-Completion Note while preserving earlier entries.
