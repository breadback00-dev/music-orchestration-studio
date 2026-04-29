# Product Spec: Music Orchestration Studio

> Status: superseded by `product-spec.md` as the canonical product spec.
> Keep this file as supporting source material and idea history.

## Working Title
**Music Orchestration Studio**

Alternative framing:
- **Agentic Studio for Song Development**
- **Session OS for Music Creation**
- **A virtual studio where specialist agents help shape a song**

---

## 1. Product Summary

Music Orchestration Studio is a language-first creative workspace where musicians and producers can **spawn specialist agents into a session** to help develop a song from different angles.

The product is designed to feel like a real studio environment where different people come into the room to contribute specific expertise: arrangement, lyrics, genre framing, trend awareness, contrast, sound palette, hooks, harmony, and more.

The user remains the author, taste-maker, and final decision-maker. The system does not try to replace the producer or generate a finished song on command. Instead, it helps the user **orchestrate creative exploration** by sending agents to investigate what the music could become.

Core idea:
> The producer is not asking AI to make the song.
> The producer is directing a set of specialist collaborators around the song.

---

## 2. Vision

Turn music-making from a mostly solitary, linear process into a **directed studio session** where specialist agents can be called in as needed to help the user explore, challenge, refine, and develop a track.

The product should feel like:
- bringing the right people into the room
- asking better creative questions
- getting multiple strong perspectives
- staying in control of authorship
- shaping the song through guidance, not surrendering it

The product should not feel like:
- a text-to-song generator
- a generic AI chatbot
- a DAW replacement
- a tool for lazy music creation
- a novelty agent playground

---

## 3. Problem

Many producers begin with strong fragments:
- a sample
- a loop
- a texture
- a drum idea
- a vocal idea
- a melodic phrase

But they get stuck on questions like:
- What could this become?
- What genre does this suggest?
- What is the obvious move here?
- What would be a more original move?
- What is trending in this area?
- How do I go in the opposite direction?
- What arrangement path makes sense?
- What sonic world should surround this?
- What kind of lyrics or topline belong with this?

Existing tools solve adjacent problems:
- DAWs help execute production
- sample managers help find sounds
- AI generators create songs from prompts
- music assistants offer general help

But there is no clear product centered on **sending specialist agents to investigate and orchestrate the future of a song** using the user’s own material and intent.

---

## 4. Product Thesis

The strongest new category is not “AI music generation.”
It is **agentic music orchestration**.

This means:
- the user starts with a musical seed
- the user sends that seed to one or more specialist agents
- each agent contributes from a different angle
- the system preserves shared session context
- the user compares outputs and chooses what matters
- the chosen direction becomes the basis for further work

The product’s job is to improve the user’s **creative decision quality**, not just increase output quantity.

---

## 5. Design Principles

### 5.1 The user is the author
All agents are assistants, collaborators, challengers, or interpreters. None of them replace authorship.

### 5.2 Agents answer different questions
Agents must have clearly differentiated roles. They should not all behave like the same chatbot with different names.

### 5.3 Specialists are spawned when needed
The system should feel like calling the right contributor into the session at the right time.

### 5.4 Shared context matters
All spawned agents should be aware of the relevant session context, including:
- source material
- previous decisions
- selected references
- prior agent outputs
- preferred direction
- protected elements

### 5.5 Direction over generation
The product should prioritize:
- options
- insight
- contrast
- framing
- pathways
- critiques
- arrangement logic

Above:
- one-click finished output

### 5.6 Keep outputs actionable
Agent responses should lead to next moves, not just abstract commentary.

### 5.7 The system should help challenge obvious choices
The product should be especially good at helping the user avoid cliché, overfamiliarity, and trend-chasing by default.

### 5.8 The studio metaphor should stay grounded
The experience should feel like useful collaborators in a session, not gimmicky AI characters.

---

## 6. Target User

### Primary user
Sample-based musicians, producers, and songwriters who often begin with fragments and want help developing them without giving up control.

### Typical characteristics
- works in a DAW already
- has unfinished loops, ideas, and rough sketches
- values taste and originality
- wants perspective, not replacement
- is curious about strategy, direction, and contrast
- may work across genres
- wants to move faster without becoming generic

