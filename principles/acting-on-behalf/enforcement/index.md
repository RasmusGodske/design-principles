---
type: lookup-reference
title: 'Acting on Behalf: enforcement'
description: 'How each rule of acting on behalf can be enforced: what is easy to check mechanically, what needs a reviewer, what is not worth enforcing.'
---

# Acting on Behalf — enforcement

These are suggestions, never implementations: the shape of a check, in the stacks that have a guide. A project picks what fits and writes its own.

## Easy to check mechanically

- `acting-on-behalf.actor-passed-explicitly`: a text or architecture check for ambient lookups inside on-behalf services.
- `acting-on-behalf.actor-resolved-at-junction`: only the authentication code may touch session, header or token readers; a route-list test shows each group resolves the actor.
- `acting-on-behalf.actors-use-on-behalf`: a dependency rule: entry points may not import base services.
- `acting-on-behalf.on-behalf-never-writes`: a dependency rule: on-behalf services import no models, database or mail/HTTP clients.
- `acting-on-behalf.shape-is-allowlist`: return types of on-behalf methods must be data shapes, not stored record types.
- `acting-on-behalf.withholdable-parts-explicit`: include-style parameters of base services have no default.
- `acting-on-behalf.unopenable-is-not-found`: a table-driven test over actors comparing the refusal with the missing-record answer.
- `acting-on-behalf.refusals-match-the-page`: a test that sends each write straight to the endpoint as an actor who never sees the button.

## Needs review

- `acting-on-behalf.actor-never-invented`: a reviewer looks for made-up system users standing in for a missing actor.
- `acting-on-behalf.verified-caller-is-an-actor`: a reviewer looks for webhook and public-link entry points that skip the on-behalf services or borrow a made-up user.
- `acting-on-behalf.actors-are-stored-rows`: a reviewer looks for actors created where they are first needed, and for lookups by row id.
- `acting-on-behalf.actor-has-principal-and-performer`: a reviewer checks the actor type carries both principal and performer.
- `acting-on-behalf.principal-kinds-stated`: a reviewer checks each on-behalf service opens by naming the principals it supports.
- `acting-on-behalf.skipping-is-visible`: a reviewer checks every bypass of the on-behalf layer is written down in place.
- `acting-on-behalf.record-rules-stay-below`: a reviewer applies the permit-everything test to each rule in an on-behalf service.
- `acting-on-behalf.hidden-means-absent`: a reviewer checks that hidden and empty are different on arrival.
- `acting-on-behalf.counts-and-search-see-only-visible`: a reviewer asks what a count, sort or filter reveals about a part the actor may not see.
- `acting-on-behalf.new-part-forces-a-decision`: a reviewer adds a part to a shape and sees what breaks.
- `acting-on-behalf.actions-have-three-states`: a reviewer checks absent actions leave no trace and blocked ones carry a reason.
- `acting-on-behalf.blocked-reason-single-source`: a reviewer checks the tooltip and the refusal share one function.
- `acting-on-behalf.input-passed-as-arrived`: a reviewer checks handlers do no work on the input.
- `acting-on-behalf.front-permissions-not-narrower`: a reviewer compares route-level permissions with the on-behalf rules behind them.
- `acting-on-behalf.existing-helpers-only-narrow`: a reviewer checks stricter on-behalf rules still apply the helper.

## Not worth enforcing

- `acting-on-behalf.first-page-builds-it`: when it is built cannot be checked; a missing one shows up under the rule that every actor request uses an on-behalf service.
- `acting-on-behalf.checks-asked-action-only`: which consequences count is a design judgement with no code shape to point at.
- `acting-on-behalf.cheap-may-view-beside-answers`: a convenience; its absence shows up as pages loading data only to learn whether to show a tab.
