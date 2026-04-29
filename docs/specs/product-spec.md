# Product Spec: Music Orchestration Studio

## Working Title
**Music Orchestration Studio**

Alternate internal framings:
- Parallel Song Development
- Post-DAW Session Workspace
- Main Bench + Rooms

---

## 1. Product Summary

Music Orchestration Studio is a music creation environment where the producer works directly on a song in a **main bench** while opening **parallel specialist rooms** that explore bounded musical questions around the same session.

The product is not designed to make songs for the user.
It is designed to help the user:

- explore multiple credible directions in parallel
- preserve authorship
- compare possible futures of a track
- review and merge strong ideas into a canonical song
- avoid losing good ideas through destructive iteration

The system should feel like a studio with a main control room and specialist side rooms.
The producer remains the author, editor, and final decision-maker.

---

## 2. Product Thesis

The strongest new category is not “AI music generation.”
It is **agentic music orchestration inside a shared session**.

The core behavior is:

1. the user starts with a musical seed
2. the user works on it directly in the main bench
3. the user opens one or more bounded rooms around specific questions
4. specialist agents explore those questions in parallel
5. the user reviews, branches, rejects, or promotes the outputs
6. selected outcomes become part of the canonical song

The product’s job is to improve **creative decision quality** and **forward momentum**, not simply output more music.

---

## 3. Category Definition

This product is a **post-DAW session workspace**.

It is post-DAW in the sense that it does not treat:

- tracks
- clips
- browser search
- one linear timeline

as the only or primary model of creation.

Instead, the primary objects are:

- session
- canonical song
- main bench
- room / workstream
- branch
- merge decision
- session memory

The arrangement surface still matters, but it becomes the place where accepted decisions are committed, not the only place where ideas can exist.

---

## 4. Product Principles

### 4.1 The user is the author
The user remains the creative authority at all times.
Nothing becomes canonical without explicit user approval.

### 4.2 The main bench is real
The main bench must feel like meaningful music work, not a placeholder between AI actions.

### 4.3 Rooms are bounded
Every room must have a clear scope, objective, and output type.
Rooms are not vague brainstorming containers.

### 4.4 Parallelism is essential
The product should create value because the user can keep working while side rooms run in parallel.

### 4.5 Branching replaces destructive iteration
The product should preserve alternate directions as branches instead of forcing users into duplicate files and fragile recall.

### 4.6 Outputs must be actionable
Rooms should produce outputs that lead to a clear next move, not essays or generic commentary.

### 4.7 Context is shared
Rooms must inherit the relevant session context automatically.
The system should not feel stateless or fragmented.

### 4.8 The product must not feel like a chatbot
Chat may exist as one interaction mode, but the core UX objects are benches, rooms, branches, review queues, and merge actions.

### 4.9 Originality matters
The system should help the producer avoid obvious, generic, overfamiliar moves.

### 4.10 MVP discipline matters
The first version should prove a new behavior, not attempt to replace the full DAW stack.

---

## 5. Target User

### Primary user
Sample-based producers, songwriters, and artist-producers who begin with fragments and often get stuck on direction.

### Typical characteristics
- already uses a DAW
- starts with loops, samples, sketches, or rough sections
- values taste and originality
- wants help exploring without giving up control
- often has unfinished projects
- is open to AI assistance but not passive generation

### Jobs to be done
- help me figure out what this should become
- help me avoid the obvious move
- help me turn a fragment into a track direction
- help me keep momentum without losing authorship
- help me preserve good alternate paths

---

## 6. Core Problem

Current music tools are strong at execution, but weak at directed exploration.

Producers often have:
- a sample
- a loop
- a beat
- a vocal idea
- a rough section

But they get stuck on:
- what lane this belongs to
- what the stronger direction is
- how to avoid cliché
- how the track should develop
- which path is most distinctive

Current tools do adjacent things:
- DAWs help build and edit
- sample tools help search
- generative AI tools output songs
- assistants answer questions

But there is no clear product built around:
**working on a track while parallel specialist rooms explore other futures of that track inside the same session.**

---

## 7. Core Product Model

## 7.1 Session
The session is the top-level object.
It contains:

