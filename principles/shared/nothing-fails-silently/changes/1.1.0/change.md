---
description: Four new rules - an outcome is reported as it was, an outcome nobody can know is said to be unknown, and it is tried again only when that does no harm.
---

## What changed

A new group, "What is reported is true", with four rules: `nothing-fails-silently.failure-never-reported-done`, `nothing-fails-silently.success-never-reported-failed`, `nothing-fails-silently.unknown-outcome-is-said` and `nothing-fails-silently.unknown-retried-only-when-harmless`.

## Why

The principle made sure that a failure reaches somebody. It did not say that the answer given has to be true. A refused save shown as saved, and an unanswered payment recorded as not sent and then sent again, both passed every rule there was.

## How to migrate

List the operations whose answer may not come, starting with the ones that cannot be undone: paying, sending, ordering. For each, give "unknown" an outcome of its own and stop the automatic retry unless the receiver recognises a repeat. Then add a coverage file for each of the four keys.

## How to enforce

All four need a reviewer. A test helps for the unknown outcome: let a fake of the other system give no answer, and check that the stored outcome is neither done nor failed.
