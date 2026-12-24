---
status: dormant
author: stephen+claude
activates: at L2 if the project uses canonical prompts, prompt templates, or reusable AI-facing assets
level: L2 (conditional on AI)
updated: 2026-11-19
generated_by: claude/technical-documentation-specialist
generated_at: 2026-10-30T13:57Z
generated_from: conversation
---

# PROMPT_ASSETS

## How to update

- Add one asset block per reusable product prompt or related asset.
- Link prompt source files unless the prompt is short and stable enough to record here.
- Record behaviour changes and their required evaluation in the asset block.

- Inventory reusable prompts, context blocks and schemas used by the product.

- Exclude throwaway experiments from the canonical inventory.

## 0. Purpose

Prompt systems are part of the product.

This file exists to answer:

- which prompts are canonical
- what each one is for
- which inputs it expects
- what output contract it should satisfy
- what evals or review standards apply

## 1. What Counts As A Prompt Asset

Include:

- system prompts
- reusable task prompts
- prompt templates
- schema definitions tied to prompts
- reusable context builders
- style guides for generation
- retrieval context assembly rules
- product agent role instructions that materially affect output

Exclude:

- one-off throwaway experiments that are not part of the intended system

## 2. Asset Template

Use one section per meaningful asset.

### Prompt Asset: Name

- Status:
- Canonicality: canonical / experimental / deprecated
- Purpose:
- Location:
- Owner:
- Used by:
- Required inputs:
- Optional inputs:
- Output contract:
- Model assumptions:
- Safety constraints:
- Related evals:
- Related roadmap milestone:
- Notes:

## 3. Prompt Design Rules

Prefer prompts that are:

- explicit about task and output shape
- grounded in available context
- separated from volatile data
- easy to test against examples
- easy to update without hidden coupling

Avoid:

- giant monolithic prompts that do multiple jobs
- undocumented prompt dependencies
- silent schema drift
- prompts whose success depends on hidden tribal knowledge

## 4. Versioning Guidance

If prompt behaviour changes in a meaningful way, record:

- what changed
- why it changed
- what eval or review should be rerun
- whether downstream output expectations changed

When an asset becomes obsolete, mark it as `deprecated` instead of silently removing its existence from project memory if downstream systems may still reference it.

## 5. Related Assets

Prompt behaviour may depend on more than prompt text.

Track related assets such as:

- JSON schemas
- formatting examples
- brand/style rules
- allowed tool lists
- retrieval source lists
- output examples