- source material
- canonical song state
- main bench state
- active and archived rooms
- branches
- accepted and rejected outputs
- session memory
- user notes and references

## 7.2 Canonical Song
The canonical song is the currently accepted version of the track.

It is:
- the song state the user considers “real”
- the version rooms reference unless explicitly forked
- the destination for promoted outputs

## 7.3 Main Bench
The main bench is the user’s direct workspace.

It supports:
- playback
- rough editing
- loop shaping
- section-level development
- commit decisions
- review and merge actions

The main bench must always remain usable while rooms run.

## 7.4 Room / Workstream
A room is a bounded line of inquiry attached to the session.

Each room has:
- name
- objective
- scope
- inputs
- constraints
- assigned specialist role
- outputs
- status

Examples:
- Direction Room
- Contrast Room
- Arrangement Room
- Sound Palette Room

## 7.5 Branch
A branch is a candidate path produced inside a room.

Branches may represent:
- a direction
- an arrangement path
- a sonic approach
- a lyric concept
- a contrast route

Branches can be:
- promoted
- partially merged
- saved for later
- chained into another room
- rejected

## 7.6 Session Memory

Session memory uses a dual-memory model with two distinct layers:

### SUMMARY — Canonical State
The SUMMARY layer holds the current agreed truth of the session.
It is compact, authoritative, and always passed to every room.

Contents:
- session title and intent
- seed description (bpm, key, character, source)
- canonical arc (sections with status, energy level, function)
- direction statement (one or two sentences, the current locked direction)
- protected elements (cannot be changed without explicit override)
- last promoted decision

The SUMMARY is updated only on explicit user promotion actions.
It is never updated by an agent working alone.

### LOG — Decision History
The LOG layer holds the full decision trail.
It grows over time and is not always passed to rooms.

Contents:
- every promotion decision with timestamp and rationale
- every rejected branch with reason
- every room that was opened, and its objective
- notes the producer added
- chains between rooms

The LOG is used when:
- the producer reviews session memory
- a room needs to know what was already tried
- the system needs to avoid suggesting something already rejected

This architecture keeps agent context clean (SUMMARY is small) while preserving the full history (LOG is comprehensive).

This makes the system feel cumulative rather than stateless.

---

## 8. Core User Experience

## 8.1 Primary interaction model
The UX centers on:

- main bench
- room rail
- review queue
- branch list or session map
- context panel

The user should always be able to answer:
- what is the current song state?
- what rooms are active?
- what is waiting for review?
- what branches are open?
- what has already been decided?

## 8.2 Core loop

1. Start a session from a musical seed
2. Work on the seed in the main bench
3. Open one or more rooms
4. Let rooms run while continuing manual work
5. Review outputs
6. Promote, branch, reject, or chain outputs
7. Continue building the canonical song

## 8.3 Mental model
The best mental model is:
**main control room + specialist side rooms**

The user is not “leaving the song” when using rooms.
The user is sending bounded work off while staying in charge of the record.

---

## 9. MVP Scope

## 9.1 MVP goal
Prove that producers want to keep working manually while parallel specialist rooms explore alternate directions around the same fragment.

## 9.2 MVP user
Sample-based producer with unfinished ideas who wants help deciding direction.

## 9.3 MVP input
One seed:
- sample
- loop
- rough 8-16 bar section

## 9.4 MVP core objects
- session
- canonical song
- main bench
- room
- branch
- review queue

## 9.5 MVP agent roles
Only three roles in v1:

### Direction Agent
Question:
What could this become?

Returns:
- 4-6 direction cards
- short rationale
- what to emphasize
- what to remove
- suggested next move

### Contrast Agent
Question:
What is the less obvious but stronger move?

Returns:
- obvious route
- why it is predictable
- stronger opposite route
- how to keep it musical

### Arrangement Agent
Question:
How should this evolve into a track?

Returns:
- 2-3 arrangement paths
- section logic
- reveal / tension notes
- progression guidance

## 9.6 MVP workflow

1. User opens a session with one seed
2. User starts shaping it in the main bench
3. User opens Direction Room and Contrast Room
4. Rooms run in parallel while the user keeps working
5. User reviews outputs and promotes one direction
6. User opens Arrangement Room from the selected direction
7. User reviews arrangement paths
8. User merges one arrangement direction into the canonical song

