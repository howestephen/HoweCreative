---
status: active
author: stephen+claude
updated: 2026-12-24
paths:
  - ".circleci/**"
  - ".github/**"
  - "**/wrangler.{jsonc,json,toml}"
  - "**/vercel.json"
  - ".vercel/**"
---

# Hosted CI and hosting rules

### Hosted CI

- Keep hosted CI free to protect the shared account budgets. [CI policy](https://github.com/howestephen/_projects-admin/blob/main/RULES.md#214-hosted-ci-free-allowances-shared-across-projects)
- Stop adding hosted work at 80% of either allowance and report. [Account limits](https://github.com/howestephen/_projects-admin/blob/main/specs/2026-10-31-hosted-ci-vercel-policy.md#214-hosted-ci-free-allowances-shared-across-projects)
- Keep database, assurance and mutation tests off CircleCI, which runs `ci:hosted` only. [What CircleCI runs](https://github.com/howestephen/_projects-admin/blob/main/specs/2026-10-31-hosted-ci-vercel-policy.md#what-circleci-runs)
- Keep application suites off the push route. [CI procedure](https://github.com/howestephen/_projects-admin/blob/main/templates/RETROFIT.md#ci-review)
- Diagnose failures before rerunning only failed CI jobs.
- For hosted CI setup, follow the agent procedure in the kit RETROFIT.md.

### Product platform

- Move public-bound products to paid Cloudflare (Workers, R2, Hyperdrive) and paid Neon Postgres before leaving L1.
- L0 ideas or L1 first builds may use Vercel before that move.
- Keep personal, local and never-public work on Vercel and Supabase.

### Workers

- Deploy Next.js through `@opennextjs/cloudflare`.
- Deploy Vite apps as Workers static assets.
- Use `wrangler.jsonc` for configuration, and keep secrets out of it.
- Keep local Worker secrets in a gitignored [Wrangler secrets file](https://developers.cloudflare.com/workers/configuration/secrets/#local-development-with-secrets) unless the project requires external storage.
- Use [`wrangler secret put`](https://developers.cloudflare.com/workers/configuration/secrets/#secrets-on-deployed-workers) only for an authorised Worker deployment.
- Use separate staging and production Workers.

### One lock-page PIN

- Use Stephen's shared PIN for Cloudflare staging and pre-launch lock pages so there is one PIN to remember. [Shared PIN decision](https://github.com/howestephen/_projects-admin/blob/main/DECISIONS.md#2026-11-13---one-lock-page-pin-across-cloudflare-projects)
- Read the PIN only from a private file.
- Keep the PIN out of Git, memory and project files.
- Never generate or print a lock-page PIN.

### Vercel build policy

- Use Vercel's main-only preset to control build usage. [Vercel procedure](https://github.com/howestephen/_projects-admin/blob/main/templates/RETROFIT.md#vercel-build-policy)
- Enable only previews Stephen requests by branch.
- Record Vercel preview exceptions in DECISIONS.md.
- Get separate authority for CLI, API and deploy-hook builds.
