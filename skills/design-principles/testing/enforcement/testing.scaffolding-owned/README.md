---
type: lookup-reference
title: testing.scaffolding-owned
description: The question a reviewer asks about the rule testing.scaffolding-owned, and why it exists.
---

# testing.scaffolding-owned

Scaffolding lives in a reserved directory of the test subtree of the area that uses it, and moves up only to the nearest common ancestor of its users.

## What it checks

A reviewer checks fixtures, builders and fakes sit under the reserved name beside their users, never in a root-level drawer.

## Why

Scaffolding has no subject of its own, so ownership by the using area is what keeps it findable and deletable.