## 9.7 MVP magical moment
The user keeps working on the fragment while two side rooms explore it, and one branch becomes the breakthrough direction that unlocks the track.

## 9.8 What MVP excludes
- full DAW replacement
- deep mixing and plugin ecosystem
- autonomous full-song generation
- too many agents
- trend intelligence
- mobile-first workflows
- open-ended unlimited room creation
- advanced cross-project taste modeling

---

## 10. Manual Bench Requirements

The main bench in MVP does not need to be a full DAW.
It does need to feel like meaningful authorship.

Required capabilities:
- load and play the seed
- loop regions
- basic section shaping
- lightweight arrangement sketching
- commit a current song state
- audition room outputs in relation to the current state

Non-goals for MVP:
- full piano roll
- complex automation editing
- full mix environment
- full routing matrix

---

## 11. Room Model

Each room must include:

### Header
- room name
- assigned role
- current status
- scope

### Objective
The exact question being explored.

### Scope
What part of the song or problem the room is allowed to touch.

### Inputs
- source material
- canonical song context
- references
- selected prior outputs

### Constraints
Examples:
- keep the groove
- avoid obvious genre cues
- do not change the emotional tone
- preserve the core sample identity

### Output area
Structured cards, ranked options, and branch actions.

### Actions
- promote
- partial merge
- branch
- chain into another room
- rerun with edits
- reject

---

## 12. Branch And Merge Model

This is one of the most important parts of the product.

### Branch types
- saved alternative
- active exploration path
- chained output into a new room

### Merge types

#### Full promote
Make this output the canonical choice for its scope.

#### Partial merge
Take part of the output while leaving the rest behind.

#### Concept merge
Adopt the idea or strategy without taking the output literally.

#### Chain
Send this output into another room for further development.

### Requirements
- no silent merges
- clear indication of what becomes canonical
- preserved branch history
- visible relationship between rooms and resulting branches

---

## 13. Information Architecture

Core surfaces for MVP:

### Main Bench
Primary production surface and canonical song view.

### Room Rail
List of active rooms and statuses.

### Review Queue
Outputs waiting for user action.

### Session Context Panel
Shows:
- session intent
- references
- protected elements
- open branch count

### Branch List / Session Map
Simple initial visualization of saved alternate paths.

In MVP, this can begin as a structured list rather than a complex graph.

---

## 14. Agent Behavior Requirements

Agents must:
- inherit shared session context
- produce differentiated outputs
- respect room scope
- avoid generic filler language
- surface clear differences between options
- explain the logic briefly
- return outputs that lead to a next move

Agents must not:
- overwrite the canonical song
- produce long essay-style responses
- collapse into the same voice or reasoning pattern
- behave like cartoon personalities
- make broad unsupported claims about trends or markets in MVP

### 14.1 Spine Prompt Requirement

Every agent must operate with a spine prompt that prevents sycophantic validation.

The spine prompt establishes:
- the agent's creative role and specialty
- the session context it has been given
- the specific question it must answer
- an explicit instruction to push back if the idea is weak, generic, or directionless

Agents must resist confirming what the producer already thinks.
A Direction agent that agrees with everything the producer says is a liability.
The value is in surfacing what the producer has not considered.

### 14.2 Writer → Critic Pattern

Room outputs follow a two-stage internal process:

**Stage 1 — Generation (Writer)**
The agent generates candidate outputs against the session objective.

**Stage 2 — Evaluation (Critic)**
A separate evaluation pass reviews each output against:
- session intent and protected elements
- uniqueness relative to other candidates
- actionability (does this lead to a clear next move?)
- genre/taste fit
- avoidance of cliché

Only outputs that pass the critic stage are surfaced to the producer.

This pattern exists because generation and evaluation require different thinking modes.
Running both in sequence inside a single agent prompt degrades quality.

### 14.3 Context Budget Rule

Each room agent must stay under 60% of its context window during active exploration.

Reasons:
- quality degrades measurably when context nears capacity
- the remaining 40% provides buffer for iterative refinement
- agents hitting context limits silently produce worse outputs, not errors

The system must manage what each room receives.
A room should not automatically inherit everything in the session.
Context is passed selectively based on the room's scope.

