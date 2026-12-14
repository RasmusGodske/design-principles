---
type: lookup-reference
title: framework-and-implementation.partial-capability-honest
description: "does the signature let an implementation answer “I do not have one”, or force it to fabricate an answer?"
---

# framework-and-implementation.partial-capability-honest

> A capability only some implementations have is declared as optional in the contract.

## What it checks

A reviewer asks of each required method: can every implementation honestly answer it? If not, it should be a nullable result or a capability interface the framework checks, never a required method that some implementations fake.

## Why

The alternatives (peeking into the locker, branching on the key) are both boundary failures.
