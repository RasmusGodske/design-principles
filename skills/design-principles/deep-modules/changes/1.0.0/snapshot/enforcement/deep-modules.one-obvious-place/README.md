---
type: lookup-reference
title: deep-modules.one-obvious-place
description: "can three questions about this part of the product each be answered by exactly one folder?"
---

# deep-modules.one-obvious-place

> Every thing in the tree has exactly one obvious place that someone who knows the product, not the code, would find.

## What it checks

A reviewer applies the exclusion test: name three questions someone would ask about this part of the product and check that each has exactly one folder that obviously answers it. If two folders could hold a thing, or none obviously does, the grouping is wrong. The deletion test and the serving test (does it exist only to serve another module? then it nests there) decide the grouping.

## Why

When the tree passes, the absence of a folder proves the absence of the thing without opening code.
