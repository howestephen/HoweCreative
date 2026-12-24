---
status: active
author: stephen+claude
updated: 2026-12-24
paths:
  - "**/package.json"
  - "**/tsconfig*.json"
  - "**/eslint.config.*"
  - "scripts/check-code-quality.mjs"
  - "scripts/validate.config.json"
  - "**/pyproject.toml"
  - "**/requirements*.txt"
  - "**/{package-lock.json,pnpm-lock.yaml,.npmrc}"
  - "**/vitest.config.*"
---

# Tooling and dependency rules

## Dependencies

- From product L1, record each new dependency in the spec or a decision before adding it.
- Give its name, rationale, licence and risk.
- Prefer maintained, strongly typed dependencies with credible security records.
- Pin or constrain dependency versions, and review them with the lockfile.
- Wrap weak dependencies in typed adapters.
- Avoid dependencies requiring global mutable state or unsafe HTML handling.
- Remove unused dependencies.

## Compiler and lint

- Use `tsconfig.json`, `eslint.config.mjs` and `scripts/check-code-quality.mjs`.
- Run the [compiler and lint commands](../../CONTRIBUTING.md#compiler-and-lint).
- Use type-aware lint, failing on warnings.
- Require return types on exported TypeScript functions.
- Require arrow functions, and `const`, where applicable.
- Require handled promises and type imports.
- Forbid `@ts-nocheck` and inline ESLint disables.
- Keep reviewed framework or generator exemptions narrow and in config.
- Typecheck and lint all first-party source, including gitignored files.
- Check JavaScript using JSDoc and `checkJs`.
- Review symlink and monorepo adaptations for source coverage.
- Align generated agent-state exclusions in discovery and compilation, including nested instances.
- Keep local agent config out of Git; version shared rules and agent definitions.
- Exclude build output and dependencies from source discovery.
- Merge kit settings while preserving package and framework configuration.
- Keep TypeScript compatible with the lint parser.
- Report source-free scaffolds as NOT APPLICABLE.
- Block source checks on missing tooling.

## Declared checks

- Declare applicable lint, typecheck and test commands in `code_checks` in `scripts/validate.config.json`.
- Declare `changed_command` with `{files}` for targeted tests, for example `["npm", "run", "ci:changed", "--", "{files}"]`.
- Pass selected files relative to the check's `cwd` when it has one, for example `"cwd": "apps/web"`.
- Run native staged Gitleaks at local commit through the kit's `project_checks` declaration.
- Before the first commit that introduces that declaration, stage the changes and run `<python> scripts/selftest_code_quality.py --staged-secrets`.
