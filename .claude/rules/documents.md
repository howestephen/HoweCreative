---
status: active
author: stephen+claude
updated: 2026-12-24
paths:
  - "{AGENTS,CONTRIBUTING,GOVERNANCE,LEVELS,ENGINEERING,QUALITY,DESIGN,ACCESSIBILITY}.md"
  - "security/*.md"
  - "domains/*.md"
  - ".claude/rules/**"
---

# Rules for editing rule documents

- Keep `AGENTS.md` as a pointer to `CLAUDE.md`.
- State each shared rule once as a short single-line bullet in its owning template document, and link it from other documents in the project.
- Write only necessary project facts, in ROADMAP.md, DECISIONS.md, DESIGN.md, ONBOARDING.md, CHANGELOG.md, `specs/`, `handoffs/` and CONVENTIONS.md "Project rules and overrides".
- Import shared rules unchanged; `retrofit-check.py` compares them word for word.
- Preserve requirements and historical records when removing duplication.
- Report template guidance that cannot fit its word limit through the admin inbox.
