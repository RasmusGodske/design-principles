---
description: A verified external caller (a signed webhook, the holder of a valid public link) is a real actor of its own; actors that are not people are stored rows, never created on first use.
bump: major
---

## What changed

The principle now says what "never invented" does not forbid: a caller that is verified, by a signature or by a token, is a real actor. A new rule, `acting-on-behalf.verified-caller-is-an-actor`, says so, and another, `acting-on-behalf.actors-are-stored-rows`, says how such actors are stored: as rows, so history is a plain reference. An actor for one thing is created by that thing's creation service in the same transaction; a global actor is inserted by a migration with an authored key and found by that key. Actors are never created on first use.

## Why

Entry points with no logged-in person (webhooks, public links) were left either outside the on-behalf services or served by an invented system user. Neither is right: the caller is known and verified, so it can be an actor that the services name and refuse like any other.

## How to migrate

1. List the entry points that serve a verified external caller without an on-behalf service.
2. Give each kind of caller an actor row: created by the owning thing's creation service for a per-thing actor, inserted by a migration with an authored key for a global one. Give existing things their actor in a one-time migration.
3. Have the junction of those entry points verify the signature or token and resolve that actor, and call an on-behalf service that accepts it.
4. Remove any code that creates such an actor on first use.
5. Add coverage files for `acting-on-behalf.verified-caller-is-an-actor` and `acting-on-behalf.actors-are-stored-rows`.

## How to enforce

`acting-on-behalf.verified-caller-is-an-actor` and `acting-on-behalf.actors-are-stored-rows` are new and need a reviewer; their enforcement pages say what to look for.
