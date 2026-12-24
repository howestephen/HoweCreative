---
status: dormant
author: stephen+claude
activates: at L1 when AI behaviour is introduced
level: L1 (conditional on AI)
updated: 2026-12-24
generated_by: claude/technical-documentation-specialist
generated_at: 2026-10-30T13:57Z
generated_from: conversation
---

# EVALS

- Activate EVALS.md at the first product AI feature from L1.

## 0. Purpose

- Define acceptance cases for product AI behaviour.
- Apply CLAUDE.md to coding-agent behaviour.
- Keep per-run results in evidence reports.

## Required tooling

- Keep the L1 promptfoo settings, `promptfooconfig.yaml` and `evals` script from the kit.
- Run `npm run evals` for applicable AI features.
- Freeze cases.
- Require assertions for evaluated cases.
- Use deterministic assertions first.
- Set an explicit call cap.
- Run one request at a time.
- Default to a local model endpoint.
- Inspect results for every selected case.
- Treat zero cases, provider failure or a quota stop as failed evidence.

## 1. When To Maintain This File

Relevant product AI behaviours include:

- prompt-driven features and model selection
- model-generated text, images, audio, or video
- structured extraction or transformation
- ranking, routing, or tool-choice logic
- retrieval-augmented generation
- agent workflows with multiple steps
- human-in-the-loop review gates

- Record when AI use is only incidental and keep this file short.

## 2. Evaluation Philosophy

Evaluate the completed feature specification's requirements:

- correctness and usefulness
- specified handling of failures
- regression detection
- explicit acceptance criteria

Prefer evaluation that is:

- concrete
- reproducible
- cheap enough to rerun
- tied to real product behaviour

- Use acceptance criteria that can distinguish pass from failure.

## 3. System Areas To Evaluate

- List the product AI behaviours that affect user outcomes.

- Area:
- Why it matters:
- Failure mode to watch:
- How quality is judged:

## 4. Evaluation Layers

- Use the evaluation layers applicable to the feature.

### 4.1 Golden Examples

- Use representative examples with known-good expectations.

Track:

- input
- expected output shape
- minimum acceptable quality
- known edge cases

Good for:

- extraction
- classification
- formatting
- structured JSON output

### 4.2 Rubric Review

- Use a rubric when exact matches cannot capture output quality.

Rubric dimensions may include:

- correctness
- completeness
- tone
- brand alignment
- usefulness
- faithfulness to source
- visual consistency
- safety

For each rubric dimension, define:

- what good looks like
- what unacceptable looks like

### 4.3 Regression Set

- Maintain a small, stable set of real regression examples.
- Rerun the regression set after meaningful prompt, model, retrieval or workflow changes.

Track:

- case name
- why it is included
- what tends to break
- expected acceptance threshold

### 4.4 Workflow Orchestration Checks

For multi-step AI systems, evaluate:

- tool choice
- context assembly
- ordering of steps
- retries and fallback behaviour
- failure visibility

### 4.5 Human Review Gates

Use explicit human review when:

- the consequence of bad output is high
- quality is subjective
- automation cannot yet score the result reliably

State:

- what requires review
- who reviews it
- what approval standard applies

## 5. Core Evaluation Template

- Use one section per meaningful AI behaviour.

### Evaluation: Name

- Status:
- Related roadmap milestone:
- Feature or workflow:
- User-facing impact:
- Primary failure modes:
- Inputs:
- Expected output characteristics:
- Acceptance rule:
- Validation method:
- Automation level: manual / semi-automated / automated
- Related prompts or assets:
- Related model or provider assumptions:
- Notes:

## 6. Canonical Cases

- List the cases to use first.

- Case:
- Purpose:
- Input location:
- Expected signal of success:
- Known failure pattern:

## 7. Operational Quality Signals

- Track operational quality signals once the feature has live usage.

Possible signals:

- completion rate
- edit rate after generation
- human approval rate
- retry rate
- fallback rate
- time-to-useful-output
- user complaint patterns
- moderation or safety incidents

For each signal, track:

- signal name
- why it matters
- where it is observed
- what change would trigger concern
- whether it is leading or lagging

## 8. Change Triggers

Update this file when any of these change:

- canonical prompts
- model choice
- generation workflow
- retrieval source or ranking logic
- output contract
- evaluation rubric
- human review policy

- Explain why an AI behaviour change needs no evaluation update when leaving this file unchanged.

## 9. Reporting Expectations

When an agent changes AI behaviour, the report should say:

- what AI-facing behaviour changed
- which evals or review methods were run
- what was not rerun
- whether expected quality changed
- whether new failure modes were discovered

## How to update

- Add each new behaviour using the §5 evaluation template.
- Add stable regression cases under §6 in its case format.
- Add live signals under §7 in its signal format.
- Apply §8 when an existing feature changes.
