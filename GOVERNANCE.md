---
status: active
author: stephen+claude
level: ALL
updated: 2026-12-24
generated_by: claude/technical-documentation-specialist
generated_at: 2026-10-30T13:57Z
generated_from: conversation
---

# GOVERNANCE  -  Documentation Lifecycle and Self-Governance

## 0. Instruction Priority

1. Current owner instructions within their stated scope.
2. Documented owner-approved project overrides in CONVENTIONS.md Project rules and overrides.
3. House rules, then project rules in CONVENTIONS.md, CLAUDE.md and `.claude/rules/`.
4. Level-specific constraints (`LEVELS.md`), then domain addenda (`domains/`).
5. Default rules below.

- Apply the highest applicable instruction.

## 1. Status Header Convention

- Give every document house frontmatter, including README.md.
- Exempt only an in-flight `_MIGRATION_MAP.md`.

```yaml
---
status: active | draft | dormant | superseded | archived
author: stephen | claude | codex | stephen+claude
level: L0 | L1 | L2 | L3 | L4 | L5 | ALL   # omit if not level-gated
domain: consumer | blockchain | ...      # omit if not domain-specific
updated: YYYY-MM-DD
---
```

| Status | Meaning |
|---|---|
| `active` | Authoritative guidance in use |
| `draft` | Work in progress awaiting authority |
| `dormant` | Awaiting activation by level or feature |
| `superseded` | Replaced by a successor recorded under §2.3 |
| `archived` | Completed or retired historical record |

- Check status before using a document as instruction.

## 2. Doc Lifecycle

### 2.1 Create

- Extend the relevant `domains/DOMAIN_*.md` for domain-specific guidance.
- Extend the relevant level document for level-specific guidance.
- Add a top-level document only in an authorised location for a persistent cross-project need.

### 2.2 Update

- Update affected active guidance after a trigger, a subject change, drift or a confirmed decision.
- Bump `updated` when changing active guidance.

### 2.3 Archive

- Archive completed or superseded specifications, plans and requirement records.
- Set archive metadata only on mutable working documents.
- Index superseded decisions in DECISIONS.md and completed specifications in the changelog with their date, reason and successor where applicable.
- Archive the record intact in the project’s established archive.
- Use archived records as historical evidence.

### 2.4 Delete

