---
description: Two rules that duplicated rules of acting on behalf are retired and point to their owner there.
bump: major
---

## What changed

Two rules said the same thing as rules of acting on behalf. One principle should own a rule, so this principle retires its copies and points to the owner:

- `every-action-through-a-service.actor-actions-through-on-behalf` is retired; `acting-on-behalf.actors-use-on-behalf` owns it.
- `every-action-through-a-service.on-behalf-checks-then-delegates` is retired; `acting-on-behalf.on-behalf-never-writes` owns it.

The keys stay taken and are never reused. The text of the on-behalf services page still describes how such a service is shaped and now names the owning rules. What the code must do does not change.

## Why

A project had to state coverage twice for one fact, and the two copies could drift apart or disagree on a status.

## How to migrate

Delete the coverage files of the two retired keys. Their status is carried by the owning keys of acting on behalf, which a project already covers. Where a project had a different status on the copy than on the owner, decide it once, on the owner.

## How to enforce

Nothing changes in what the code does. The checks and review questions of the retired rules live with the owning rules in acting on behalf.