### Secondary user
Writers and producers who want help with:
- lyrics
- topline direction
- hook shaping
- sonic identity
- market/trend context
- anti-trend strategy

---

## 7. Core Use Cases

1. **Idea expansion**
   - “Here is a sample. Give me ideas for what this could become.”

2. **Genre framing**
   - “What genre or lane does this suggest?”

3. **Trend awareness**
   - “What sound is trending here right now?”

4. **Contrast / anti-trend direction**
   - “I want to go in the opposite direction.”

5. **Arrangement pathfinding**
   - “How should this develop into a full song?”

6. **Sound world building**
   - “What palette belongs around this?”

7. **Lyrics / topline support**
   - “What lyrical angle belongs with this emotional tone?”

8. **Session critique**
   - “What feels obvious, weak, too busy, or too safe here?”

9. **Taste filtering**
   - “Which of these options feels most like me?”

10. **Collaborative chaining**
   - send one agent’s output into another agent’s perspective

---

## 8. Product Model

The product consists of:

### 8.1 Session Workspace
The central environment where the song, sample, idea, and conversation live.

The session stores:
- uploaded audio
- text notes
- references
- active direction
- agent outputs
- chosen branches
- user decisions

### 8.2 Orchestrator Layer
A core orchestration engine that:
- tracks context
- manages shared memory
- routes user requests
- spawns specialists
- connects outputs between agents
- keeps a record of decisions

### 8.3 Spawnable Specialist Agents
The user can bring in specialist agents when needed.

### 8.4 Direction Tree
A visual or structured record of possible routes the song could take.
This lets users compare ideas rather than losing them in a linear chat log.

---

## 9. Agent System

## 9.1 Core Architecture
Agents are not permanent bots that all sit on screen at once.
They are roles that can be instantiated into a session based on need.

Every agent has:
- a purpose
- a specific question domain
- access to relevant session context
- a style of output
- rules about what it should and should not do

## 9.2 Initial Agent Types

### Idea Agent
**Role:** Explore what the seed could become.

**Best questions:**
- What could this become?
- Give me 10 directions.
- How could this evolve without losing its essence?

**Input:**
- audio seed
- user notes
- mood words
- references

**Output:**
- direction cards
- development ideas
- possible identities for the track

**Success condition:**
The user feels the space of possibilities has widened meaningfully.

---

### Genre Agent
**Role:** Interpret what genres, scenes, or lanes the material suggests.

**Best questions:**
- What genre does this suggest?
- What is the obvious lane?
- What crossover lanes make sense?

**Input:**
- audio
- tempo/groove
- references
- current direction

**Output:**
- ranked genre fits
- rationale
- crossover opportunities
- obvious vs less obvious routes

**Success condition:**
The user gets useful framing without feeling boxed in.

---

### Trend Agent
**Role:** Identify what is culturally or commercially active around a lane.

**Best questions:**
- What sound is trending here?
- What is saturated?
- What is emerging?

**Input:**
- genre context
- reference artists
- time/market context

**Output:**
- trend summary
- saturated patterns
- rising patterns
- strategic observations

**Success condition:**
The user understands the current landscape and can place their choice in context.

---

### Contrast Agent
**Role:** Push against the expected move.

**Best questions:**
- What would everyone else do?
- What is the opposite move?
- How do I avoid cliché here?

**Input:**
- trend output
- genre framing
- source material

**Output:**
- anti-trend directions
- tension between expected and unexpected
- more original routes

**Success condition:**
The user discovers a stronger, less obvious direction that still fits the material.

---

### Arrangement Agent
**Role:** Turn chosen direction into song development paths.

**Best questions:**
- How should this evolve?
- Give me 3 arrangement paths.
- How does this become a full track?

**Input:**
- chosen direction
- source material
- energy goals
- protected elements

**Output:**
- section maps
- development arcs
- arrangement options
- transition logic

**Success condition:**
The user can move from idea-space into structure-space.

---

### Lyrics Agent
**Role:** Help with lyrical direction, concept, themes, and language.

