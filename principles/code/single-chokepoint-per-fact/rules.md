---
type: lookup-reference
title: 'Single Chokepoint per Fact: rules'
description: 'Every rule of single chokepoint per fact as one checkable statement with its stable key.'
---

# Single Chokepoint per Fact — rules

## Rules

- `single-chokepoint-per-fact.one-writer-per-fact`: For each piece of stored data there is exactly one place in the code that creates, changes or deletes it.
- `single-chokepoint-per-fact.manual-and-automatic-share-creation`: Automatic and manual ways of creating the same record go through the same service.
- `single-chokepoint-per-fact.channels-share-processing`: Data that arrives through more than one channel is handed to one shared function that does the processing.
- `single-chokepoint-per-fact.no-borrowed-code-path`: One channel's events never pretend to be another channel's in order to reuse its code path.
- `single-chokepoint-per-fact.matching-values-written-together`: Stored values that must agree are produced by one function, so they cannot be written separately.
- `single-chokepoint-per-fact.no-lifecycle-hook-logic`: Rules about changing data live in the service, never in model lifecycle hooks.
- `single-chokepoint-per-fact.no-direct-writes-at-call-sites`: Only the owning service calls create, save or delete on a stored record.
- `single-chokepoint-per-fact.no-raw-queries-changing-data`: Raw queries never change stored data outside the owning service and its migrations.
- `single-chokepoint-per-fact.chokepoint-built-with-first-caller`: The shared place for creating, changing or deleting data is built with the first caller, not when the second one appears.
- `single-chokepoint-per-fact.channel-work-stays-in-channel`: Only genuinely channel-specific work, such as unpacking a delivery format, stays in a channel.
- `single-chokepoint-per-fact.one-chokepoint-per-fact-not-one-service`: A module is never funneled through one giant service; each piece of data has its own small chokepoint.
- `single-chokepoint-per-fact.bypass-is-explicit`: Using the escape hatch of a guarded record is a visible, named decision.

## Retired

None yet.
