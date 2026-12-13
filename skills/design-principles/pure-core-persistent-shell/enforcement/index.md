---
type: lookup-reference
title: Pure Core, Persistent Shell enforcement
description: "How each rule of Pure Core, Persistent Shell can be checked: mechanically, by review, or not at all."
---

# Pure Core, Persistent Shell — enforcement

These are suggestions, never implementations: each rule is sorted by how it can honestly be checked, and the pages beside this one sketch the shape of a check. Nothing here is run by the principles themselves. A core is a function whose purity can be probed by running it (twice, from JSON, with a query log), so most rules here are tests; what is a core at all is a decision a person makes.

## Easy to check mechanically
- `pure-core-persistent-shell.core-writes-nothing`: a core that uses the database, queue, event, mail, file or clock facilities fails
- `pure-core-persistent-shell.core-reads-nothing`: a core that issues a query, a lazy relation load or a call to a global during a run fails
- `pure-core-persistent-shell.core-takes-and-returns-data`: a core whose signature mentions a model, a connection or a query builder fails
- `pure-core-persistent-shell.core-survives-json`: a core whose result changes after its input is passed through JSON fails
- `pure-core-persistent-shell.core-runs-twice-cleanly`: a core whose second run differs from its first, or leaves a row behind, fails

## Needs review
- `pure-core-persistent-shell.no-row-numbers-as-references`: does any core input or result say “source: 4182”, a number that only resolves in one database?
- `pure-core-persistent-shell.resolving-shell-reads-only`: does the code that resolves input also write, dispatch or change anything?
- `pure-core-persistent-shell.persistence-is-callers-policy`: does the core know whether its result is kept?
- `pure-core-persistent-shell.impurity-documented`: is each remaining impurity listed in the module’s docs, with reason, consequence and exit condition?
- `pure-core-persistent-shell.no-contrived-core`: does this pure wrapper compute anything, or only forward a form to a store?

## Not worth enforcing
- `pure-core-persistent-shell.temporal-workflows-not-forced`: an exemption, not a requirement: nothing to check for the absence of a contortion that nobody proposes
