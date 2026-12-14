---
type: lookup-reference
title: deep-modules.public-surface-only
description: "an import from outside a module that reaches anything but its public surface fails"
---

# deep-modules.public-surface-only

> Code outside a module imports only what the module publishes.

## What it checks

For every module, nothing outside it (a parent, a child, a sibling, legacy code) imports a class that is not on its public surface. Declaring a dependency never opens an inside.

## Why

A module is only deep when callers cannot reach around its interface; the visible public surface is what makes that checkable instead of a matter of discipline.

## A breach, and the known exceptions

A breach is code outside a module reaching into it: importing a file from its services, models or data folders instead of what it publishes, or a module that opens itself by making its internal submodules public, or an item that is public in the language but that the public surface never names.

Known exceptions: a module's own children and the tests of the module (which live beside it) may see what the module sees; the routes tree reaches handlers through the public surface like everyone else. Declaring a dependency never opens an inside.

## The baseline

A new repository starts clean and needs none. Existing code usually does not, and a baseline is how it adopts the check without a big-bang cleanup: the breaches that exist today are listed in a file (one entry per file or per count), a breach that is not listed fails, and an entry that is now fixed fails too until it is removed from the list. So the list can only shrink. In a pull request the list may not grow against its base branch. The list is data in the repository, never a switch that turns the check off.

List each reach-in by importing file and the thing reached. Publishing it, or moving the caller into the module, removes the entry; a new reach-in fails.

## Proving the check works

Fixtures: a module whose root declares an internal submodule `pub`; an item that is plain public with nothing in the public folder naming it; another module importing `services::Thing` of a neighbour. Each must fail with file and line. The same module with private submodules, restricted visibility and an import through the public folder must pass.
