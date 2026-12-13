---
type: lookup-reference
title: deep-modules.no-dependency-cycles
description: "a cycle among modules in the import graph fails"
---

# deep-modules.no-dependency-cycles

> The graph of module dependencies has no cycle.

## What it checks

Builds the module-level import graph and fails if any strongly connected component has more than one module.

## Why

A cycle means two modules cannot be understood, tested or moved apart; the graph is only reviewable when it is a graph of one direction.
