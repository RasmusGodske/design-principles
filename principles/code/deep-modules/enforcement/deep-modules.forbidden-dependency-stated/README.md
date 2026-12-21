---
type: lookup-reference
title: deep-modules.forbidden-dependency-stated
description: "a must-not-depend entry without a reason or an instead fails; a hit on one is never baselined"
---

# deep-modules.forbidden-dependency-stated

> Every forbidden dependency a module declares carries a reason and a better route.

## What it checks

Each must_not_depend_on entry in a README has both a reason and an instead; no path appears in both the allowed and the forbidden list; an import matching a forbidden entry always fails, whatever the baseline says.

## Why

The sentence is what makes a wrong import feel wrong to the next reader, and a forbidden edge that can be baselined is only a suggestion.
