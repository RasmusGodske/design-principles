---
type: lookup-reference
title: detachable-domain.ownership-test
description: "whose words does this code use, who must change it when the rules change, does it decide or only arrange?"
---

# detachable-domain.ownership-test

> Code that uses another domain’s words, changes with its rules or decides on its data lives in that domain.

## What it checks

A reviewer asks three questions about code that needs something from another domain: whose words (entities, rules, states) does it use? Who must edit it when that domain’s rules change? Does it decide, filter, rank or compute, or only arrange answers? If any answer points at the other domain, the code moves there and the caller gets a question-shaped service instead.

## Why

Code can reach a neighbour through its published surface alone and still sit in the wrong domain; declaring the dependency is never the fix.
