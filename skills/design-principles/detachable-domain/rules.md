---
type: lookup-reference
title: Detachable Domain rules
description: "Every rule of Detachable Domain, one statement each, with its stable key."
---

# Detachable Domain — rules

## Rules
- `detachable-domain.models-owner-only`: Only the owning domain’s service touches that domain’s models.
- `detachable-domain.handlers-never-touch-models`: No entry point handler uses a persistence model, not even of its own domain.
- `detachable-domain.services-speak-data`: A domain service’s public methods take and return data classes, never persistence models.
- `detachable-domain.owner-decides-constraint-errors`: The owning service translates a database constraint violation into a domain error.
- `detachable-domain.inner-logic-pure`: Where a service holds real logic, the inner computation is a pure function of data.
- `detachable-domain.stable-cross-domain-references`: A reference that crosses a domain boundary is a stable, environment-independent identifier, never a local row id.
- `detachable-domain.reads-resolved-at-edge`: A domain resolves reads from a neighbour at its edge and passes the resolved data into its logic.
- `detachable-domain.writes-as-intent`: A write to another domain’s entity is expressed as intent and executed by the owner’s service.
- `detachable-domain.no-cross-domain-joins`: No query joins the tables of two domains.
- `detachable-domain.set-shaped-cross-domain-contracts`: A contract between domains takes a set of references, never one reference per call.
- `detachable-domain.ownership-test`: Code that uses another domain’s words, changes with its rules or decides on its data lives in that domain.
- `detachable-domain.tests-do-not-seed-neighbours`: A domain’s tests represent a neighbour as hand-built data, never as seeded tables.
- `detachable-domain.no-passthrough-ceremony`: A row-to-row passthrough gets no data-class twin and no pure function.

## Retired

None yet.
