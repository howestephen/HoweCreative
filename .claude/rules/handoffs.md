---
status: active
author: stephen+claude
updated: 2026-12-24
paths:
  - "handoffs/**"
---

# Hand-over rules

- Create `handoffs/YYYY-MM-DD-topic.md` from the [handover template](../../handoffs/TEMPLATE.md) for self-contained handovers.
- Follow `owner` to identify whose turn it is.
- Give the recipient everything needed to act from the handoff alone.
- Record the response in the handoff before flipping `owner` and bumping `round`.
- Use one `state` value from `needs-work`, `in-progress`, `blocked` or `done`.
- Escalate to Stephen after three failed repair rounds to reconsider the approach.
- Keep `handoffs/` and its archive gitignored except `handoffs/TEMPLATE.md`.
- Keep temporary progress in the handoff, and durable requirements and decisions in the roadmap, spec or decision record.
