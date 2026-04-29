# Prototype Brief

## Purpose

Build a clickable prototype that proves the product shape of Music Orchestration Studio before committing to a full application stack.

## Prototype Goal

Show that a producer can:

- start from a canonical song direction
- open specialist rooms around bounded questions
- compare branches and recommendations
- promote selected outcomes back into the main session

## What This Prototype Must Prove

- The main bench + room model is understandable.
- Parallel exploration feels more useful than a single chat thread.
- Branches and promotion feel like creative control, not complexity.
- The interface feels like a studio workflow, not a generic assistant app.

## Prototype Scope

- One session shown with realistic sample content
- Main bench view
- Room rail showing multiple active rooms
- Room detail view
- Branch comparison view
- Promotion action back into canonical song state
- Session memory / context panel

## Non-Goals

- Real backend persistence
- Real audio processing
- Real LLM orchestration
- Authentication
- Database design
- Production-grade responsiveness beyond a solid prototype standard

## Core Screens

1. Session overview / main bench
2. Room detail
3. Review queue / branch comparison

## Required Interactions

1. Select a room from the rail.
2. Open a branch from a room.
3. Compare branch options.
4. Promote a branch outcome.
5. See the canonical session update after promotion.

## Sample Narrative

The user has the seed of a dark, sample-led track and wants help deciding where it should go next.

Active rooms:

- Direction room
- Contrast room
- Arrangement room

The prototype should show one branch being promoted into the canonical song state so the value of the system is immediately visible.
