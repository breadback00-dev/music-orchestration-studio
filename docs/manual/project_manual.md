# Project Manual

## Project Definition

Music Orchestration Studio is a post-DAW creative workspace centered on:

- a canonical song state
- a main user workbench
- parallel specialist rooms or workstreams
- explicit review, branching, and merge decisions

The system is not meant to replace authorship or generate finished songs on command.

## Repository Intent

This repo should separate:

- source-of-truth product thinking
- prompt assets used to pressure-test the concept
- research and session outputs
- durable project facts and decisions

## Recommended Workflow

1. Read the relevant spec and key facts.
2. Clarify the immediate objective.
3. Plan before changing multiple files.
4. Keep outputs small and named clearly.
5. Promote only durable conclusions into `docs/key_facts.md` or `docs/decisions.md`.

## Source Hierarchy

When documents disagree, prefer:

1. `docs/specs/product-spec.md`
2. `docs/v1_brief.md`
3. durable facts in `docs/key_facts.md`
4. newer manual notes and decisions
5. prompts and exploratory session outputs

## Notes For Future Build Phase

- Add stack-specific commands only after the first implementation decision.
- Keep automation minimal but strict: format, lint, test, build.
- Add CI and pre-commit only when there is executable code to validate.
