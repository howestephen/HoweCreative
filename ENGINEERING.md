---
status: active
author: stephen+claude
level: L1+
updated: 2026-12-24
---

# ENGINEERING

## How to update

- Link architectural consequences to their decision from the project’s architecture guide.
- Keep language, test, database, Python, tooling and hosting rules in `.claude/rules/`.

## 0A. Paradigm Defaults

- Apply the soft defaults in [code.md](./.claude/rules/code.md) and relevant `domains/` addenda, keeping approved local overrides in CONVENTIONS.md with their decision references.

## 2. Trust And Boundaries

### Input and typing

- Parse, validate and normalise untrusted input into trusted types at every external boundary, even with generated types.
- Specify explicit API schemas.
- Version external contracts where needed.
- Define nullable and optional fields explicitly.
- Use distinct shapes for unrelated concerns.
- Serialise deliberately at egress.
- Separate entry points, schemas, domain logic, orchestration, adapters and infrastructure.
- Keep raw payloads, framework objects, files and SDK objects at the edge.
- Isolate unavoidable typing gaps.
- Verify runtime behaviour before a typing escape.
- Narrow or convert weak types immediately.
- Avoid broad assertions.

### Configuration and access

- Centralise configuration parsing and validation.
- Separate public settings from server secrets.
- Rotate shared or compromised secrets.
- Trust internal callers only across enforced boundaries.
- Put the caller's tenant key in every tenant query.
- Test denied cross-tenant reads and writes.
- Separate member, tenant-admin and support roles.
- Log admin and support changes with actor, tenant, action and outcome.
- Enable row-level security from day one for user or tenant data.
- Add row-level policies to tables with user or tenant data.
- Test each policy against access by the wrong user.

### Dependencies and operations

- Check every fallible call's result.
- Catch only errors you can handle.
- Include the operation, safe input context and cause in errors.
- Clean up partial effects after failure.
- Preserve completed independent steps after failure.
- Never swallow errors.
- Report each step's outcome accurately.
- Reset interrupted work at job start-up.
- Skip completed outputs on job reruns.
- Define each external tool's relevant fields and ranges in its constraint file.
- Validate tool settings mechanically against that file.
- Instrument the failures and latencies named in METRICS.md.
- Assign one alert owner and measured threshold per signal.
- Design model routing, fallback and per-user rate limits.
- Record those limits in COST_CONTROLS.md.

### Sign-in and two-factor authentication

- When the product introduces accounts, use Google sign-in.
- Count Google sign-in as one factor.
- Restrict a signed-in account to enrolment and recovery routes until its second factor is verified.
- Bind identity to the provider subject.
- Verify provider claims.
- Link accounts explicitly.
- Specify enrolment, recovery, revocation and abuse controls in the account spec.
- Justify actual session and step-up settings in the account spec.
- Use the installed authentication and security skills.
- Check current provider and library docs before choosing settings.
- Consult the Better Auth candidate and open integration checks in `_projects-admin/specs/2026-11-16-sign-in-and-two-factor.md` (draft).
- Test the Google callback on the chosen stack.
- Test missing and invalid identity claims.
- Test second-factor enrolment and challenge.
- Test access denial before both factors pass.
- Test recovery and role boundaries.

## 3. TypeScript, React, Tailwind, Vite, Next.js

- Use typed boundary adapters.
- Consider Valibot or ArkType outside the §8 baseline.
- Follow [web framework rules](docs/web-framework-rules.md).

### 3.9 Which layer enforces a rule

- Run compiler and lint for static checks.
- Use schemas for runtime validation.
- Allowlist query identifiers.
- Pass shell-free argument arrays to subprocesses.
- Test authorisation denials through integration tests.
- Validate document structure and links.
- Run shared checks and lifecycle gates through hooks and CI.
- Assign MCP permissions and error reporting to the underlying service.

### 3.10 Assurance tools

- Run `dast:windows` for DAST on Windows.
- Use kit settings and pins.
- Write project assertions and synthetic fixtures.
- Choose safe test targets.
- Report host, command, revision or dirty state, exit code and scope.
- Distinguish NOT APPLICABLE, UNTESTED and REVIEW PENDING from PASS.

## 5. Files, Uploads, And Binary Data

- Sanitise filenames and paths.
- Check names, extensions, sizes and content types against limits and allowlists.
- Treat MIME hints as untrusted.
- Convert raw file payloads into typed wrappers at the edge.
- Choose media formats, codecs, storage and delivery before first use.
- Verify a representative asset and playback path.

## 8. Decided Solutions

- Apply these solutions to Cloudflare Workers, Neon Postgres and strict TypeScript.
- Follow the project’s decision-record procedure when an approved platform choice changes.
- Follow the platform rule in [hosting.md](./.claude/rules/hosting.md#product-platform) for personal and never-public projects.

### Validation and errors

- Parse every boundary with Zod, including HTTP responses and AI output.
- Parse the Worker environment into a typed object once at start-up.
- Stop the Worker on missing configuration.
- Use typed results inside the domain.
- Map domain errors to a status and safe message in one edge handler.
- Log error detail with the request ID.
- Keep internal messages and stack traces out of responses.

### Jobs and webhooks

- Set `max_retries`, `retry_delay` and `dead_letter_queue` on each Cloudflare Queues consumer.
- Include an idempotency key in every message.
- Check the idempotency key in the database before the effect.
- Use Cloudflare Workflows for restartable multi-step work.
- Use cron triggers only to enqueue scheduled work.
- Verify webhook signatures on the raw body before parsing.
- Verify Stripe webhooks with `constructEventAsync`.
- Verify Resend webhooks through Svix.
- Reject old webhook timestamps.
- Store event IDs to refuse replays.
- Acknowledge webhooks promptly.
- Enqueue webhook work.

### HTTP, rate limits and caching

- Set an explicit timeout with `AbortSignal.timeout` for outbound `fetch`.
- Use bounded retries with backoff only for safe, idempotent calls.
- Count security limits in the database for sign-in, two-factor, password reset and costly endpoints.
- Reserve the Workers rate-limiting binding for general abuse throttling.
- Disable caching by default.
- Cache only public, non-personal responses.
- Include every response dependency in the cache key.
- Keep tenant data off edge caches.

### Files

- Presign short-lived R2 upload and download URLs in the Worker after ownership checks.
- Generate R2 keys as `<tenant>/<id>`.
- Verify size and type after upload and before use.
- Delete the object when its record is deleted.

### AI

- Call AI only server-side.
- Use one adapter module per provider.
- Name models in config.
- Set per-call timeouts.
- Cap tokens per call.
- Cap cost per call.
- Index shipped prompts in PROMPT_ASSETS.md.
- Keep evals in EVALS.md.

## Logging

- Append UTF-8 JSON Lines.
- Include `ts` (UTC ISO 8601), `level` (`debug`, `info`, `warn` or `error`), `event` (stable slug) and `msg` (sentence) on every line.
- Include a request ID in Worker events.
- Keep context flat.
- Prevent context from overriding required fields.
- Use one redaction function for secrets and personal data.
- Log to `console` in Workers.
- Send errors to Sentry where configured.
- Write local logs to gitignored `logs/<service>.jsonl`.
- Rotate local logs at 10 MB or daily.
- Keep local logs for seven days.
