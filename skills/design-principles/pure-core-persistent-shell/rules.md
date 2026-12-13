---
type: lookup-reference
title: Pure Core, Persistent Shell rules
description: "Every rule of Pure Core, Persistent Shell, one statement each, with its stable key."
---

# Pure Core, Persistent Shell — rules

## Rules
- `pure-core-persistent-shell.core-writes-nothing`: A pure core writes nothing and dispatches nothing.
- `pure-core-persistent-shell.core-reads-nothing`: A pure core reads nothing it was not given as an argument.
- `pure-core-persistent-shell.core-takes-and-returns-data`: A pure core’s parameters and results are plain data classes, never persistence models.
- `pure-core-persistent-shell.core-survives-json`: The whole input of a core can be serialised to JSON and gives the same result when read back.
- `pure-core-persistent-shell.core-runs-twice-cleanly`: Running a core twice in a row has no consequence and gives the same result.
- `pure-core-persistent-shell.no-row-numbers-as-references`: A core’s input and output refer to things by authored key or opaque handle, never by row number.
- `pure-core-persistent-shell.resolving-shell-reads-only`: The shell that gathers a core’s input only reads.
- `pure-core-persistent-shell.persistence-is-callers-policy`: Whether a core’s result is stored is decided by the caller’s policy, never by the core.
- `pure-core-persistent-shell.impurity-documented`: Every accepted impurity is documented with its reason, the consequence for callers and what would remove it.
- `pure-core-persistent-shell.no-contrived-core`: No core is extracted from plain create-read-update-delete glue merely to make something testable.
- `pure-core-persistent-shell.temporal-workflows-not-forced`: A workflow that is state advancing over time is not forced into a pure core.

## Retired

None yet.
