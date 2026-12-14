---
type: lookup-reference
title: 'Single Chokepoint per Fact: enforcement'
description: 'How each rule of single chokepoint per fact can be enforced: what is easy to check mechanically, what needs a reviewer, what is not worth enforcing.'
---

# Single Chokepoint per Fact — enforcement

These are suggestions, never implementations: the shape of a check, in the stacks that have a guide. A project picks what fits and writes its own.

## Easy to check mechanically

- `single-chokepoint-per-fact.no-lifecycle-hook-logic`: a search for lifecycle hooks and observers on stored records.
- `single-chokepoint-per-fact.no-direct-writes-at-call-sites`: writing calls on records outside the owning services fail a dependency check.
- `single-chokepoint-per-fact.no-raw-queries-changing-data`: a search for raw write statements outside services and migrations.

## Needs review

- `single-chokepoint-per-fact.one-writer-per-fact`: a reviewer lists every writer of a fact and finds one implementation of its rules.
- `single-chokepoint-per-fact.manual-and-automatic-share-creation`: a reviewer looks for a handler building a record that a creation service already builds.
- `single-chokepoint-per-fact.channels-share-processing`: a reviewer compares the processing code of each channel.
- `single-chokepoint-per-fact.no-borrowed-code-path`: a reviewer looks for events dressed up as another channel's events.
- `single-chokepoint-per-fact.matching-values-written-together`: a reviewer pairs each set of agreeing values with the one function that writes them.
- `single-chokepoint-per-fact.chokepoint-built-with-first-caller`: a reviewer asks where the first caller's write code lives.
- `single-chokepoint-per-fact.channel-work-stays-in-channel`: a reviewer checks what each channel keeps for itself.
- `single-chokepoint-per-fact.one-chokepoint-per-fact-not-one-service`: a reviewer checks services stay small and named by action.
- `single-chokepoint-per-fact.bypass-is-explicit`: a reviewer checks each use of the escape hatch is deliberate and named.

## Not worth enforcing