### 14.4 Karpathy Autoresearch Loops

For Direction and Contrast rooms specifically, agents may run iterative self-evaluation loops:

1. generate initial output
2. score output against room objective (self-evaluation)
3. if score below threshold, revise and rescore
4. surface only when convergence is reached

This mimics how a skilled specialist would actually work — not returning a first draft, but iterating until satisfied.

The producer sees the converged output, not the internal iterations.

---

## 15. Success Metrics

### Early behavioral metrics
- sessions created
- percentage of sessions with at least one room opened
- percentage of sessions with two rooms opened
- time spent in main bench while rooms are active
- percentage of sessions with at least one promoted output
- percentage of sessions with at least one saved branch
- repeat sessions per user

### Qualitative signals
- users say it helps them get unstuck
- users describe the rooms as genuinely different and useful
- users keep working while rooms run rather than waiting idly
- users return to open branches later
- users feel more creative, not replaced

---

## 16. Risks

### 16.1 Too abstract
If outputs are conceptually interesting but not musically useful, the product will not stick.

### 16.2 Too chat-like
If the experience feels like a chatbot attached to music, the wedge disappears.

### 16.3 Too broad
If the product tries to replace the DAW too early, it will become confusing and weak.

### 16.4 Not musical enough
If the system understands language better than music, serious users will reject it.

### 16.5 Too much cognitive load
Too many rooms, branches, or states will make the product feel like management overhead.

### 16.6 Generic output quality
Weak agent differentiation or bland recommendations will destroy trust quickly.

### 16.7 Easy feature-copying
If the wedge is only “AI sample help” or “AI ideas,” incumbents can copy it.

---

## 17. Risk Mitigations

For MVP, mitigate risks by:

- keeping outputs structured and compact
- centering the UI on bench, rooms, and merge actions
- limiting visible active rooms to a small number
- focusing on three strong room types only
- making branch and merge first-class
- preserving a strong manual bench
- evaluating output quality with real producer workflows before launch

---

## 18. Out of Scope For V1

- full DAW parity
- advanced MIDI editing
- complete audio generation system
- voice-first workflow as the core mode
- large fixed roster of specialists
- fully visual direction-tree graph
- cross-project recommendation engine
- collaborative multiplayer

---

## 19. Long-Term Vision

Over time, the product can expand into:

- richer session map visualization
- more specialist roles
- stronger audio understanding
- deeper manual editing
- project-to-project taste memory
- direct DAW handoff
- reusable orchestration patterns
- optional proactive room suggestions

The long-term moat is not the model alone.
It is the product’s accumulated understanding of:

- how a user explores songs
- what directions they repeatedly choose
- what they reject as too obvious
- how they sequence rooms and decisions

### 19.1 Taste Memory Architecture

The long-term taste memory layer should be implemented using a graph-based retrieval system (LightRAG or equivalent).

Standard vector similarity retrieval is not sufficient because:
- music taste is relational, not just similar (e.g. "this producer always pushes away from four-on-the-floor unless the key is minor")
- decisions only make sense in context of other decisions
- a flat similarity index cannot represent rejection patterns or conditional preferences

The graph-based approach allows the system to reason about:
- what the producer tends to accept given a certain input type
- what they have repeatedly rejected across projects
- how their taste shifts depending on genre intent
- which combinations of decisions tend to lead to finished tracks

This capability is a meaningful competitive moat.
It cannot be replicated by connecting an LLM to a music database.

### 19.2 DAW Export Model

The product should export to Ableton Live format as its primary handoff mechanism.

The export should be opinionated:
- canonical song becomes the arrangement view
- promoted branches become an alternatives track group
- arc sections become Ableton markers
- rejected branches are not exported (but remain in session memory)
- room outputs that were concept-merged generate a notes track

This makes the handoff feel like a decision-rich session file, not a blank arrangement.

---

## 20. Final Product Statement

Music Orchestration Studio is a session-based music creation environment where producers work directly in a main bench while opening parallel specialist rooms that explore alternate directions around the same track. The system preserves branches, keeps a canonical song state, and lets the user review and promote the best outcomes without giving up authorship. It is not an AI song generator or a chatbot in a DAW. It is a new workflow for parallel song development.
