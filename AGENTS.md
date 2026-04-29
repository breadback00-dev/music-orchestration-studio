# AGENTS.md

## Purpose

This repo defines and builds Music Orchestration Studio, a post-DAW product where the user stays the author while specialist agents explore parallel musical directions around a song.

## Current Phase

- Product-definition and project setup
- Stack is not fixed yet
- Prefer documentation and planning work over premature scaffolding

## Working Rules

- Read the relevant docs before proposing changes.
- Keep the root instruction layer short; move detail into `docs/`.
- Prefer small, reviewable changes over broad rewrites.
- Do not invent a stack until the repo has a clear implementation target.
- Treat the user as the final decision-maker on product direction.

## Required Docs

Check these before substantial work:

- `docs/manual/project_manual.md`
- `docs/key_facts.md`
- `docs/v1_brief.md`
- `docs/open_questions.md`
- `docs/specs/product-spec.md`

Update these when appropriate:

- `docs/decisions.md` for meaningful decisions
- `docs/bugs.md` for real defects or root causes
- `docs/key_facts.md` for stable project truths

## Structure

- `docs/manual/`: repo guide and operating context
- `docs/specs/`: product specs
- `docs/prompts/`: strategic prompts
- `docs/research/`: explorations and externalized thinking

## Execution Standard

For non-trivial tasks:

1. restate the goal
2. make a short plan
3. implement in small steps
4. verify output
5. update docs if the change affects project truth

## Constraints

- Avoid adding heavy tools or frameworks without a clear reason.
- Avoid long always-on instruction files.
- Keep naming and folder structure explicit and stable.
- Preserve source material; reorganize it rather than deleting it.
- Prefer the canonical spec over older exploratory variants.

## Commands

No build commands yet. Add them once the stack is chosen.
