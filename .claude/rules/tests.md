---
status: active
author: stephen+claude
updated: 2026-12-24
paths:
  - "**/*.{test,spec}.*"
  - "**/{test_*,*_test}.py"
  - "**/__tests__/**"
  - "**/tests/**"
  - "e2e/**"
---

# Test rules

## Coverage

- From L1, ensure every shipped function and feature is covered by tests.
- From L2, gate statements, branches, functions and lines at 100% coverage per file.
- Put any measured coverage shortfall next on ROADMAP.
- Exclude only generated or unshipped code from coverage, and document each exclusion.

## Writing tests

- Derive expected outcomes from the specification, independently of the implementation.
- Assert observable outcomes that fail when the implementation is broken.
- Prove that forbidden behaviour fails as well as permitted behaviour succeeding.
- Test invalid inputs, boundaries, failure paths, abuse cases and permission restrictions where applicable.
- Cover pure logic with unit tests, service and data boundaries with integration tests, and changed user journeys end to end.
- Test adapters, schema transforms, and file size and type enforcement.
- Give behavioural tests real boundaries.
- Test previously saved data when changing its format or defaults.
- Test regressions around typing escapes.
- Build fixtures from the real installed form (global config, shared copy, actual path), inert and without credentials.
- Never weaken an assertion, threshold or check to obtain a pass.
- Update applicable evals or grading when behaviour changes.

## Running tests

- Use the shared heavy runner for tests, builds, coverage and mutation; run lint and typecheck directly.
- Reuse passing results only while tested inputs and configuration are unchanged.
- After a failed run, fix the failure and re-run only the tests that failed or never ran until they pass; start the whole run again only for the final check before a merge or a change that affects every test, giving the reason with `--full`.
- Run every database test (PGlite and other in-process engines, disposable Postgres, integration suites) in the local full suite before each main merge.
- Use the commands and pass criteria in QUALITY.md §9.
