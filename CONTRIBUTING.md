---
status: active
author: stephen+claude
updated: 2026-12-24
generated_by: claude/technical-documentation-specialist
generated_at: 2026-10-30T13:57Z
generated_from: conversation
---

# CONTRIBUTING

- Follow [CLAUDE.md](./CLAUDE.md) for agent work.
- Use [ONBOARDING.md](./ONBOARDING.md) for setup.
- Use [README.md](./README.md) for project context.

## Contribution mechanics

- Follow the Git rules in [CLAUDE.md](./CLAUDE.md#git).
- Declare the files you intend to deliver before committing. [Working loop](https://github.com/howestephen/_projects-admin/blob/main/RULES.md#23-the-working-loop)
- Use the house commit format supplied by the prepare-commit-msg hook.
- Pass the shared commit gates.

## Compiler and lint

- Install JS/TS dependencies with `npm ci --ignore-scripts`.
- Follow QUALITY.md §7 for applicable commit, pull-request and main checks.
- Configure required branch statuses separately.
- Obtain independent review when the change's rigour tier requires it.

## How to update

- Add an approved contribution step as one bullet under the relevant heading.
- Give any command in inline code.
- Record project-specific setup facts in [ONBOARDING.md](./ONBOARDING.md).
