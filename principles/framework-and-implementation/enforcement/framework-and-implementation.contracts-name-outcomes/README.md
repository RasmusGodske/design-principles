---
type: lookup-reference
title: framework-and-implementation.contracts-name-outcomes
description: "does this method ask for a result (connected? next page? included?) or prescribe how to get it?"
---

# framework-and-implementation.contracts-name-outcomes

> A framework contract names an outcome the framework needs, never a procedure an implementation follows.

## What it checks

A reviewer asks of each contract method: is it an outcome the framework consumes, or a procedure (cursor pagination, a specific authentication dance) that silently adopts one implementation’s paradigm as everyone’s? The second-implementer test: could a wholly different implementation satisfy it without the framework changing?

## Why

A framework that hard-codes one paradigm forces every later implementation to fight abstractions that only looked generic.
