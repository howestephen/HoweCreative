---
status: active
author: stephen+claude
level: ALL
updated: 2026-12-24
generated_by: claude
generated_at: 2026-10-30T13:55Z
generated_from: conversation
model: lifecycle
---

# LEVELS  -  App Lifecycle

- Keep the six lifecycle levels established in `_projects-admin/specs/2026-10-30-lifecycle-levels.md`.
- Keep real accounts and billing at L3.
- Complete the launch gate before L3.
- Apply every inherited constraint from earlier levels.

## 0. Current Level

- Declare the active level in ONBOARDING.md under Current Level.
- Confirm the project level from its records before choosing the Git workflow.
- Record a level decision once.
- Treat projects with real users or payments as L3 or above.

## 1. Level Summary

| Level | Stage | Focus | Docs activated at this level |
|---|---|---|---|
| **L0** | Explore | Sketches, throwaway prototypes and spikes. Routine suites and CI start at L1. Privacy and safety hooks still apply. | `DISCOVERY.md` (toolkit, optional) |
| **L1** | Build | The idea is established; specs, tests, quality gates and the development pipeline apply. Stephen only, no users. Hard rules on deps and typing. Bullet-list docs. | QUALITY.md, ONBOARDING.md, first-feature guidance including EVALS.md for AI |
| **L2** | Launch-ready | Tests, feature-triggered security controls, accounts and billing built in the payment provider's test mode. Still no real users. | `REVIEW.md`, METRICS.md, RELEASE.md, COST_CONTROLS.md tracking, `security/` basics, PROMPT_ASSETS.md if AI |
| **L3** | Live | Real accounts, real billing, taking money. Entered by passing the launch gate (§3). | +`LEGAL`, +`COMPLIANCE`, +`INCIDENT_RESPONSE`, +`SAFETY` and `AI_COMPLIANCE` (labelling, if AI output is shown) |
| **L4** | Grow | Analytics, scale, full accessibility, cost controls, deeper audit and compliance. | Full `security/`, full `COST_CONTROLS`, full `ACCESSIBILITY`, `SAFETY`, `AI_COMPLIANCE`, `COMPLIANCE` |
| **L5** | International | Translations, more markets, tax, data residency. | +`MARKET_MATRIX` |

## 2. Dimension Matrix

- Inherit earlier constraints when a table cell is empty.

