---
type: lookup-reference
title: deep-modules.family-names-no-member
description: "does anything in the family module, or above it, list members or find them by scanning paths?"
---

# deep-modules.family-names-no-member

> No code above a family member names or lists the members.

## What it checks

A reviewer asks: does the family module, its registry or its wiring name a member, or discover members by scanning the file layout? Members make themselves known through their own wiring, and the choice among them comes from configuration.

## Why

A member can then be added or removed without touching the family, and a test can register a fake member.
