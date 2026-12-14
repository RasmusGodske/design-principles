---
type: lookup-reference
title: 'url-paths-are-a-tree.uniform-middleware-per-prefix: what it checks'
description: 'Every route under a prefix has the same middleware, none missing and none extra.'
---

# url-paths-are-a-tree.uniform-middleware-per-prefix

## What it checks

For each access prefix, the set of middleware on every route equals the set declared for the prefix.

## Why

A route is protected because of where it is, and a reviewer reads a handful of junctions rather than hundreds of routes.

## A breach, and the known exceptions

A breach is a route under a prefix that has middleware its neighbours do not, or lacks middleware they have. In a code base where middleware is attached only at the group files (the neighbouring rule) and nothing opts out (the next one), a breach can only come from a route file that is never declared by its group, so that its routes silently do not exist, or from a route registered outside the tree. The exceptions are the paths that a protocol fixes, such as webhooks and an external tool's endpoint; they live in their own kind of folder with their own group file, so uniformity holds inside each.

## The baseline

A new repository starts clean and needs none. Existing code usually does not, and a baseline is how it adopts the check without a big-bang cleanup: the breaches that exist today are listed in a file (one entry per file or per count), a breach that is not listed fails, and an entry that is now fixed fails too until it is removed from the list. So the list can only shrink. In a pull request the list may not grow against its base branch. The list is data in the repository, never a switch that turns the check off.

A baseline is rarely needed: adopt the two neighbouring checks first and this one holds by construction. If it is needed, list the routes that differ by path and middleware set; fixing a route removes its entry and a new differing route fails.

## Proving the check works

Do not test the rule against the real routes alone. Build fixtures that break each of the ways uniformity is lost: a route file that sets its own middleware, a route file that no group declares, a route registered outside the tree. Each must fail; the tree that follows the rule must pass. These are the same fixtures that prove the two neighbouring checks, which is the point: this rule holds because they do.
