---
status: active
author: stephen+claude
updated: 2026-12-24
paths:
  - "**/*.{py,pyi}"
  - "**/pyproject.toml"
  - "**/requirements*.txt"
---

# Python rules

- Annotate throughout, preferring TypedDict, dataclasses, Protocol or Pydantic models.
- Use Pydantic v2 for structured input and pydantic-settings for configuration.
- Prefer dependency upgrades, maintained stubs, typed adapters and minimal local `.pyi` stubs in that order.
- Reserve narrow casts or scoped `type: ignore[code]` for verified external typing defects as a last resort, with the reason inline.
- Stub only the surface in use, remove obsolete stubs and never hide defects with stubs.
- Use safe YAML loaders for untrusted input, and never unpickle untrusted data.
- Use mypy, Ruff, pytest, pytest-cov and Hypothesis in the locked `.venv`.
- Retain Python settings in mixed projects.
- Run `scripts/selftest_code_quality.py --python-only` through the shared heavy runner for manual checks; omit `--python-only` for a mixed stack.
- Generate `coverage/python.json` with `--python-coverage`.
- Enforce the coverage floor in `[tool.coverage.report].fail_under`.
