---
status: active
author: stephen+claude
level: L1+
updated: 2026-12-24
generated_by: claude/technical-documentation-specialist
generated_at: 2026-10-30T13:57Z
generated_from: conversation
---

# QUALITY

## Operator route

- Select checks from §7 and §9 using the project's declared level and affected features.
- Check installed tools against `scripts/assurance-tools.json`.
- Run the applicable direct commands from §9.

## 0. Purpose

- Record the project's standing quality bar and the evidence that proves it.

## 1. When To Maintain This File

- Populate the quality areas and applicable checks at L1 entry as the agent creating or retrofitting the project.
- Update impacted areas when the feature or level changes.

## 3. Quality Philosophy

- Define acceptance criteria by observable impact on users or the system.

## 4. Quality Areas

- Keep one area per material workflow or risk.

### Quality Area: Name

- Status:
- User or system affected:
- Minimum bar:
- Preferred target:
- Evidence required:
- Validation method:
- Release impact if this fails:
- Related roadmap, review or evals:

## 5. Rigour And Level

- Choose the depth of checks for each change by its risk tier in [CLAUDE.md](./CLAUDE.md#checks-follow-risk), and coverage by level in [tests.md](./.claude/rules/tests.md#coverage).

## 6. Evidence Expectations

- Record the checked revision.
- Record the command, tool versions and environment.
- Record exit status and duration.
- Identify the actual files, cases or routes exercised.
- State which boundary was real or mocked.
- Link the report or artefact that shows the passing signal.

## 7. Quality Gates

### House Defaults: Commit, Merge, Release

- Run and pass the declared lint, typecheck and affected tests before committing.
- Shared hooks repeat them at commit, with the staged structure, publication, CI and deliverable checks.
- Declare the commands as [tooling.md](./.claude/rules/tooling.md#declared-checks) describes.
- Use the local `npm run ci:pr` command to check a branch while working, not again beside the full suite; hosted CI does not run on pull requests.

### Before Merge

- Record the project's required checks, documentation and reviews.
- Run any applicable integration or browser check that the change relies on.
- Verify the application build before a deploying merge.
- Resolve blocking findings before merging.
- Apply formatting checks from L2 and bundle-size budgets when the project ships a web bundle.

#### Howe Creative acceptance criteria

- A first-time visitor can answer who Stephen is, what the work is, what proves it, and how to make contact from the opening viewport.
- Case studies expose meaningful detail with keyboard and touch input.
- The page remains understandable with animation disabled.
- `/cv` is readable on screen and exports cleanly without site chrome.
- Contact submission succeeds in production and fails with a useful message.
- Tests, typecheck, lint, and production build pass.
- No redesign-specific regressions remain at common phone, tablet, and desktop widths before merge.

### Before Release

- Record the project's required validation, operational checks, migration safety, monitoring, rollback and approvals.
- State explicitly when the project is not yet at a release stage.
- Reuse matching evidence for release checks.
- Pass the existing integration tests before a release merge.
- Verify the build before a release merge.
- Complete release checks before merge if merge deploys the release.

## 8. No Quality Debt

- Leave no security gap, defective structure, lint or type failure or missing required test in finished work.
- Follow the [defect rules](./CLAUDE.md#defects-and-completion) for defects that were already there or belong to another owner.

## 9. Change Triggers

- Add or update one Quality Area block when the standing bar for a workflow or risk changes.
- Give each area a measurable minimum and an evidence link.
- Record project-specific merge and release checks under §7.

### Application assurance triggers

- Declare applicable features and checks in the introducing or materially changing work spec from L1.
- Use the relevant feature checks as soon as the feature exists.

| Feature | Evidence at introduction |
|---|---|
| User interface | WCAG 2.2 AA checks for the affected journey, including keyboard, screen reader, zoom (page to 150%, text alone to 200%) and motion evidence in ACCESSIBILITY.md |
| Accounts or privileged operations | Session expiry and revocation, role and ownership denials, allowed control, final state |
| Tenants | Cross-tenant denied reads and writes through the real application and policy boundary |
| Personal data | Export completeness, deletion and retention, redacted logs, preserved neighbouring data |
| Billing | Provider test-mode entitlements, webhook replay and idempotency |
| Jobs | Retry and recovery, failure alerts, duplicate execution and final side effects |
| AI | Frozen quality cases, injection, privacy and an explicit call, token and cost budget |
| Audio capture, when present | Permission denial, interruption and resource cleanup, including a real-device check |
| Dockerfile or shipped image | Applicable Trivy scan in the authorised change introducing an image |

#### Commit from L1

- Run native `npm run lint` and `npm run typecheck` for JS/TS lint and types; use `npm run check` for source-discovery acceptance.
- Run `npm run ci:changed -- <changed files>` for the affected tests at commit.
- Declare `test:browser:changed` when browser specs need the project's own stack; pass its file and reporter arguments to Playwright.

#### Full-suite and merge checks from L1

- Run `npm run ci:main:full` once on this machine before a main merge; do not also run `ci:pr:full` or `test:coverage`, which it covers.
- Expect `npm run test:coverage` to hold four measures at 100% per file from L2, or when no level is declared; at L1 it reports coverage without failing on it.
- Keep `ci:hosted` to what CircleCI alone should prove: the clean install, the production build with its size check, and `test:smoke`. Lint, types, unit tests, coverage, advisories, databases, visual, WebKit and full browser suites stay local.
- Tag the few journeys that load the main pages and need no database `@smoke`; the hosted run stays under ten minutes.
- Record browser traces with `screenshots: false` and no video; WebKit frames captured while a Mac display sleeps can end the login session.
- Run `npm run audit:osv` against the lockfile.
- Run `npm run scan` with the house Semgrep rules and the packs listed in `.semgrep/packs.txt`.
- Investigate each finding and fix genuine defects first. If the code is
  correct and the finding remains, record the evidence and ask a different
  agent to verify it independently. The shared Semgrep gate accepts one
  approval per exact match from the protected review ledger. Inline
  suppressions do not grant exemptions. Keep the complete native report.
- Run `npm run secrets` to scan current copies of tracked files and untracked files that Git does not ignore.

#### Retrofit

- Have Admin run the one-time Git history audit in `_projects-admin/templates/RETROFIT.md`.
- `npm run secrets:history` is the raw project scan for investigation. Retrofit
  accepts only an Admin audit with zero unresolved findings and a retained
  native report covering every reviewed occurrence.

#### Every layout, spacing or alignment change: grid snap check

1. Open the page in Chrome/Playwright at every breakpoint declared in DESIGN.md (Layout patterns: columns, container `max-width`, padding and gutter per breakpoint). If DESIGN.md declares no grid, stop and report that; do not assume one.
2. At each breakpoint, inject a temporary visual grid overlay with that breakpoint's columns, matching the page container's `max-width` and `padding`, so grid tracks are explicitly defined in the DOM.
3. Run `getBoundingClientRect()` on the grid columns and on every modified layout block: the container, sections, cards and grid children.
4. Verify that each block's `left` and `right` pixel coordinates match a grid column's `left` or `right` edge within `1px`. Check elements inside a block against the spacing scale in DESIGN.md, not against the columns.
5. Any block outside `1px` fails the change: fix it and re-measure. Never report completion with a failing row.
6. Remove the temporary grid overlay and output the element-to-column pixel table for every breakpoint before reporting completion.

#### New or redesigned screens from L1: design review

When to run it:

- Run it once per piece of work, when the screens are finished, the other checks pass and the next step is showing Stephen or merging to main. Never run it per edit, per commit or while still building.
- Use it for a new screen, a redesigned screen or a changed way of moving between screens, and for the DESIGN.md reference page before Stephen approves it.
- Put every screen in that piece of work into one review.
- Skip it at L0, and for smaller changes: copy, colour, spacing, or one control or panel altered on a screen that is otherwise the same. Use the grid snap check, check contrast where colour changed, and show Stephen the screenshot set; he signs those off.
- Never review a screen twice unchanged, except in the one full review before L3. Record the screens and commit reviewed in the work's CHANGELOG.md row, and outside that L3 review skip any screen whose own files and shared styles have not changed since.
- Repeat a review only when fixing its findings meant redesigning the screen. Otherwise check each fix against its finding yourself.

How to run it:

- Take the screenshot set of each affected screen before editing it, as the before version.
- Dispatch one separate agent with the `impeccable-review` skill. The agent that built the screen never reviews it.
- Fill in every line of the skill's brief, name the changed areas, and leave out your own opinion of the result.
- From L2, leave expected visual-lane differences on the changed screens open until Stephen approves them, then update the baselines.

What to do with the findings:

- Reproduce each finding on the screen before acting on it.
- Fix P0 to P2 findings in this change, and P3 when it takes minutes. Close the rest with a written reason.
- Treat a finding marked `already there` as a defect already present under CLAUDE.md.
- At a milestone or launch, fix all P0 to P2 findings on every reviewed screen before closing it.
- Take any clash with an approved design to Stephen; DESIGN.md stays in force until he decides.
- Show Stephen the screenshot set with the open questions and anything not checked.

#### Every UI change from L2

- Run `npm run test:visual` against the production build on every change that alters what a screen shows.
- A normal run never writes a baseline; a missing or changed shot fails and the HTML report shows expected, actual and diff.
- Write baselines only with `npm run test:visual:update`, and only for a change Stephen has approved visually.

#### L2 milestone and affected features

- Run `npm run arch` to check import cycles.
- Run `npm run test:mutation` for changed pure logic at a 90% break mark.
- Run `npm run test:e2e` against the production build.
- Run `npm run test:a11y` against the production build.
- Run the [design review](#new-or-redesigned-screens-from-l1-design-review) over critical-journey screens changed since their last recorded review. Run nothing when there are none.
- Run `npm run perf` for Lighthouse budgets.
- Run `npm run load` for k6 thresholds on an authorised local or staging target.
- Run `npm run dast` on an authorised local or staging target.
- Use targeted fuzzing where applicable.
- Use authenticated DAST where applicable.
- Run `npm run sbom` to emit CycloneDX.
- Recheck locked dependencies with `npm run audit:osv` at the milestone.
- Scan the whole tree with `npm run scan` at the milestone.
- Run the project's applicable migration tests.

#### Feature and language commands

- Set PGSERVICE to the project-specific synthetic Neon test service before `npm run test:db`; keep credentials outside tracked files.
- Test account and tenant access through the application as well as the database policy.
- Use the [Compose fixture](https://github.com/howestephen/_projects-admin/blob/main/templates/ai-product-base/db/tests/README.md) for a disposable local PostgreSQL service.
- Put project-written personal data cases behind `npm run test:privacy`.
- Put project-written billing cases behind `npm run test:billing`.
- Put project-written jobs cases behind `npm run test:jobs`.
- Put project-written microphone cases behind `npm run test:capture`.
- Use `npm run evals` for frozen product AI cases with assertions.
- List each dependency lockfile explicitly with `-L` in `audit:osv`, including Python requirements where present, so an enclosing repository's ignore rules cannot hide the project.
- For offline mock evals, set `PROMPTFOO_DISABLE_TELEMETRY=1`, `PROMPTFOO_DISABLE_UPDATE=1`, `PROMPTFOO_DISABLE_REMOTE_GENERATION=true`, `PROMPTFOO_DISABLE_SHARING=1` and `PROMPTFOO_SELF_HOSTED=1`; use a local mock provider and require exit 0 (failed assertions return 100 by default).
- Run mypy and Ruff through the existing commit check wherever first-party Python exists, including mixed projects.
- Use pytest and pytest-cov for Python coverage, branches included.
- Run mutmut on macOS or Linux for changed pure Python logic.
- Add privacy lifecycle and operational recovery evidence at L3.
- Run the design review once over the main journeys from end to end before entering L3, including unchanged screens. From then on the milestone rule applies.
- Add capacity, accessibility and compliance evidence at scale at L4.
- Verify locale, Unicode, text expansion, dates, tax and residency at L5.
- Use [COST_CONTROLS.md](./COST_CONTROLS.md) for hosted pilots.

#### Pass criteria

- Confirm that every required check covered its intended files, cases, rules or targets and produced a passing result.
- Inspect native output for whatever the tool does not enforce itself.
- Record the Admin history audit result in the project's assurance evidence.
- Keep the native report for review.
- Report native-tool limits and use the documented acceptance command.
- Start property tests at 100 bounded runs.
- Retain a failing property's seed and shrink path.
- Reuse unchanged mutants; add `--force` for a milestone or after changing dependencies, configuration or imports.
- Limit each mutation run to 400 mutants and 30 minutes.
- Split larger Stryker work into direct runs.
- Retain stricter project mutation floors.
- Record meaningful surviving and equivalent mutations with reasons.
- Detect every meaningful seeded fault.
- Use hand-made forbidden twins for sign-in, ownership, billing, deletion and privacy.

## 10. Reporting Expectations

- State which quality areas changed, link their evidence and report resolved findings.
- Identify any review or release gate that remains open.

## 11. Lightweight Starter Example

### Quality Area: data transformation workflow

- Minimum bar: outputs match the declared schema and preserve the specified input information.
- Evidence: fixed valid, invalid and boundary inputs with their expected outputs.
- Release impact: failures keep the affected change open.
- Related checks: the applicable feature checks in [§9](#9-change-triggers).
