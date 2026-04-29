# Key Facts

- Working title: Music Orchestration Studio.
- Core thesis: the product is about agentic music orchestration inside a shared session, not generic AI music generation.
- The user remains the author, editor, and final decision-maker.
- The system should support a main user workbench plus parallel specialist rooms or workstreams.
- Accepted outcomes become canonical only through explicit user review and promotion.
- The repo is currently in product-definition mode, not implementation mode.
- Canonical product spec: `docs/specs/product-spec.md`.
- The first build-phase decisions should be driven by `docs/v1_brief.md`, not by broad exploratory research notes.
- Session memory uses a dual-layer model: SUMMARY (canonical state, always passed, ~600 tokens max) + LOG (decision history, selective).
- All room agents require a spine prompt with an explicit instruction to push back on weak or predictable ideas.
- Room agents run Writer → Critic internally. The producer never sees intermediate drafts.
- 60% context window is the hard ceiling for room agents. The orchestration layer enforces this.
- Direction and Contrast rooms use Karpathy autoresearch loops (max 3 iterations, score threshold 14/25).
- LightRAG is the target architecture for cross-session taste memory (V2+). MVP uses flat LOG.
- Primary DAW handoff: Ableton Live export with markers, alternatives track group, and notes track.
- Three prototypes exist for design comparison: prototype-1 (warm, 6-nav), prototype-2 (warm, bench-centered), prototype-3 (dark, canonical-pane + room-strip). Prototype-3 is the reference design direction.
- Implementation architecture reference: `docs/implementation-notes.md`.