- List any proposed archive deletions before asking Stephen to approve them.
- Independently review substantial removals for preserved meaning, requirements, decisions and open work; only the owner may authorise loss. [Procedure](https://github.com/howestephen/_projects-admin/blob/main/templates/RETROFIT.md#preserve-open-work)
- Keep live documents.

## 3. Post-Task Governance Loop

- Follow this loop after every substantive task.
- Reconcile ONBOARDING.md, ROADMAP.md and the documents the change affects:

| Change | Document |
|---|---|
| Remaining work, blockers, next action or owner actions | ROADMAP.md |
| Confirmed decision | DECISIONS.md, with its date and any full record's link |
| Stable project context, entry points or setup | ONBOARDING.md |
| Components, boundaries, data flows or dependencies | ARCHITECTURE.md |
| Interface or interaction requirements | DESIGN.md and ACCESSIBILITY.md |
| Checks, coverage requirements or verification procedures | QUALITY.md |
| Product AI behaviour or prompts | EVALS.md and PROMPT_ASSETS.md |
| Security, compliance, legal, release, operations or domain | The matching document |
| Verified state and remaining work of a hand-over | That hand-over |
| Substantial work under a programme | Its linked plan |

- Log completed changes in CHANGELOG.md or its mapped existing equivalent.
- Report any unresolved contradiction as a governance finding.
- Update `updated` on touched documents.
- Follow §5 when a level trigger fires.
- Update the active specification and its roadmap row when its stage changes (§9.3).
- Record dormant or archived status transitions.
- Report routine upkeep exceeding about five minutes through the admin inbox for simplification.

## 4. Archive Protocol

- Follow §2.3 for the archive procedure.
- For example, move `specs/milestones/2026-04-18-p1-m02-login.md` to `specs/_archive/2026-04-18-p1-m02-login.md`.
- For example, move `security/audits/2026-04-18-claude.md` to `security/_archive/2026-04-18-claude.md`.

## 5. Level Transition Playbook

- Follow LEVELS.md §5 for the activation trigger and owner confirmation.
- Make at most one level transition per task.

1. Seed newly active docs from the template.
2. Populate newly active sections with verified facts and mark outstanding decisions.
3. Check previous-level docs and open specs against the new level's requirements.
4. Update ONBOARDING.md without changing the `- **Current Level:** L<n>` format.
5. Make the L2 to L3 transition on a feature branch once the launch checklist passes and before going live.
6. Apply CLAUDE.md's L3 main and live-release approval rules.
7. Update ROADMAP.md's phase header, active level reference and expected activations.
8. Record trigger, activations and next changes in one short handoff note.
9. Log the transition in LEVELS.md §7.

## 6. L1 to L2 Launch-ready Playbook

- Complete the applicable checklist steps within the confirmed transition, using normal atomic commits and no additional approval.

1. List structural drift and proposed moves.
2. Remove unused dependencies.
3. Flag duplicate and unmaintained dependencies.
4. Flag inconsistent casing, abbreviations and pluralisation.
5. Flag copy-pasted blocks over about 20 lines.
6. Flag unused exports and unreachable branches.
7. Add project-specific detail required at L2.
8. Update QUALITY.md with applicable L2 evidence requirements.
9. Activate REVIEW.md with actual project context.
10. Link the first specification or decision recording what L1 established.

## 7. Doc Verbosity Scaling

- Keep L0 notes optional.
- Add concise project facts when their level or feature requires them.
- Follow §12 for shared rules and word budgets.

## 8. Extension Protocol

- Follow §2.1 when extending guidance.
- Start new domain addenda as stubs.
- Promote a stub to `DOMAIN_*.md` when a second project needs it.

## 9. Progressive Spec System

- Use LEVELS.md §6 for the required specification detail.

### 9.1 Two artifacts

- Index milestones in ROADMAP.md.
- Keep one specification or decision per file under `specs/`.

### 9.2 Folder structure

```text
specs/
├── 2026-01-01-template.md   # spec skeleton
├── decisions/               # decision records (ADR-style)
├── milestones/              # YYYY-MM-DD-p{phase}-m{nn}-{name}.md
└── _archive/                # completed + obsolete
```

- Create `specs/milestones/` with the first milestone specification.

### 9.3 Stage lifecycle (`spec_stage:`)

| `spec_stage` | State |
|---|---|
| `STUB` | Future work outlined |
| `DRAFT` | Specification in progress or awaiting review |
| `ACTIVE` | Complete reviewed specification in implementation |
| `COMPLETE` | Verified implementation with outcomes recorded |
| `OBSOLETE` | Superseded specification |

### 9.4 Hard rule

- Follow [specs.md](./.claude/rules/specs.md) before implementing L1+ work.

### 9.6 Record-keeping cadence

- Track implementation progress in the roadmap and handoff.
- Record outcomes and verification in the changelog before archiving completed work.
- Use §4 to archive completed or superseded records.

## 11. Public vs Private Doc Split

- Check the Git index and ignore rules when handling private material.
- Check published history when a tracked file becomes private.
- Describe security controls without including secrets.

## 12. Anti-Bloat Rules

- Follow [documents.md](./.claude/rules/documents.md) when editing a rule document.

- Keep existing word limits.

## 14. When the System Itself Needs Updating

- Apply governance to this file, LEVELS.md and TAXONOMY.md.
- Report proven shared-rule, domain, document-scope or specification-stage defects through the admin inbox for correction at source.
- Record the reason and date of a system change.
- Preserve the level set established in `_projects-admin/specs/2026-10-30-lifecycle-levels.md`.
- Update the dates of affected active documents when applying a system change.

## How to update

- Add settled document procedures under the relevant lifecycle or workflow heading as single-line rules.
- Put project facts and decisions in their owning documents.
- Follow §2.2 for updates and §2.3 to preserve superseded guidance.
