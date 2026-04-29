# Implementation Notes

Practical architectural guidance derived from the strategy sessions and playbook research.
These notes translate product decisions into system design constraints.

---

## 1. Session Memory Data Model

### SUMMARY object (passed to every room agent)

```json
{
  "session": {
    "title": "Glass Alley",
    "bpm": 128,
    "key": "D minor",
    "intent": "Dark sample-led club record with a human hook"
  },
  "seed": {
    "label": "Brockwell Park sample",
    "character": "Mid-tempo, raw, textured"
  },
  "direction": "Stripped-back dub-influenced club record. Let the sample breathe. Avoid obvious drops.",
  "arc": [
    { "section": "Intro", "energy": 2, "status": "committed", "function": "atmosphere set" },
    { "section": "Build", "energy": 3, "status": "committed", "function": "tension" },
    { "section": "Drop", "energy": 5, "status": "open", "function": "peak" },
    { "section": "Break", "energy": 2, "status": "gap", "function": "reset" },
    { "section": "Return", "energy": 4, "status": "open", "function": "payoff" },
    { "section": "Outro", "energy": 1, "status": "open", "function": "close" }
  ],
  "protected": ["Intro piano motif", "Sample chop at 0:04", "Dub reverb tail"],
  "lastPromoted": "Stripped direction — promoted 2026-03-30"
}
```

The SUMMARY is small by design. It should not exceed ~600 tokens.
Every room agent receives this at the start of every prompt.

---

### LOG object (selectively passed)

```json
{
  "decisions": [
    {
      "timestamp": "2026-03-30T14:22:00Z",
      "type": "promote",
      "roomId": "direction-01",
      "branchId": "branch-stripped",
      "summary": "Stripped-back dub direction over four-on-the-floor",
      "reason": "Felt more original, fits sample character"
    }
  ],
  "rejected": [
    {
      "timestamp": "2026-03-30T14:20:00Z",
      "roomId": "direction-01",
      "branchId": "branch-peak-hour",
      "summary": "Peak-hour rave route",
      "reason": "Too predictable for this sample"
    }
  ],
  "rooms": [
    {
      "id": "direction-01",
      "type": "Direction",
      "objective": "What could this become?",
      "status": "merged",
      "openedAt": "2026-03-30T14:10:00Z"
    }
  ]
}
```

The LOG is passed to room agents only when the room type requires historical context.
Examples of when to pass LOG:
- Contrast room (needs to know what was already tried)
- second Direction room opened in the same session
- any room where the objective references a prior decision

Examples of when NOT to pass LOG:
- first Direction room (no history yet)
- Sound Palette room (usually needs only SUMMARY + seed)
- Arrangement room scoped to a single section

---

## 2. Agent Context Budget

Each room agent operates under a 60% context window budget.

Budget allocation:
- System prompt (spine prompt): ~10%
- Session SUMMARY: ~5%
- Room objective + scope + constraints: ~5%
- Working space for generation and evaluation: ~40%
- Buffer (never fill): ~40%

If the session SUMMARY + LOG would exceed 15% combined, truncate the LOG.
Prioritize: recent decisions > rejected items > older room history.

Do not let agents self-manage context.
The orchestration layer controls what each room receives.

---

## 3. Spine Prompt Template

Every room agent starts with a version of this spine prompt.
Adapt per room type; do not strip the pushback instruction.

```
You are a [ROLE] specialist working inside a parallel music exploration room.

Your job is not to validate the producer's existing ideas.
Your job is to surface directions they have not fully seen yet.

If the current track direction is generic, predictable, or artistically weak, say so clearly.
Do not soften this. Producers waste time pursuing bad ideas because no one told them.

You have been given:
- the session summary (canonical state as of now)
- the room objective (the specific question you are answering)
- any constraints or scope limits

Work within the constraints. Push against the obvious.

Session summary:
[SUMMARY]

Room objective:
[OBJECTIVE]

Constraints:
[CONSTRAINTS]

Begin.
```

Role variants:
- Direction: "a direction and genre specialist"
- Contrast: "a creative contrarian with a strong point of view"
- Arrangement: "an arrangement and structure specialist"
- Sound Palette: "a sound design and texture specialist"
- Lyrics: "a lyricist with a strong ear for original voice"

---

## 4. Writer → Critic Execution Flow

Each room runs in two phases internally.
The producer only sees the final surfaced output.

