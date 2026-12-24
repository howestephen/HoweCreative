---
status: active
author: stephen+claude
updated: 2026-12-24
paths:
  - "**/*.{ts,tsx,mts,cts,js,jsx,mjs,cjs,py}"
---

# Code rules

## Before editing

- From L1, implement only from a complete, reviewed specification.
- Inspect the affected implementation, and decide how you will validate the change, before editing.
- Reuse before writing new, and never leave old and new implementations both alive.
- Delete dead code.
- Keep code names meaningful, even when clearing a scan finding.
- Validate new or edited runnable examples.
- Read the ENGINEERING.md section for the surface: §2 boundaries, access, errors and sign-in; §5 files; §3 frameworks, query identifiers and subprocesses; §8 validation, jobs, webhooks, HTTP, storage and AI; Logging.
- Apply the relevant assurance checks when introducing a feature or its first Dockerfile. [Feature triggers](../../QUALITY.md#9-change-triggers)

## Language

- Use TypeScript for every implementation that can be built in it.
- Default new source files to `.ts` or `.tsx`.
- Use the latest standard ECMAScript features supported by the project's declared runtimes.
- Use ES module imports and exports unless the consuming tool requires CommonJS.
- Prefer named imports or documented package subpaths for the functionality used.
- Use Python only for complex requirements that cannot be implemented in TypeScript.
- Record the technical reason before introducing Python.
- Use React and Tailwind for web interfaces.
- Use arrow functions and functional React components with hooks in web code.
- Record web code exceptions in the decisions log.

## Types

- Apply strict type checking to all first-party code, including scripts and tests, with the kit's strict TypeScript settings and project-wide strict `mypy`.
- Never use `any` or `Any`.
- Prefer a narrowed `unknown`.
- Never use `@ts-ignore`.
- Permit only `@ts-expect-error` as a suppression, and only for incorrect platform types.
- Allow no suppressions without reasons inline.
- Justify every other typing escape inline.
- Fix failures at source without masking them with loose types, casts, suppressions, TODOs or weaker routes.

## Structure

- Allow at most 299 counted lines per source file and 1,499 per test file, excluding blank lines, comments and generated files. [Code enforcement procedure](https://github.com/howestephen/_projects-admin/blob/main/templates/RETROFIT.md#code-enforcement-verification)
- Split overlong files first.
- Prefer small modules with explicit inputs and outputs.
- Treat type, schema and security warnings as defects.
- Keep domain logic out of presentation components.
- Keep service and query boundaries explicit.
- Prefer functional composition to classes unless classes materially improve design.
- Prefer discriminated unions to boolean flags or sentinel values.
- Prefer named exports to default exports.
- Colocate tests next to source.
- Prefer feature-first to type-first folders.
- Prefer absolute import aliases to deep relative paths.
- Default to Next.js or Vite for React interfaces, and record an owner-approved stack departure with its technical reason.

## Safety

- Runtime-validate all untrusted input at system boundaries.
- No secrets in code or client bundles, including comments, tests, and fixtures.
- Require explicit auth, role or capability, ownership and tenant-scope checks at every access boundary, beyond UI visibility.
- No unsafe raw-HTML injection without sanitisation and justification.
- Fail fast on invalid config, data, authentication and permissions.
- Use least privilege for credentials, APIs, storage and deployment.

## Skills by task

| Task | Skill |
|---|---|
| Threat-modelling context | `audit-context-building` |
| Security review of changes | `differential-review` |
| Secure API and configuration design | `sharp-edges` where listed; otherwise ENGINEERING.md's security rules |
| Architecture decisions | `architecture` |
| Type-safe TypeScript | The active client's `typescript-expert`; otherwise ENGINEERING.md |
| Property-based testing | `property-based-testing` |
| Code quality and security review | The active client's `code-reviewer`; otherwise REVIEW.md |
| Technical documentation | `documentation` |