| Level | Code quality | Testing | Security | Product design | Compliance | Scalability |
|---|---|---|---|---|---|---|
| **L0** |  |  |  |  |  |  |
| **L1** | Strict types, pinned deps, no `any` | Coverage by level in [tests.md](./.claude/rules/tests.md#coverage) | Auth, role, ownership, injection, SSRF and encryption controls at their first affected surface | Problem and user defined; WCAG 2.2 AA from the first UI; separate design review of new and redesigned screens, once per piece of work | Future risks surfaced | Local only |
| **L2** | Folder audit, dedup, naming, contracts | Integration tests on critical paths (sign-up, sign-in, billing, data access) | Auth and data-access rules tested, rate limits on sign-in and payment | Component inventory and critical-journey accessibility evidence; design review of critical-journey screens changed since their last review | Privacy basics built (deletion, export) | Observable + metrics |
| **L3** |  | Launch-gate checks | Live-mode billing via provider, webhooks verified | WCAG 2.2 AA checks and one full design review on main journeys | ToS, Privacy Policy, cookie consent, consumer terms | Error monitoring, uptime alert, tested restore |
| **L4** |  | Security, privacy and safety tests | deeper IAM/RBAC, encryption and audit evidence, policy-as-code | deeper accessibility evidence, safety UX | DPAs, deeper GDPR, AI transparency in full | Resilient, cost-tracked, scale tested |
| **L5** |  |  |  | Localised | Per-market matrix | Multi-region |

## 3. Level Definitions and Triggers

### L0: Explore

- Explore freely with sketches, prototypes and spikes.
- Start routine testing, coverage, evidence records, CI and decision records at L1.
- Keep applicable privacy, secret, publication and safety hooks active.
- Encourage optional light specs or notes on what was learned.
- Offer the DISCOVERY.md toolkit when it helps or is requested.
- Enter L1 when Stephen decides to build.
- Record the learning and chosen direction in a short note on entry to L1.
- Write the first spec on entry to L1 if none exists.

### L1: Build

- Populate ONBOARDING.md with the project snapshot, primary user, markets and domains.
- Apply the code and test rules in `.claude/rules/` and ENGINEERING.md once code exists.
- Apply QUALITY.md §9 when introducing each feature.
- Activate EVALS.md with the first AI feature.
- Follow GOVERNANCE.md §7 for concise project documentation.
- Keep real users and payments out of the L1 build.
- Propose L2 when accounts, billing or launch work starts or drift becomes consequential.

### L2: Launch-ready

- Run the launch-ready audits in GOVERNANCE.md §6.
- Record formal reviews.
- Test critical paths at unit and integration boundaries.
- Specify API contracts.
- Verify migration safety.
- Apply ENGINEERING.md's structured logging rules.
- Test authentication and data-access rules.
- Keep sign-in and payment routes rate-limited.
- Build accounts and billing in the payment provider's test mode.
- Verify account deletion and data export.
- Declare the project's metrics and alerts.
- Start cost tracking.
- Enable Dependabot alerts from L2 under `_projects-admin/RULES.md` §2.14.
- Treat Dependabot update pull requests as a separate decision.
- While at L2, clear the [launch checklist](https://github.com/howestephen/_projects-admin/blob/main/specs/2026-10-30-lifecycle-levels.md#3-the-l3-launch-gate) before the first real user or payment.

### L3: Live

- Publish terms of service and a privacy policy before launch.
- Obtain cookie consent for non-essential cookies.
- Publish paid-plan cancellation and refund terms where applicable.
- Verify the account and privacy obligations in CONVENTIONS.md before launch.
- Record the lawful basis for processing.
- State retention periods.
- List every processor.
- Check UK requirements and payment-provider terms against primary sources when writing LEGAL.md and COMPLIANCE.md.
- Pass the L2 authentication, data-access and rate-limit checks against production configuration.
- Use a payment provider in live mode.
- Keep card data out of the app.
- Verify payment webhooks.
- Pass WCAG 2.2 AA checks on the main journeys.
- Configure error monitoring and uptime alerts.
- Maintain backups.
- Verify a backup restore.
- Name an incident contact.
- Label AI output shown to users.
- Propose L4 when usage needs scaling, business customers need contracts or audits, or accessibility obligations grow.

### L4: Grow

- Add analytics and scale evidence.
- Record deeper IAM, role and encryption evidence.
- Mature injection and SSRF review.
- Collect audit logs with immutability where required.
- Apply policy-as-code.
- Add incident detection and playbooks.
- Apply full FinOps cost controls.
- Record deeper WCAG 2.2 AA evidence.
- Establish required data processing agreements.
- Implement content safety and full AI transparency.
- Propose L5 before selling into another country's regulated market.

### L5: International

- Maintain the per-market matrix in MARKET_MATRIX.md for each market entered.
- Localise product and legal copy.
- Verify data residency and cross-border transfer mechanisms.
- Address tax and consumer rights by jurisdiction.
- Keep L5 as the highest level.

### Local and hosted activation

- Default to local assurance runs.
- Apply QUALITY.md §9 for changed behaviour, features and milestones.
- Verify live release and recovery at L3.
- Verify scale and full cost controls at L4.
- Verify locale and market requirements at L5.
- Record metered hosted use, free allowances included, in COST_CONTROLS.md's shared allowance record.
- Verify headroom before activating hosted checks, automatic update PRs or pilots.
- Record the activation decision.
- Keep approved existing configurations and required security and publication gates.
- Follow `_projects-admin/RULES.md` §2.14 for hosted account limits and dependency updates.

### Assurance checks by level

- Use QUALITY.md §9 for commands and pass criteria.
- Verify the applicable checks and reports at each level transition.

## 4. Domain Axis

- Declare one or more domains in ONBOARDING.md.
- Apply active domain addenda alongside the lifecycle rules.
- Activate documents earlier when the relevant domain requires them.

- `DOMAIN_CONSUMER.md`: default for most consumer apps
- `DOMAIN_BLOCKCHAIN.md`: forces `security/` to L1, `COMPLIANCE.md` to L2
- `DOMAIN_GAMES.md`: `SAFETY.md` to L2 for age ratings
- `DOMAIN_MEDIA_PIPELINE.md`: `LEGAL.md` rights section to L2
- `DOMAIN_B2B_SAAS.md`: pulls `security/` and `COMPLIANCE.md` to L2
- `DOMAIN_MARKETPLACE.md`: `COMPLIANCE.md` and `LEGAL.md` to L2
- `DOMAIN_FINTECH.md`: `security/`, `COMPLIANCE.md`, `LEGAL.md` all to L1 to L2
- `DOMAIN_HEALTH.md`: `COMPLIANCE.md`, `security/` to L1 to L2

- Keep domain addenda limited to their differences from the base rules.

## 5. Level Transition Rule

- Read the current level before each roadmap task.
- Check whether the task crosses a trigger in §3.
- Stop affected work when a trigger is crossed.
- Propose the new level with its trigger, activated docs and initial obligations.
- Wait for explicit owner confirmation before following GOVERNANCE.md §5.
- Clear the launch gate before entering L3.
- Apply feature protections from the first affected surface.

## 6. Spec Discipline by Level

| Level | Spec requirement |
|---|---|
| **L0** | None required. A light spec or notes of what was learned are encouraged as the idea firms up. |
| **L1** | Complete and review the current milestone's scope, requirements, decisions and acceptance checks before implementation. Future milestones may remain STUBs. |
| **L2** | The same, with a threat model for security-adjacent work. |
| **L3** | The same, with the launch and operational detail required at this level; upcoming milestones have DRAFTs. |
| **L4+** | Complete and review the full specification before implementation under GOVERNANCE.md §9.4. |

- Follow GOVERNANCE.md §9 for specification completion, review and stage progression.

## 7. Level Change Log

- Record each transition as `Lx entered YYYY-MM-DD: trigger; docs activated; Playbook complete`.
- Record a legacy remap as `Remapped to lifecycle levels YYYY-MM-DD: old Ln, now Lm; reason`.

- L0 entered YYYY-MM-DD: project start; docs activated; Playbook complete

## How to update

- Append each actual transition or remap in §7 using its one-line format.
- Record the active level in ONBOARDING.md.
