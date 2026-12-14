---
type: lookup-reference
title: 'url-paths-are-a-tree.only-access-segments-under-area: what it checks'
description: 'Directly under an area sit only access segments, never features.'
---

# url-paths-are-a-tree.only-access-segments-under-area

## What it checks

The segment after the area prefix is one of a short list of access segments (public sign-in, signed-in, administration); a feature word there fails.

## Why

If a public page sits beside a protected one, nothing true can be said about the prefix and nothing can be added to it without an exception.

## A breach, and the known exceptions

A breach is a feature word where an access segment must be: a path such as `/app/invoices` is fine (`app` is the signed-in segment), `/invoices` or `/app/../x` under the area directly is not, and neither is a feature folder sitting beside the access folders in the routes tree.

Known exceptions are small and named: a public-content file and a local-tools file may sit beside the access folders because they are the public and development segments themselves; webhooks, MCP and the API are separate kinds with their own folders, since an external party fixes their paths.

## The baseline

A new repository starts clean and needs none. Existing code usually does not, and a baseline is how it adopts the check without a big-bang cleanup: the breaches that exist today are listed in a file (one entry per file or per count), a breach that is not listed fails, and an entry that is now fixed fails too until it is removed from the list. So the list can only shrink. In a pull request the list may not grow against its base branch. The list is data in the repository, never a switch that turns the check off.

List the stray entries by name. Moving a feature folder under the access segment it belongs to removes its entry; a new stray entry fails.

## Proving the check works

Fixtures: a routes tree with an extra feature folder directly under the area, a stray route file, and one with a missing access folder must each fail with the entry's path; the declared tree passes. Delete a required entry from a passing fixture and see the check name it.
