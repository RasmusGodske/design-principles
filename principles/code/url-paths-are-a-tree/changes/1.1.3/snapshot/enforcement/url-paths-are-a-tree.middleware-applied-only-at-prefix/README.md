---
type: lookup-reference
title: 'url-paths-are-a-tree.middleware-applied-only-at-prefix: what it checks'
description: 'Middleware and prefixes are set only in the one routes file that nests the groups.'
---

# url-paths-are-a-tree.middleware-applied-only-at-prefix

## What it checks

Calls that attach middleware or a prefix appear only in the group barrel file; modules contribute route files without them.

## Why

A new rule for a whole part of the product is then added at one junction instead of to a list of routes.

## A breach, and the known exceptions

A breach is a call that attaches middleware, a prefix or a rate limit anywhere but the one place that nests the groups: a handler file that wraps its own route in a sign-in check, a module that adds a throttle to its own endpoint, a route file that sets a prefix of its own.

Known exceptions, each written down where the check lives and not in the code it exempts: the application's entry point may hand the whole stack to the routes tree in one call (and nothing else); the folder where a module *defines* middleware may build one (defining is not attaching); and a call with the same name on an unrelated value (appending to a list) is not an attachment.

## The baseline

A new repository starts clean and needs none. Existing code usually does not, and a baseline is how it adopts the check without a big-bang cleanup: the breaches that exist today are listed in a file (one entry per file or per count), a breach that is not listed fails, and an entry that is now fixed fails too until it is removed from the list. So the list can only shrink. In a pull request the list may not grow against its base branch. The list is data in the repository, never a switch that turns the check off.

Count the breaches per file. The first run of the check on an existing code base usually finds the middleware that was added "just here"; each one is moved to the group it belongs under, which is the fix, so the list drains on its own.

## Proving the check works

Keep a small tree of invented files as a test fixture: one file per breach (a handler that attaches middleware, a module that adds a throttle, an entry point that attaches a second layer), and one tree that follows the rule. The check must report every breach in the first tree, naming file and line, and nothing in the second. A check that was never seen failing proves nothing: write the failing fixture first, watch the check catch it, then fix the code.
