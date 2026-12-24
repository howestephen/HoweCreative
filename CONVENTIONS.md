---
status: active
author: stephen+claude
level: ALL
updated: 2026-12-24
generated_by: claude/technical-documentation-specialist
generated_at: 2026-10-30T13:57Z
generated_from: conversation
---

# CONVENTIONS

## Project rules and overrides

- Record recurring project constraints, tool and approach rules, and dated owner overrides here, each with its scope and a link to its decision.
- Apply a dated owner override here over the shared rules.
- Before work a `.claude/rules/project-*.md` file covers, read it; CLAUDE.md's Kit documents held elsewhere table lists what each covers.
- Treat those files as part of this section: one that says it replaces a shared rule wins.

### Hosting

- **Override of Product platform: this site stays on Vercel** (15 November 2026). It is the portfolio, not a product that moves to Cloudflare and Neon; Vercel is its deliberate host.
- Keep `scripts/vercel-main-only.json`; the shared Vercel build policy applies in full. The default stack in ENGINEERING.md otherwise holds.
- Keep `legacy-peer-deps=true` in `.npmrc`: React 19 peer ranges need it, and CI installs with it too (13 November 2026).

### Public repository and private material

- The GitHub repository is public and holds the website only. Check `gh repo view --json visibility` and this section before any push (13 November 2026).
- Keep internal working notes local and git-ignored, never committed or pushed: handoffs (all but `handoffs/TEMPLATE.md`), `docs/plans/`, `docs/reviews/`, `_archive/` and setup notes for other systems (13 November 2026).
- Never commit or publish `docs/private/`: it is git-ignored source material (19 July 2026).
- Read `CLAUDE.local.md` (git-ignored) before work on films, stills or Solana Diary claims: it holds the private asset rules, including the Switch Studios stills permission, and points to the masthead film rulings.
- Apply [project-content.md](.claude/rules/project-content.md) to every use of site or CV copy, contact details and media, whichever file it is in.

### Branches

- Keep exactly two long-lived branches: `main` and the single active redesign branch. Retire merged or superseded branches immediately; tag anything worth keeping instead of leaving a branch (19 July 2026).
- Exception until Stephen decides the redesign direction (13 November 2026): `fix/video-captions` waits for a proofread, and `claude/showreel-redesign` (rejected 11 November) stays local only, never pushed. Retiring or tagging it is Stephen's call.
- Only `main` is live. `codex/creative-technologist-portfolio` is kept for further work but not deployed: the `howecreative-particle` Vercel project is disconnected from Git, and main routes no path to it. Reconnecting it is Stephen's call (2 November 2026).
- Carry the same agent guidance on `main` and the redesign branch: CLAUDE.md, CONVENTIONS.md, AGENTS.md, the kit documents, `.claude/rules/`, `handoffs/TEMPLATE.md`, `scripts/validate*` and `.claude/launch.json`. Change it on both in the same task (12 October 2026). One exception: under the order of work agreed on 20 November 2026 ([ROADMAP.md](ROADMAP.md#now-in-this-order)), `codex/creative-technologist-portfolio` waits, and takes the guidance when work on it resumes.

### Working and checking

- Read [ARCHITECTURE.md](ARCHITECTURE.md) before touching code, and the plan in `docs/plans/` (local only) when the roadmap task names one.
- The complete suite before a merge to main is `npm run ci:main:full`: typecheck, lint, all tests and the production build.
- The commit gate runs the `code_checks` in `scripts/validate.config.json` (typecheck and lint, tests). CircleCI starts once Stephen connects it ([ROADMAP.md](ROADMAP.md#stephen)).
- The shared preview controller serves the built `dist` with `vite preview` on port 5175: run `npm run build`, then `python3.13 <repos>/_projects-admin/scripts/project_control.py start` from this repository, and share the Tailscale link its `status` reports (12 October 2026).
- `.claude/launch.json` only attaches to that server; never start a second one on a guessed port.

## Accounts, payments and privacy

### Email, billing and account lifecycle

- Apply these duties only when the product introduces the relevant account, payment, marketing, market or platform surface.
- Use one hosted-first lifecycle for UK, EU and US launch.
- Limit custom code to duties without a hosted equivalent.
- Archive duplicates of hosted functions.
- When using Stripe, use its portal for card changes, invoices and period-end cancellation.
- Use Stripe's trial and renewal emails with timing checked against California auto-renewal and UK DMCC rules.
- When sending marketing through Resend, use Broadcasts, its hosted unsubscribe page (`{{{RESEND_UNSUBSCRIBE_URL}}}`) and Topics for marketing.
- Send per-account marketing email with its topic so unsubscribe applies.
- Offer in-app contract withdrawal with confirmation, acknowledgement and immediate cancellation.
- Refund withdrawals through Stripe's Refunds API.
- Deduct only a proportionate charge where the user asked for service to start within 14 days.
- Log the date and wording of early-service requests and marketing consent.
- Pass the sign-up marketing choice from an unticked checkbox to Resend.
- Offer in-app deletion across all processors, including Resend and Stripe, retaining only legally required records.
- Offer a public deletion request page when shipping on Google Play.
- Offer self-serve JSON or CSV export for personal data beyond sign-in.
- Honour Global Privacy Control in the banner for non-essential cookies.
- Include the sender's identity and postal address in marketing email.
- Name an EU representative in the privacy notice before EU sales.
- Have a lawyer check withdrawal rules before EU sales.

## Code enforcement acceptance

- Record the stack, settings and validation commands in [ONBOARDING.md](ONBOARDING.md).
- Mark application checks N/A for media-only projects.
- Use passing native check output as commit evidence for declared checks. [Quality gates](QUALITY.md#7-quality-gates)
- At acceptance and after behaviour-changing check configuration edits, require each applicable check to fail on a known invalid input.
- Use the kit probes for installed acceptance. [Code enforcement procedure](https://github.com/howestephen/_projects-admin/blob/main/templates/RETROFIT.md#code-enforcement-verification)

## How to update

- Keep only this project's own rules in the first section, one short bullet each.
- Report shared-rule changes through the admin inbox for application at the kit source.
