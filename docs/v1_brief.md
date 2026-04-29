# V1 Brief

## Goal

Define the smallest credible first product that proves the core idea of Music Orchestration Studio:

- a user has a main song workspace
- the user can open bounded parallel rooms around the same session
- specialist agents explore different musical directions
- the user reviews and promotes outcomes into a canonical state

## First User

An experienced producer, songwriter, or sample-based musician who already starts songs but regularly gets stuck deciding what the track should become.

## Core Problem

The user has promising musical material but lacks a fast, structured way to explore multiple credible futures for the same track without losing authorship or overwriting good ideas.

## V1 Product Form

A language-first session workspace focused on direction and decision support, not full DAW execution.

V1 should feel closer to:

- a session orchestrator
- a creative decision workspace
- a main bench plus specialist rooms

V1 should not try to be:

- a full DAW replacement
- text-to-song generation
- a broad music copilot for everything

## Core Workflow To Ship First

1. User starts a session with a song seed and a short intent.
2. User works from a main bench view of the canonical song direction.
3. User opens specialist rooms around bounded questions.
4. Agents produce structured options, branches, or recommendations.
5. User compares outputs and promotes selected outcomes into the canonical session state.

## Inputs For V1

- text brief
- song notes
- optional references

Audio-native handling can be deferred unless it becomes essential to the first validation loop.

## Core Objects

- Session
- Canonical song state
- Main bench
- Room or workstream
- Branch
- Merge or promotion decision

## Non-Goals

- full arrangement editing
- audio generation at production quality
- plugin hosting
- real-time DAW synchronization
- autonomous song completion

## Success Criteria

V1 is successful if a target user can:

- explore multiple plausible directions from one song seed
- keep orientation across branches and rooms
- promote outcomes without confusion
- feel more creative momentum without feeling replaced

## Next Decision Trigger

Once this brief is accepted, choose the first implementation target:

- clickable prototype
- product spec refinement layer
- backend session model
- orchestration-first frontend
