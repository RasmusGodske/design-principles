---
type: lookup-reference
title: 'Acting on Behalf: rules'
description: 'Every rule of acting on behalf as one checkable statement with its stable key.'
---

# Acting on Behalf — rules

## Rules

- `acting-on-behalf.actor-passed-explicitly`: An on-behalf service takes the actor as an explicit argument and never reads the current user from ambient request state.
- `acting-on-behalf.actor-resolved-at-junction`: The actor is resolved only at the junction where a way in starts, never below it from the session, a header or a token.
- `acting-on-behalf.actors-use-on-behalf`: Every entry point that serves an actor calls an on-behalf service and never calls a base service directly.
- `acting-on-behalf.on-behalf-never-writes`: An on-behalf service only checks and delegates: it never queries, writes or sends anything itself.
- `acting-on-behalf.shape-is-allowlist`: An on-behalf service returns a typed data shape that lists what may ever be shown, never the stored record itself.
- `acting-on-behalf.withholdable-parts-explicit`: Each part an on-behalf service may withhold is an explicit base-service argument with no default value.
- `acting-on-behalf.unopenable-is-not-found`: An actor who may not open a record gets the same answer as for a record that does not exist.
- `acting-on-behalf.refusals-match-the-page`: A request sent directly gets exactly the refusal the page would have given.
- `acting-on-behalf.actor-never-invented`: An actor is never an invented system user: a job that nobody triggered has no actor.
- `acting-on-behalf.verified-caller-is-an-actor`: A caller verified by a signature or a token acts as an actor of its own, through an on-behalf service.
- `acting-on-behalf.actors-are-stored-rows`: An actor that is not a person is a stored row, created by its owner's creation service or by a migration with an authored key, never on first use.
- `acting-on-behalf.actor-has-principal-and-performer`: The actor is one value holding the principal whose permissions apply, plus the performer.
- `acting-on-behalf.principal-kinds-stated`: Each on-behalf service states which kinds of principal it supports.
- `acting-on-behalf.skipping-is-visible`: Code that deliberately calls a base service without control or audit says so where a reviewer will see it.
- `acting-on-behalf.record-rules-stay-below`: A rule that would stop every actor equally, even one permitted everything, lives in the base service.
- `acting-on-behalf.hidden-means-absent`: A part the actor may not see is left out of the shape, never sent as an empty value.
- `acting-on-behalf.counts-and-search-see-only-visible`: Counts, sorting, filtering and search see only what the actor may see.
- `acting-on-behalf.new-part-forces-a-decision`: Adding a part to a data shape cannot compile or pass its tests until the on-behalf service says who gets it.
- `acting-on-behalf.actions-have-three-states`: Each action in an action list is absent, available, or blocked with a reason code and a sentence.
- `acting-on-behalf.blocked-reason-single-source`: The reason an action is blocked and the refusal that stops it come from the same function in the base service.
- `acting-on-behalf.input-passed-as-arrived`: A request handler passes the actor's input to the on-behalf service as the typed payload, unchanged.
- `acting-on-behalf.front-permissions-not-narrower`: A platform permission list in front of an on-behalf service allows at least what the on-behalf service allows.
- `acting-on-behalf.existing-helpers-only-narrow`: An on-behalf service owns its rule and uses an existing permission helper only as an added narrowing.
- `acting-on-behalf.first-page-builds-it`: A page where every actor sees the same thing still gets an on-behalf service with the first page.
- `acting-on-behalf.checks-asked-action-only`: The on-behalf service checks the action the actor asked for, not everything the action causes.
- `acting-on-behalf.cheap-may-view-beside-answers`: An on-behalf service offers a cheap "may this actor view it" check beside the methods that return data.

## Retired

None yet.
