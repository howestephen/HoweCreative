---
status: active
author: stephen+claude
updated: 2026-12-24
paths:
  - "**/*.sql"
  - "db/**"
  - "**/migrations/**"
---

# Database rules

- Use `pg` through the Worker's Hyperdrive binding, closing each new per-request client in `finally`.
- Keep parameterised queries in each feature's data-access module; never build SQL by joining strings.
- Scope module queries to the caller's tenant where applicable.
- Wrap every multi-statement write in a transaction.
- Deny the runtime role table ownership and RLS bypass, and run migrations under a separate role.
- Set the caller's tenant using transactional `SET LOCAL`.
- Test tenant denial in the app and with pgTAP per policy.
- Apply ordered plain SQL files with one CI or release migration command, never at app start-up.
- Expand, migrate and contract with old-code compatibility at each step.
- Make migrations reversible, and change an applied migration only through a new one.
- Test on real-shaped data before production migrations.
- When Stephen must apply SQL by hand, hand over every pending change for the task once as one complete, idempotent script.