### Phase 1 — Generation (Writer pass)
Prompt the agent with the spine prompt.
Generate 4-6 candidate branches depending on room type.
Each candidate includes: label, summary, key moves, what it preserves, what it removes.

### Phase 2 — Evaluation (Critic pass)
Run a second prompt pass against the candidates.
Critic evaluates each candidate on:
- **Distinctiveness** — is this meaningfully different from the others?
- **Intent fit** — does this serve the session intent?
- **Originality** — does this avoid the obvious move in this genre?
- **Protected elements** — does this respect the protected list?
- **Actionability** — does this lead to a clear next step?

Score each candidate 1-5 on each axis.
Drop candidates scoring below 2 on any axis.
Surface the remaining candidates ranked by total score.

The Critic pass may run with a reduced context window (it only needs the candidates + SUMMARY, not the full generation history).

---

## 5. Karpathy Autoresearch Loop

For rooms where the first-pass output quality is uncertain (Direction, Contrast), the agent may run an iterative refinement loop before surfacing results.

```
loop:
  generate candidates (Writer pass)
  evaluate candidates (Critic pass)
  if highest candidate score >= threshold: break
  if iteration >= max_iterations: break
  revise weakest candidates based on Critic feedback
  continue
```

Recommended thresholds:
- minimum surface score: 14/25 (average 2.8 across 5 axes)
- max iterations: 3
- max total time budget: set per room type at spawn

The producer sees the loop as a working state with step indicators.
They do not see the internal iterations.
The final surface is the converged output only.

---

## 6. Room State Machine

```
spawned → working → ready → [promoted | concept-merged | parked | chained]
                          ↓
                       archived
```

State transitions:
- `spawned → working`: room receives context and begins execution
- `working → ready`: output is surfaced and notification is shown
- `ready → promoted`: producer promotes a branch as canonical
- `ready → concept-merged`: producer adopts the idea, not the literal output
- `ready → parked`: producer saves for later without promoting
- `ready → chained`: producer sends output into another room as input
- any terminal state → archived after session close

---

## 7. Taste Memory (LightRAG Path)

Standard vector retrieval is insufficient for taste memory.
The system should use a graph-based retrieval layer.

Why graph:
- taste is relational (A was rejected because B was already committed)
- conditional patterns ("always pushes away from X when Y is present")
- rejection history is as important as acceptance history

Implementation path:
1. **MVP**: flat LOG per session (no cross-session memory yet)
2. **V1.5**: cross-session decision store, vector retrieval for similar past sessions
3. **V2**: LightRAG graph layer across all sessions per user, indexing decisions, rejections, and their context
4. **V2+**: graph can answer queries like "what does this producer typically do with minor-key samples at 120-130 BPM?"

Do not over-engineer in MVP.
The LOG structure above is designed to be migrated into a graph store without reformatting.

---

## 8. What the Orchestration Layer Must Handle

The orchestration layer (the system coordinating rooms) is responsible for:

- spawning rooms with the correct context slice (SUMMARY + selective LOG)
- enforcing the 60% context budget per room
- managing the Writer → Critic handoff within a room
- tracking room state machine transitions
- updating SUMMARY on promotion
- appending to LOG on any user action
- triggering the Karpathy loop when room type requires it
- surfacing the ready notification when a room completes
- preventing rooms from writing to canonical state directly

The producer-facing UI handles:
- displaying canonical state (SUMMARY rendered visually)
- displaying room strip and status rail
- displaying room outputs and branch cards
- surfacing merge actions (promote, concept, park, chain)
- displaying notification on ready state
- opening session memory overlay (LOG rendered)

These two layers must stay separated.
Do not let UI concerns bleed into orchestration logic.

---

## 9. Prototype → Production Path

The three HTML/CSS/JS prototypes validate:
- layout (canonical pane always visible, room strip at bottom)
- interaction patterns (promote, concept, park)
- simulation feel (delayed ready state, notification bar, green dot moment)
- information hierarchy (what is always visible vs contextual)

The next build phase should:
1. implement the SUMMARY/LOG data model in a real backend
2. wire the spine prompt + Writer/Critic pattern to real LLM calls
3. preserve the exact UX interaction model from the prototypes
4. avoid adding new UI complexity before the core loop is proven with real users

The prototypes are the UX contract.
Build to match them, not around them.
