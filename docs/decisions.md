# Decisions

## 2026-03-30

- Established a documentation-first repository structure before choosing a build stack.
- Adopted a lean Codex setup: short `AGENTS.md`, separate manual layer, and categorized docs.
- Deferred toolchain and framework setup until the first implementation target is defined.
- Promoted `docs/specs/product-spec.md` as the canonical product spec.
- Added `docs/v1_brief.md` and `docs/open_questions.md` to separate scoped execution from unresolved strategy.
- Standardized filenames toward lowercase kebab-case for easier linking and maintenance.
- Adopted dual-memory session model: SUMMARY (compact canonical state, always passed to agents) + LOG (decision history, selectively passed). This is the core data architecture for session persistence.
- Formalized Writer → Critic as the mandatory internal pattern for all room agents. Generation and evaluation must run as separate passes.
- Set 60% context window as the hard budget ceiling for room agents. The orchestration layer enforces this, not agents.
- Adopted Karpathy autoresearch loops for Direction and Contrast rooms: agents iterate with self-scoring until output quality converges above threshold (14/25).
- Required spine prompt with explicit pushback instruction for all room agents. Agents that only validate are a liability.
- Identified LightRAG (graph-based retrieval) as the target implementation for long-term taste memory. V1 uses flat LOG; migration path is preserved in data model design.
- Defined Ableton Live export as the primary DAW handoff format: canonical song → arrangement, promoted branches → alternatives track group, arc sections → markers.
- Created `docs/implementation-notes.md` as the architectural reference for build phase.
