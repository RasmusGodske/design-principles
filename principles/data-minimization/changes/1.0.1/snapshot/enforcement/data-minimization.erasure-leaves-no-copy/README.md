---
type: lookup-reference
title: data-minimization.erasure-leaves-no-copy
description: The question a reviewer asks for the rule "Deleting a person from the primary store leaves no copy of their personal data in any other durable artifact."
---

# data-minimization.erasure-leaves-no-copy

> Deleting a person from the primary store leaves no copy of their personal data in any other durable artifact.

## What it checks

If this person were deleted from the primary store today, does any copy of their personal data survive anywhere else? Each survivor is a minimization failure.

## Why

Right-to-erasure only works when every copy can be found, and the cheapest way to find them is not to make them.
