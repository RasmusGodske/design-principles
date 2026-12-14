---
type: lookup-reference
title: 'url-paths-are-a-tree.no-middleware-opt-out: what it checks'
description: 'No route removes what a parent prefix added.'
---

# url-paths-are-a-tree.no-middleware-opt-out

## What it checks

The code never excludes a parent's middleware for a route or a sub-prefix.

## Why

The promise "everything under this prefix requires sign-in" is worth something only if nothing below can opt out.

## A breach, and the known exceptions

A breach is any call that takes away what a parent prefix added, such as `without_middleware(...)` or `exclude_middleware(...)`, on a route, on a sub-prefix, or in a group file. The breach is in the structure, not the call: a route that must not have a parent's protection does not belong under that parent. The fix is to move the route to the prefix that matches what it needs.

There is no exception list. A route that seems to need one (a health check under a signed-in prefix, say) is under the wrong prefix; that is exactly the finding.

## The baseline

A new repository starts clean and needs none. Existing code usually does not, and a baseline is how it adopts the check without a big-bang cleanup: the breaches that exist today are listed in a file (one entry per file or per count), a breach that is not listed fails, and an entry that is now fixed fails too until it is removed from the list. So the list can only shrink. In a pull request the list may not grow against its base branch. The list is data in the repository, never a switch that turns the check off.

The first run on an existing code base lists every opt-out. Each is a route in the wrong place; moving it is the fix, and the list shrinks to nothing, because no new opt-out is ever accepted.

## Proving the check works

A fixture group file whose prefix call is followed by `without_middleware(...)` must fail with file and line, in a barrel file as well as in a route file (the barrel is the place most tempting to exempt). A fixture with the same tree and no opt-out must pass.
