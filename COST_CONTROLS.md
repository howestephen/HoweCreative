---
status: dormant
author: stephen+claude
activates: before metered hosted use for the allowance record, at L2 for tracking and alerts, at L4 for full FinOps
level: L2+
updated: 2026-12-24
generated_by: claude/technical-documentation-specialist
generated_at: 2026-10-30T13:57Z
generated_from: conversation
---

# COST_CONTROLS  -  Cost Tracking and FinOps

## How to update

- Complete one allowance record per independently capped service pool.
- Date usage measurements and link their account evidence.
- Update the existing cost tables when the service, allocation or pricing changes.

## Shared allowance record (all levels)

- Record every metered service before first use or expansion, including free tiers.
- Keep L2 tracking and L4 FinOps separate from first-use allowance records.
- Apply the house rules' job allowance at every level.

| Field | Value to record |
|---|---|
| Provider, account/pool and current plan | (service, account or organisation, plan, verified date and official or billing source) |
| Vendor allowance | (account-wide cap, native unit, period and reset date) |
| House ceiling | (maximum planned usage in the accounting unit, period start/end and reset, distinct from vendor allowance) |
| Measured usage and headroom | (dated account-wide usage, evidence source, vendor and house headroom, remaining commitments) |
| Approved project allocation | (numeric native units per period and period boundaries; free allowances need no approval, a paid allocation is zero until its approval date and DECISIONS.md link are recorded) |
| Trigger and cadence | (eligible events, runs per period and expected peak) |
| Per-run limit and measured cost | (maximum units and runtime, dated observed units per run and revision or receipt) |
| What draws from the pool | (PRs, main runs, retries, failures, cancelled runs with usage, and other projects or products where applicable) |
| Owner and review | (account and project owners, review cadence and next review date) |
| Exhaustion | (when to stop optional work, local fallback, escalation and next review or reset) |
| Paid-spend backstop | (zero paid CI budget, blocking setting and verification evidence) |

- Verify entitlements and rates against the actual account.
- Include usage, remaining commitments and proposed allocations under both caps.
- Reconcile account usage and allocations at each reset.
- Allocate no new capacity against unverified headroom.
- Link owner-approved activation and allocation decisions from DECISIONS.md.
- Retain any separate account or workflow approval requirements.
- Estimate unit cost from comparable measured runs.
- Bound the first measurement run within its allocation.
- Charge actual consumption against the allocation.
- Stop optional hosted work before the first applicable limit.
- Report a required check as blocked when it cannot run.
- Resume the merge or release only after the check passes or a previously approved equivalent satisfies the gate.
- Use the shared ceilings in admin's `specs/2026-10-31-hosted-ci-vercel-policy.md` §2.14.
- Treat included provider capacity as an account-wide pool.
- Record visual and quality pilots in their provider's native units.
- Include calls, tokens, model-specific costs and retries where applicable.
- Record each independently capped pool separately.

## 0. Cost surfaces

List every meaningful spend source.

| Source | Type | Variable with usage? | Current monthly |
|---|---|---|---|
| (provider) | (AI API / infra / SaaS) | yes / no | £(amount) |

## 1. L2  -  Tracking and alerts

### 1.1 Per-source tracking

For each source, record:

- how spend is observed (dashboard URL, invoice, API)
- who reviews and when
- alert threshold (e.g. +50% week-over-week)

### 1.2 Per-feature attribution

If AI features are material to the product:

- tag AI calls by feature / user / tenant
- Record the cost per successful outcome for each metered feature.

### 1.3 Alerts

- Daily spend alert threshold: £(amount)
- Weekly spend alert threshold: £(amount)
- Spike alert: +X% over trailing 7-day average
- Notification channel: (where)

## 2. L4  -  Full FinOps

Activated with the L4 Grow milestone.

### 2.1 Budgets

Hard and soft caps per source.

| Source | Soft cap (alert) | Hard cap (auto-disable) |
|---|---|---|
| (source) | £(amount) | £(amount) |

- Handle hard caps through an agreed fallback, throttle or queue.

### 2.2 Per-model routing

For AI providers, codify which model runs which feature and why.

| Feature | Primary model | Fallback model | Never use |
|---|---|---|---|
| (feature) | (model) | (model) | (model, reason) |

- Keep automated premium-model use inside the job's approved allowance.

### 2.3 Cache strategy

Where calls are cacheable, record:

- cache key shape
- TTL
- hit-rate target
- cost savings measured

### 2.4 Rate limits per user

- Free tier: (limits)
- Paid tier: (limits)
- Abuse threshold: (triggers review)

### 2.5 Cost review cadence

- Set a cost review cadence when the first budget or unit-cost target is declared.

## 3. Unit economics summary

Update when pricing or model selection changes.

- Cost per active user per month: £(amount)
- Cost per AI-feature call (blended): £(amount)
- Gross margin at current pricing: (%)

## 4. Change triggers

Update this file when:

- a new cost source becomes material
- a provider raises prices
- a new AI feature launches
- a spike alert fires
- gross margin drops below target
