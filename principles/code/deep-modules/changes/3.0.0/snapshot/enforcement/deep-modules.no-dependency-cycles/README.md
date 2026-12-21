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

## A breach, and the known exceptions

A breach is a path along the modules' real imports that comes back to where it started: `a` uses `b` and `b` uses `a`, or a longer ring. The report must show the ring (`a -> b -> c -> a`), not only that one exists.

There is no exception. A ring means two modules are really one, or a third module is missing that both should depend on; the fix is to merge them or extract the shared part. A dependency on your own parent group is not an edge and cannot make a cycle.

## The baseline

A new repository starts clean and needs none. Existing code usually does not, and a baseline is how it adopts the check without a big-bang cleanup: the breaches that exist today are listed in a file (one entry per file or per count), a breach that is not listed fails, and an entry that is now fixed fails too until it is removed from the list. So the list can only shrink. In a pull request the list may not grow against its base branch. The list is data in the repository, never a switch that turns the check off.

Rings are rare and each has to be broken to be accepted, so a baseline rarely helps. If one is unavoidable for now, list the ring as its sequence of modules; the ring is accepted only while it is exactly that, and a new ring fails.

## Proving the check works

A fixture of two modules that import each other must fail with the ring named; the same two with one direction removed must pass. A three-module ring proves the walk is not only looking at pairs.
