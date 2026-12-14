---
type: lookup-reference
title: 'url-paths-are-a-tree.paths-start-with-area: what it checks'
description: 'Every path starts with the prefix of one declared area.'
---

# url-paths-are-a-tree.paths-start-with-area

## What it checks

Each registered path begins with one of the application's declared area prefixes (or is the root of the main area).

## Why

The prefix tells you which frame and which part of the product you are in before reading anything else.

## A breach, and the known exceptions

A breach is a route whose path does not begin with the prefix of one declared area. In a code base where routes can only be written in the folder tree that mirrors the areas, the usual breach is a route registered somewhere else: in a module's own file, in a single old routes file, or in a folder that is not a declared area or kind.

Known exceptions: the root of the main area (`/`), and the kinds whose paths an external party fixes (webhooks, an assistant tool endpoint, the OAuth and discovery paths); these have their own folders and group files, and the check lists them by name.

## The baseline

A new repository starts clean and needs none. Existing code usually does not, and a baseline is how it adopts the check without a big-bang cleanup: the breaches that exist today are listed in a file (one entry per file or per count), a breach that is not listed fails, and an entry that is now fixed fails too until it is removed from the list. So the list can only shrink. In a pull request the list may not grow against its base branch. The list is data in the repository, never a switch that turns the check off.

List the routes outside the tree (file and count). Moving a route into its area's folder removes it; a route added outside fails. The old single routes file is the typical first entry: it goes away in one step.

## Proving the check works

Fixtures: the old single routes file present, a module with a folder of its own routes, a stray entry beside the declared folders, and a missing area folder must each fail naming the path; the declared tree passes.
