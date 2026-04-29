# Open Questions

## Product Form

- Is v1 primarily language-first, audio-first, or hybrid?
- Should the first shipped experience be a prototype workspace or a functional product slice?
- Is the best initial wedge post-DAW planning, session orchestration, or branch comparison?

## Core Object Model

- What is the true primary object in v1: session, workstream, branch, or canonical song state?
- What needs to persist across turns and rooms as shared memory? **Provisional answer**: dual-layer model — SUMMARY (compact canonical state, always passed) + LOG (decision history, selectively passed). See `docs/implementation-notes.md` section 1.
- What exactly counts as a merge in v1: concept acceptance, plan acceptance, or media-level change? **Provisional answer**: three merge types — full promote (canonical), concept merge (adopt idea not output), park (save without promoting). Media-level changes are out of MVP scope.

## User Input

- What minimum input is required to start a useful session?
- Does v1 need file upload support immediately?
- How much musical structure must the user provide versus infer through prompting?

## Agent Behavior

- Which 2-3 agent roles are essential for the first release? **Provisional answer**: Direction, Contrast, Arrangement. See spec section 9.5.
- Should agents return prose, structured options, ranked branches, or action plans? **Provisional answer**: structured cards with a brief rationale — not prose, not essays. Ranked by Critic pass score.
- How much autonomy should a room have before user review is required? **Provisional answer**: rooms run fully autonomously until `ready` state. No intermediate check-ins in MVP. The Karpathy loop is internal — the producer sees only the converged output.
- Should agents use a spine prompt with pushback instruction? **Answer**: yes, required. See `docs/implementation-notes.md` section 3.
- Should generation and evaluation be separate passes? **Answer**: yes, Writer → Critic pattern. See `docs/implementation-notes.md` section 4.

## Build Strategy

- What stack best matches the first implementation target?
- Do we validate the concept first with a prototype or with a real orchestration backend?
- What is the cheapest path to learning without locking in the wrong product model?
