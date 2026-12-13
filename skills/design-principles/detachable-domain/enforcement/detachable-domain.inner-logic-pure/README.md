---
type: lookup-reference
title: detachable-domain.inner-logic-pure
description: "does real logic (pricing, scoring, eligibility) sit in a function that takes data and returns data, with no queries?"
---

# detachable-domain.inner-logic-pure

> Where a service holds real logic, the inner computation is a pure function of data.

## What it checks

A reviewer asks: for real computation, is there a function from data classes to data classes that issues no query and touches no model? A row-to-row passthrough with no logic needs no such function.

## Why

Tests then hand-build input with zero rows, and previews and what-if flows need no throwaway rows. See the pure core principle for the full rules.
