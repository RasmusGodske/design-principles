---
type: lookup-reference
title: 'Acting on Behalf: rules'
description: 'Every rule of acting on behalf as one checkable statement with its stable key.'
---

# Acting on Behalf — rules

## Rules

- `acting-on-behalf.actor-passed-explicitly`: An on-behalf service takes the actor as an explicit argument and never reads the current user from ambient request state.
- `acting-on-behalf.actor-resolved-at-junction`: The actor is resolved once, at the junction where a way in starts, and nothing below the junction reads the session, a header or a token to find who is asking.
- `acting-on-behalf.actors-use-on-behalf`: Every entry point that serves an actor calls an on-behalf service and never calls a base service directly.
- `acting-on-behalf.on-behalf-never-writes`: An on-behalf service never queries, writes or sends anything itself; it checks, passes the actor's limits down and calls the service it guards.
- `acting-on-behalf.shape-is-allowlist`: An on-behalf service returns a typed data shape that lists what may ever be shown, never the stored record itself.
- `acting-on-behalf.withholdable-parts-explicit`: Each part an on-behalf service may withhold is an explicit argument to the base service, named for what it adds, with no default value.
- `acting-on-behalf.unopenable-is-not-found`: An actor who may not open a record gets the same answer as for a record that does not exist.
- `acting-on-behalf.refusals-match-the-page`: A request sent directly, skipping the page, gets exactly the refusal the page would have given.
- `acting-on-behalf.actor-never-invented`: A job or task that nobody triggered has no actor and does not borrow an invented system user.
- `acting-on-behalf.actor-has-principal-and-performer`: The actor is one value holding the principal whose permissions apply and the performer, which defaults to the principal.
- `acting-on-behalf.principal-kinds-stated`: Each on-behalf service states which kinds of principal it supports and refuses the others loudly.
- `acting-on-behalf.skipping-is-visible`: Code that deliberately calls a base service without control or audit says so where a reviewer will see it.
- `acting-on-behalf.record-rules-stay-below`: A rule that would stop every actor equally, even one permitted everything, lives in the base service and not in the on-behalf service.
- `acting-on-behalf.hidden-means-absent`: A part the actor may not see is left out of the shape entirely and is never sent as an empty value.
- `acting-on-behalf.counts-and-search-see-only-visible`: Counts, sorting, filtering and search see only what the actor sees.
- `acting-on-behalf.new-part-forces-a-decision`: Adding a part to a data shape cannot compile or pass its tests until the on-behalf service says who gets it.
- `acting-on-behalf.actions-have-three-states`: Each action in an action list is absent when not permitted, available when allowed, or blocked with a stable reason code and a sentence.
- `acting-on-behalf.blocked-reason-single-source`: The reason an action is blocked and the refusal that stops it come from the same function in the base service.
- `acting-on-behalf.input-passed-as-arrived`: A request handler passes the actor's input to the on-behalf service as the action's typed payload, without building, reshaping or trimming it.
- `acting-on-behalf.front-permissions-not-narrower`: A platform permission list in front of an on-behalf service allows at least what the on-behalf service allows.
- `acting-on-behalf.existing-helpers-only-narrow`: An on-behalf service that uses an existing permission helper owns the rule and applies the helper only in addition to it.
- `acting-on-behalf.first-page-builds-it`: A page where every actor sees the same thing still gets an on-behalf service with the first page.
- `acting-on-behalf.checks-asked-action-only`: The on-behalf service checks the action the actor asked for, not everything the action causes.
- `acting-on-behalf.cheap-may-view-beside-answers`: An on-behalf service offers a cheap "may this actor view it" check beside the methods that return data.

## Retired
