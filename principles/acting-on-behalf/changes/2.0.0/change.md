---
description: A verified external caller (a signed webhook, the holder of a valid public link) is a real actor stored as a row, never an invented system user and never created on first use.
bump: major
---

## What changed

The rule that an actor is never invented now says what it does not forbid: a caller that is verified, by a signature or by a token, is a real actor. The principle also says how actors are stored: as rows, so history is a plain reference. An actor for one thing is created by that thing's creation service in the same transaction; a global actor is inserted by a migration with an authored key and found by that key. Actors are never created lazily on first use.

## Why

Entry points with no logged-in person (webhooks, public links) were left either outside the on-behalf services or served by an invented system user. Neither is right: the caller is known and verified, so it can be an actor that the services name and refuse like any other.

## How to migrate

1. List the entry points that serve a verified external caller without an on-behalf service.
2. Give each kind of caller an actor row: created by the owning thing's creation service for a per-thing actor, inserted by a migration with an authored key for a global one. Give existing things their actor in a one-time migration.
3. Have those entry points call an on-behalf service that accepts that actor and verifies the signature or token.
4. Remove any code that creates such an actor on first use.

## How to enforce

`acting-on-behalf.actor-never-invented` now also covers verified callers; its enforcement page says what to look for.