**Best questions:**
- What lyrical angle suits this track?
- What themes belong here?
- Give me 5 lyric concepts.
- What would make this less generic lyrically?

**Input:**
- mood
- song concept
- references
- current direction
- optional existing lyric fragments

**Output:**
- lyrical themes
- hook concepts
- phrase options
- tone guidance

**Success condition:**
The user gets meaningful lyrical direction that matches the music.

---

### Sound Palette Agent
**Role:** Suggest what sonic world belongs around the idea.

**Best questions:**
- What sound palette belongs here?
- What drums or textures make sense?
- How do I make this feel more underground, emotional, raw, or timeless?

**Input:**
- audio seed
- direction
- genre and contrast context
- optional sample library context

**Output:**
- palette suggestions
- texture recommendations
- instrument family suggestions
- sample search prompts

**Success condition:**
The user knows what kind of sonic world should surround the seed.

---

### Taste Agent
**Role:** Filter and prioritize options according to the user’s evolving taste.

**Best questions:**
- Which of these feels most like me?
- Which option is strongest for my style?
- Which is bold without becoming fake?

**Input:**
- user selections over time
- saved references
- prior accepted/rejected outputs

**Output:**
- ranked options
- fit-to-taste guidance
- warnings when an option feels off-brand for the user

**Success condition:**
The product becomes more personalized and less generic over time.

---

## 10. Spawn Model

The system must support **spawn-on-demand** specialists.

### User actions
- “Bring in a lyrics agent.”
- “Spawn an arrangement specialist.”
- “I need someone to challenge this direction.”
- “Get me a genre read on this sample.”

### Requirements
- spawned agents inherit session context automatically
- the user can remove an agent from the active session view
- the session keeps a record of what each agent contributed
- agents can be re-spawned later with continuity

### Why this matters
This supports the studio metaphor:
- different people come into the room when needed
- not every contributor is present all the time
- the producer decides who gets involved

---

## 11. User Experience

## 11.1 Primary interaction model
The product is **language-first**.

The user can:
- type
- speak
- later message from phone or another device

All input should be normalized into structured creative requests.

Example:
> “Here is a sample. What genre does this suggest, and what would be the opposite direction of what is trending there?”

This becomes:
- source: uploaded sample
- route: Genre Agent -> Trend Agent -> Contrast Agent
- objective: identify strongest anti-trend direction

## 11.2 Session flow
1. Upload sample / loop / idea
2. Create a session around it
3. Spawn an agent
4. Ask a specific question
5. Review output
6. Save direction or branch from output
7. Spawn another agent based on chosen branch
8. Build the song’s direction tree over time

## 11.3 Output format
Agent outputs should be compact and structured.

Preferred output forms:
- direction cards
- ranked options
- short rationale
- next-step prompts
- branch suggestions
- comparison views

Avoid:
- overly long essays
- generic motivational text
- dense walls of theory

---

## 12. Direction Tree

The system should preserve a visible record of:
- source material
- key questions asked
- agents used
- options returned
- direction chosen
- alternative routes left open

This becomes a **direction tree** or **session map**.

Why it matters:
- helps users compare ideas
- prevents good paths from getting lost
- supports non-linear exploration
- makes the process feel like orchestration, not random prompting

---

## 13. Scope of the MVP

### MVP goal
Prove that producers want to send specialist agents to investigate and orchestrate a song idea.

### Core MVP user
Sample-based producer with unfinished ideas who wants help deciding direction.

### Core MVP object
A single uploaded sample or loop.

### MVP product form
Desktop workspace.

### MVP agent set
1. Idea Agent
2. Genre Agent
3. Contrast Agent
4. Arrangement Agent
5. Lyrics Agent (optional in MVP+, not mandatory for first release)

### MVP interaction
- upload a sample
- send it to Idea Agent
- send result to Genre Agent
- ask Contrast Agent for the opposite of the obvious move
- ask Arrangement Agent to map the strongest route into a track structure

### MVP outputs
- idea cards
- genre framing
- anti-trend direction cards
- arrangement maps
- saved branch choices

