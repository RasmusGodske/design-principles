---
type: lookup-reference
title: deep-modules.family-member-self-contained
description: "can this member be deleted, or copied into a new sibling, with nothing left behind and nothing missing?"
---

# deep-modules.family-member-self-contained

> A family member carries its own tests, fakes, fixtures, entry points and pages inside itself.

## What it checks

A reviewer applies the copy-and-delete test: delete the member and see that nothing is left behind or breaks; copy it and see that nothing is missing. A shared stub in the family that asks each member how to answer fails.

## Why

Sharing something because two members have one like it puts knowledge of the members above them.
