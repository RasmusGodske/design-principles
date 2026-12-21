---
type: lookup-reference
title: Detachable Domain enforcement
description: "How each rule of Detachable Domain can be checked: mechanically, by review, or not at all."
---

# Detachable Domain — enforcement

These are suggestions, never implementations: each rule is sorted by how it can honestly be checked, and the pages beside this one sketch the shape of a check. Nothing here is run by the principles themselves. The two axes (database and neighbouring domains) are sorted separately: who imports a model can be read from the code, whether a piece of logic belongs to its domain cannot.

## Easy to check mechanically
- `detachable-domain.models-owner-only`: a model imported or called outside the service layer of the domain that owns it fails
- `detachable-domain.handlers-never-touch-models`: an HTTP handler, command or listener that uses a model class fails
- `detachable-domain.services-speak-data`: a public service method with a model in a parameter or return type fails

## Needs review
- `detachable-domain.owner-decides-constraint-errors`: does the owning service catch the constraint violation and turn it into a typed domain error, with the constraint kept in the database?
- `detachable-domain.inner-logic-pure`: does real logic (pricing, scoring, eligibility) sit in a function that takes data and returns data, with no queries?
- `detachable-domain.stable-cross-domain-references`: does anything stored or passed across a domain boundary use a local autoincrement id or an external system’s id as its own?
- `detachable-domain.reads-resolved-at-edge`: does the shell ask the neighbour’s service and hand the answer to logic that never calls the neighbour?
- `detachable-domain.writes-as-intent`: does this domain ever write a neighbour’s row, or does it only ask the neighbour’s service to change it?
- `detachable-domain.no-cross-domain-joins`: does any query span tables owned by two domains?
- `detachable-domain.set-shaped-cross-domain-contracts`: is there a per-item cross-domain call in a loop that a set-shaped call would replace?
- `detachable-domain.ownership-test`: whose words does this code use, who must change it when the rules change, does it decide or only arrange?
- `detachable-domain.tests-do-not-seed-neighbours`: does this test seed another domain’s tables to set up its scenario?

## Not worth enforcing
- `detachable-domain.no-passthrough-ceremony`: whether an apparatus is warranted is a judgment about logic that exists; over-application is cheap and visible in review