### What MVP does not need yet
- full DAW integration
- audio editing
- autonomous song completion
- deep sample-library indexing
- advanced real-time collaboration
- complex personalities for agents

---

## 14. Future Scope

Possible future specialists:
- Hook Agent
- Harmony Agent
- Drum Agent
- Vocal Production Agent
- Mix-Prep Agent
- Critique Agent
- Simplicity Agent
- A&R Strategy Agent
- Visual World Agent
- Release Strategy Agent

Possible future capabilities:
- direct DAW handoff
- branch export into DAW markers or clips
- phone-based session messaging
- deeper user taste modeling
- project memory across songs
- linked lyric and arrangement workflows
- optional agent recommendations based on session state

---

## 15. Product Boundaries

The product should not:
- auto-finish songs by default
- encourage passive music creation
- hide reasoning completely
- overwrite the producer’s role
- become a novelty character platform
- overpromise on being a full production environment at launch

The product should:
- help the user ask better questions
- show multiple useful routes
- improve decisions
- increase momentum
- support originality
- respect authorship

---

## 16. Technical Architecture (High Level)

### Core layers
1. **Session model**
   - stores project context, assets, references, outputs, decisions

2. **Orchestration engine**
   - routes requests
   - spawns agents
   - manages shared memory
   - chains outputs

3. **Agent layer**
   - specialist prompts / tools / behaviors
   - controlled output formats

4. **Memory layer**
   - session memory
   - user preference memory
   - branch memory

5. **UI layer**
   - workspace
   - session timeline / tree
   - agent panels
   - card-based outputs

### Later layers
- trend data integration
- DAW connection
- cross-device messaging
- user taste model
- sample library awareness

---

## 17. Success Metrics

### Early success metrics
- number of sessions created
- number of agent requests per session
- number of chained agent flows per session
- number of saved directions / branches
- repeat use across multiple projects

### Qualitative success signals
- users say it helps them get unstuck
- users use multiple agents in sequence
- users describe it as “like having people in the room”
- users feel more creative, not replaced
- users export chosen directions into real songs

---

## 18. Risks

### 18.1 Too abstract
If outputs are too conceptual, users will not know what to do next.

### 18.2 Too generic
If agents all sound the same, the system loses value.

### 18.3 Too complicated
If the agent model feels bloated, users will not understand who to call or why.

### 18.4 Too autonomous
If the product acts like it wants to replace the musician, the core audience will reject it.

### 18.5 Weak continuity
If spawned agents do not share memory well, the system will feel fragmented.

---

## 19. Defensibility

The moat comes from combining:
- session memory
- taste memory
- reusable direction trees
- specialist orchestration workflows
- accumulated user preferences
- trend and anti-trend intelligence
- deep understanding of how the user chooses directions

The strongest long-term asset is not the base model.
It is the product’s understanding of:
- how songs are explored
- how users sequence specialist input
- what kind of directions they repeatedly choose
- how their taste differs from the obvious move

---

## 20. Positioning

### Core positioning
**A virtual music studio where you can bring in specialist agents to help shape a song.**

### Alternate positioning lines
- **Send agents to investigate what your song could become.**
- **Orchestrate your music by calling in the right creative specialists.**
- **Not an AI song generator — a studio of agents that help you develop your ideas.**
- **Bring the right collaborators into the room, exactly when the song needs them.**

---

## 21. Open Questions

1. Should the product begin as pure ideation/orchestration, or include lightweight audio branch generation early?
2. Should Lyrics Agent be in MVP or phase 2?
3. Should agents be mostly utilitarian, or have subtle role identities?
4. How should trend intelligence be sourced and updated?
5. When should DAW integration begin?
6. How much of the direction tree should be visual vs chat-native?
7. How explicit should the product be about anti-trend strategy?
8. Should the system proactively suggest spawning a specialist?

---

## 22. Final Product Statement

Music Orchestration Studio is a language-first creative workspace that lets musicians and producers spawn specialist agents into a shared session to help explore, challenge, and develop a song from multiple angles. Instead of asking AI to make the song, the user orchestrates a studio of collaborators around the music, keeps control of authorship, and uses the best ideas to move the track forward.
