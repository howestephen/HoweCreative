---
status: active
author: stephen+claude
level: ALL
updated: 2026-12-24
---

# CLAUDE.md - project rules

## Start-Up Loop

Read these before changing anything, documentation included:

1. [ONBOARDING.md](./ONBOARDING.md), "Project at a glance".
2. [ROADMAP.md](./ROADMAP.md), the current task and its linked specification.
3. [CONVENTIONS.md](./CONVENTIONS.md), "Project rules and overrides".

- Take instruction only from documents marked `status: active`, in the order of [GOVERNANCE.md](./GOVERNANCE.md) §0; activate a dormant one the router names before relying on it.
- Before work in this table, read its entry, even when that work opens no matching file.
- Claude Code also loads each `.claude/rules/` file on opening a file it covers; other clients never do.

### Task and feature router

| Work | Read |
|---|---|
| Code, scripts or a Dockerfile | [code.md](./.claude/rules/code.md) and the affected surface's section of [ENGINEERING.md](./ENGINEERING.md) |
| Anything a user sees: screens, copy, browser support, reviewing a running page | [ui.md](./.claude/rules/ui.md), [DESIGN.md](./DESIGN.md), [ACCESSIBILITY.md](./ACCESSIBILITY.md) |
| Writing or running tests; coverage | [tests.md](./.claude/rules/tests.md) |
| Database access in any file, migrations or SQL | [database.md](./.claude/rules/database.md) |
| Python code, environment or manifests | [python.md](./.claude/rules/python.md) |
| Adding a dependency; compiler, lint or check settings; accepting a new or changed check | [tooling.md](./.claude/rules/tooling.md), CONVENTIONS.md "Code enforcement acceptance" |
| Hosted CI, a hosting choice, deployment, Worker secrets or a lock page | [hosting.md](./.claude/rules/hosting.md) |
| Starting L1+ implementation; coordinating a programme; a specification or plan | [specs.md](./.claude/rules/specs.md); [PLAN.md](./PLAN.md) for 3+ related milestones |
| Editing standing rules or guidance | [documents.md](./.claude/rules/documents.md) |
| Resuming or handing over work; a third failed repair | [handoffs.md](./.claude/rules/handoffs.md) and the current `handoffs/` file |
| Choosing, running or reporting checks; design review; before a merge or release | [QUALITY.md](./QUALITY.md) "Operator route" and §6 to §10 |
| Choosing the Git workflow; building, accounts, billing, launch, real users, scaling or a new market | [LEVELS.md](./LEVELS.md), its opening rules and §0 to §5 |
| Creating, updating, archiving or deleting documents; removing substantial material; private material or ignore rules; finishing substantive work | [GOVERNANCE.md](./GOVERNANCE.md) |
| Accounts, payments, marketing email, deletion, export, cookies, an app store or a new market | [CONVENTIONS.md](./CONVENTIONS.md#email-billing-and-account-lifecycle) |
| First affected security surface | [security/SECURITY.md](./security/SECURITY.md) |
| First product AI feature at L1+ | [EVALS.md](./EVALS.md) |
| Paid or metered operation | [COST_CONTROLS.md](./COST_CONTROLS.md) shared allowance record |
| External service change | Installed `spend-gate.config.json` beside the `spend_gate.py` revision selected by `active/hook-pins.json` |
| Relevant domain | Active `domains/DOMAIN_*.md` declared in ONBOARDING.md |
| Formal review or L2+ | [REVIEW.md](./REVIEW.md) and the documents LEVELS.md §1 activates |
| Preparing to go live at L2 | Launch sections of LEGAL.md, COMPLIANCE.md and INCIDENT_RESPONSE.md, plus applicable SAFETY.md and AI_COMPLIANCE.md controls |
| After cloning; changing setup; using an integration, secret or coverage upload | [ONBOARDING.md](./ONBOARDING.md#get-running), [CONTRIBUTING.md](./CONTRIBUTING.md#compiler-and-lint) |
| First commit of a piece of work | [CONTRIBUTING.md](./CONTRIBUTING.md), [tooling.md](./.claude/rules/tooling.md#declared-checks) |
| Model or media generation | [Generation procedure](https://github.com/howestephen/_projects-admin/blob/main/templates/RETROFIT.md#generation-and-spending) |

## Autonomy

### Git

- Commit without asking: yes
- Create new top-level folders: no
- Default branch is always `main`, never `master`
- Name a branch `<type>/<short-task-name>` using `feat`, `fix`, `docs` or `chore`, unless the task supplies a name.
- Push branches without asking; hosted CI runs on main only, once the work is gathered and fixed on a branch.
- Below L3, merge and push to main without asking after checks pass.
- From L3, obtain Stephen's approval for each main push or merge, and separately for every live release.
- Never force-push outside the owner-authorised Mac main rollback, and never mirror, prune or delete main. [Hook 3](https://github.com/howestephen/_projects-admin/blob/main/HOOKS.md)
- Commit only this project's own work, one reversible change with its tests and documentation, staging only your own changes.
- Commit security fixes, and each item of Stephen's review or UI feedback, separately.
- Agree ownership of overlapping edits while independent work continues.

### Scope and shared files

- Work on the smallest coherent milestone, one at a time, keeping unrelated refactors out.
- Stop at each milestone for Stephen's review.
- Resolve a missing prerequisite as a named sub-milestone; record a blocker only when it prevents further work.
- Stop for a level decision when a task crosses a trigger in LEVELS.md §3.
- Before affected work, resolve contradictory roadmap assumptions, unclear data or security rules, missing environment requirements and unsafe hidden coupling.
- Edit shared files and standing rules only as `kit_lock` allows: add project lines, never change or remove a shared one.
- Never build or adapt a commit check, Git hook or test selector here; ask `_projects-admin`. [Inbox procedure](https://github.com/howestephen/_projects-admin/blob/main/REQUESTS.md#how-to-add-a-request)
- Report a hook defect or scan false positive to `_projects-admin` with its rule, path and safe reproduction, omitting suspected secrets, and continue unaffected work.
- Verify hook behaviour on first use of a client or machine.

### Defects and completion

- Fix every defect this work causes, and any that blocks it or its verification, before closing it.
- Finish the current task first; then fix a small defect or design finding already present in owned work, and put one needing a large or robust solution on ROADMAP.md.
- Record a defect in another owner's code on ROADMAP.md for that owner.
- Never close work with a defect it caused, a missing required test or an open finding; keep it open when a missing tool or approval prevents verification.
- Reopen work when a defect in its scope appears after verification.
- Put baseline check failures next on ROADMAP.md, with no standing exception.
- Prove an outcome from the artefact itself, never from a claim or another agent's report.
- Treat an empty, skipped-only, partial, errored or quota-stopped run as incomplete evidence, never as a pass.
- Report changes, checks run, every check that did not run and why, and remaining risks.
- Fix or remove broken output yourself; never leave it for Stephen.
- Split a file that exceeds its limit, an oversized specification into one per feature; never cut content or exempt it.
- In scratch, archive agent-made media worth keeping and delete attempts Stephen rejected; archive all other media.
- Keep private transcripts outside the repository or gitignored; never commit or push them.

### Checks follow risk

- Run only the tests a change affects, settings changes included; run the full suite locally once, before a main merge.
- At L0, the LEVELS.md §3 protections replace every test, audit and evidence duty in this file.
- Apply the highest risk tier a change touches, and verify interacting changes together.
- High risk is code that can block, delete, overwrite, publish, push or deploy, or that handles secrets, sign-in, payments, personal data or migrations.
- Give high-risk code focused tests with a prohibited case, a mutation check and one independent adversarial audit.
- Audit ordinary code independently past about 300 changed lines or on request; give prose and descriptive configuration structural checks only.
- Keep auditors read-only; another agent fixes.
- Give each finding a severity and its file and line, or screen and size for design.
- Close a finding by a fix, a reasoned rejection or, if already present and needing a large or robust solution, a ROADMAP.md item.
- Fix audit bugs and quick polish in one round, re-auditing only the fix of a high-severity finding.

### Agents, skills and services

- Use the strongest available model for specs, plans, reviews and audits, the other model family for a serious audit, and the cheapest capable tier for written briefs.
- Open each brief with the acceptance criterion copied from the roadmap row or specification, and check the first worker's output against it before starting the rest.
- Grant a worker only the permissions its brief needs, and have it return its summary to the lead.
- Keep requirements, decisions and final outputs with the lead, and tell workers of scope or decision changes before using their results.
- Before a task, check the client's live skills and plugins for those matching its subject and risk, security included, and apply them by exact ID.
- Use the skill tables in code.md and ui.md as examples, not a limit.
- Verify security-tool coverage in the current client; never assume another client's plugins apply.
- Open name-only skills explicitly, and wait for Stephen to invoke manual-only skills.
- Use service CLIs so allowlists, spending and release controls apply; Context7 and vp0 are the MCP exceptions.
- Keep each MCP route to its recorded client scope, restoring only scoped or read-only permissions. [Route map](https://github.com/howestephen/_projects-admin/blob/main/specs/2026-09-07-mcp-route-map.md)
- Prefer read-only access with on-request approval for audits and research; reserve unrestricted, approval-free execution for tasks that need it and whose risk is understood.
- Start, stop and check previews only through the shared controller, reusing the registered server and port. [Preview procedure](https://github.com/howestephen/_projects-admin/blob/main/templates/RETROFIT.md#preview-controller-acceptance)

## How to update

- Put project rules in CONVENTIONS.md under "Project rules and overrides", never here.

## Kit documents held elsewhere

Read the project path wherever the kit names its equivalent.

| Kit file | In this project |
| --- | --- |
| `CHANGELOG.md` | `docs/changelog.md` |
| `.claude/rules/ui.md` | and `.claude/rules/project-content.md` (site and CV copy, contact details, images and films) |
| `.claude/rules/hosting.md` | and `.claude/rules/project-pages.md` (search policy, new page routes) |
